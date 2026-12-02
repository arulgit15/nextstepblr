import crypto from "node:crypto";
import { cookies } from "next/headers";
import { getDb, hashPassword, verifyPassword } from "@/lib/db/sqlite-db";
import type { AdminRole, AdminUser } from "@/types/cms";

const SESSION_COOKIE = "nextstep_admin_session";
const ROLE_RANK: Record<AdminRole, number> = {
  viewer: 1,
  editor: 2,
  admin: 3,
  super_admin: 4,
};

function getSessionSecret(): string {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    "nextstep-local-dev-secret-change-in-production-2026"
  );
}

interface SessionPayload {
  userId: string;
  email: string;
  role: AdminRole;
  exp: number;
}

function signPayload(payload: SessionPayload): string {
  const encoded = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const sig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(encoded)
    .digest("base64url");
  return `${encoded}.${sig}`;
}

function verifyToken(token: string): SessionPayload | null {
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  const expectedSig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(encoded)
    .digest("base64url");

  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length) return null;
  if (!crypto.timingSafeEqual(sigBuf, expBuf)) return null;

  try {
    const parsed = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8")
    ) as SessionPayload;
    if (Date.now() > parsed.exp) return null;
    return parsed;
  } catch {
    return null;
  }
}

export async function authenticateAdmin(
  email: string,
  password: string
): Promise<{ user: AdminUser; token: string } | null> {
  const db = getDb();
  const row = db
    .prepare(
      `SELECT id, email, full_name, role, password_hash, is_active, created_at
       FROM admin_users WHERE email = ?`
    )
    .get(email.trim().toLowerCase()) as
    | {
        id: string;
        email: string;
        full_name: string;
        role: AdminRole;
        password_hash: string;
        is_active: number;
        created_at: string;
      }
    | undefined;

  if (!row || !row.is_active) return null;
  if (!verifyPassword(password, row.password_hash)) return null;

  const user: AdminUser = {
    id: row.id,
    email: row.email,
    fullName: row.full_name,
    role: row.role,
    isActive: Boolean(row.is_active),
    createdAt: row.created_at,
  };

  const token = signPayload({
    userId: user.id,
    email: user.email,
    role: user.role,
    exp: Date.now() + 1000 * 60 * 60 * 24 * 7, // 7 days
  });

  return { user, token };
}

export async function setAdminSessionCookie(token: string, isHttps?: boolean) {
  const store = await cookies();
  const useSecure =
    typeof isHttps === "boolean"
      ? isHttps
      : process.env.VERCEL === "1" || process.env.NODE_ENV === "production";
  store.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: useSecure,
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function clearAdminSessionCookie() {
  const store = await cookies();
  store.delete(SESSION_COOKIE);
}

export async function getCurrentAdmin(): Promise<AdminUser | null> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  if (!token) return null;

  const payload = verifyToken(token);
  if (!payload) return null;

  const db = getDb();
  let row = db
    .prepare(
      `SELECT id, email, full_name, role, is_active, created_at
       FROM admin_users WHERE id = ?`
    )
    .get(payload.userId) as
    | {
        id: string;
        email: string;
        full_name: string;
        role: AdminRole;
        is_active: number;
        created_at: string;
      }
    | undefined;

  if (!row && payload.email) {
    row = db
      .prepare(
        `SELECT id, email, full_name, role, is_active, created_at
         FROM admin_users WHERE email = ?`
      )
      .get(payload.email.trim().toLowerCase()) as
      | {
          id: string;
          email: string;
          full_name: string;
          role: AdminRole;
          is_active: number;
          created_at: string;
        }
      | undefined;
  }

  if (!row || !row.is_active) return null;

  return {
    id: row.id,
    email: row.email,
    fullName: row.full_name,
    role: row.role,
    isActive: Boolean(row.is_active),
    createdAt: row.created_at,
  };
}

export function hasRole(user: AdminUser | null, minRole: AdminRole): boolean {
  if (!user || !user.isActive) return false;
  return ROLE_RANK[user.role] >= ROLE_RANK[minRole];
}

export async function requireAdmin(
  minRole: AdminRole = "viewer"
): Promise<AdminUser> {
  const user = await getCurrentAdmin();
  if (!user) {
    throw new Error("UNAUTHORIZED");
  }
  if (!hasRole(user, minRole)) {
    throw new Error("FORBIDDEN");
  }
  return user;
}

export function listAdminUsers(): AdminUser[] {
  const db = getDb();
  const rows = db
    .prepare(
      `SELECT id, email, full_name, role, is_active, created_at FROM admin_users ORDER BY created_at ASC`
    )
    .all() as {
    id: string;
    email: string;
    full_name: string;
    role: AdminRole;
    is_active: number;
    created_at: string;
  }[];

  return rows.map((r) => ({
    id: r.id,
    email: r.email,
    fullName: r.full_name,
    role: r.role,
    isActive: Boolean(r.is_active),
    createdAt: r.created_at,
  }));
}

export function createAdminUser(input: {
  email: string;
  fullName: string;
  role: AdminRole;
  password: string;
}): AdminUser {
  const db = getDb();
  const id = crypto.randomUUID();
  const now = new Date().toISOString();
  db.prepare(
    `INSERT INTO admin_users (id, email, full_name, role, password_hash, is_active, created_at)
     VALUES (?, ?, ?, ?, ?, 1, ?)`
  ).run(
    id,
    input.email.trim().toLowerCase(),
    input.fullName.trim(),
    input.role,
    hashPassword(input.password),
    now
  );

  return {
    id,
    email: input.email.trim().toLowerCase(),
    fullName: input.fullName.trim(),
    role: input.role,
    isActive: true,
    createdAt: now,
  };
}

export function updateAdminUserRole(
  id: string,
  role: AdminRole,
  isActive: boolean
) {
  const db = getDb();
  db.prepare(`UPDATE admin_users SET role = ?, is_active = ? WHERE id = ?`).run(
    role,
    isActive ? 1 : 0,
    id
  );
}

export function updateAdminPassword(id: string, newPassword: string) {
  const db = getDb();
  db.prepare(`UPDATE admin_users SET password_hash = ? WHERE id = ?`).run(
    hashPassword(newPassword),
    id
  );
}

export function deleteAdminUser(id: string) {
  const db = getDb();
  db.prepare(`DELETE FROM admin_users WHERE id = ?`).run(id);
}
