import crypto from "node:crypto";
import { cookies } from "next/headers";
import { getDb, hashPassword, verifyPassword } from "@/lib/db/sqlite-db";
import { getReadySupabase } from "@/lib/db/supabase-backend";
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

interface AdminRow {
  id: string;
  email: string;
  full_name: string;
  role: AdminRole;
  password_hash?: string;
  is_active: boolean | number;
  created_at: string;
}

function mapAdminRow(row: AdminRow): AdminUser {
  return {
    id: row.id,
    email: row.email,
    fullName: row.full_name,
    role: row.role,
    isActive: Boolean(row.is_active),
    createdAt: row.created_at,
  };
}

export async function authenticateAdmin(
  email: string,
  password: string
): Promise<{ user: AdminUser; token: string } | null> {
  const cleanEmail = email.trim().toLowerCase();
  const sb = await getReadySupabase();
  let row: AdminRow | undefined;

  if (sb) {
    const { data } = await sb
      .from("admin_users")
      .select("id, email, full_name, role, password_hash, is_active, created_at")
      .eq("email", cleanEmail)
      .maybeSingle();
    if (data) row = data as AdminRow;
  } else {
    const db = getDb();
    row = db
      .prepare(
        `SELECT id, email, full_name, role, password_hash, is_active, created_at
         FROM admin_users WHERE email = ?`
      )
      .get(cleanEmail) as AdminRow | undefined;
  }

  if (!row || !row.is_active || !row.password_hash) return null;
  if (!verifyPassword(password, row.password_hash)) return null;

  const user = mapAdminRow(row);
  const token = signPayload({
    userId: user.id,
    email: user.email,
    role: user.role,
    exp: Date.now() + 1000 * 60 * 60 * 24 * 7,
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

  const sb = await getReadySupabase();
  let row: AdminRow | undefined;

  if (sb) {
    const byId = await sb
      .from("admin_users")
      .select("id, email, full_name, role, is_active, created_at")
      .eq("id", payload.userId)
      .maybeSingle();
    if (byId.data) row = byId.data as AdminRow;
    else if (payload.email) {
      const byEmail = await sb
        .from("admin_users")
        .select("id, email, full_name, role, is_active, created_at")
        .eq("email", payload.email.trim().toLowerCase())
        .maybeSingle();
      if (byEmail.data) row = byEmail.data as AdminRow;
    }
  } else {
    const db = getDb();
    row = db
      .prepare(
        `SELECT id, email, full_name, role, is_active, created_at
         FROM admin_users WHERE id = ?`
      )
      .get(payload.userId) as AdminRow | undefined;

    if (!row && payload.email) {
      row = db
        .prepare(
          `SELECT id, email, full_name, role, is_active, created_at
           FROM admin_users WHERE email = ?`
        )
        .get(payload.email.trim().toLowerCase()) as AdminRow | undefined;
    }
  }

  if (!row || !row.is_active) return null;
  return mapAdminRow(row);
}

export function hasRole(user: AdminUser | null, minRole: AdminRole): boolean {
  if (!user || !user.isActive) return false;
  return ROLE_RANK[user.role] >= ROLE_RANK[minRole];
}

export async function requireAdmin(
  minRole: AdminRole = "viewer"
): Promise<AdminUser> {
  const user = await getCurrentAdmin();
  if (!user) throw new Error("UNAUTHORIZED");
  if (!hasRole(user, minRole)) throw new Error("FORBIDDEN");
  return user;
}

export async function listAdminUsers(): Promise<AdminUser[]> {
  const sb = await getReadySupabase();
  if (sb) {
    const { data, error } = await sb
      .from("admin_users")
      .select("id, email, full_name, role, is_active, created_at")
      .order("created_at", { ascending: true });
    if (error) throw new Error(error.message);
    return (data || []).map((r) => mapAdminRow(r as AdminRow));
  }

  const db = getDb();
  const rows = db
    .prepare(
      `SELECT id, email, full_name, role, is_active, created_at FROM admin_users ORDER BY created_at ASC`
    )
    .all() as unknown as AdminRow[];
  return rows.map(mapAdminRow);
}

export async function createAdminUser(input: {
  email: string;
  fullName: string;
  role: AdminRole;
  password: string;
}): Promise<AdminUser> {
  const id = crypto.randomUUID();
  const now = new Date().toISOString();
  const cleanEmail = input.email.trim().toLowerCase();
  const cleanName = input.fullName.trim();
  const pwHash = hashPassword(input.password);

  const sb = await getReadySupabase();
  if (sb) {
    const { error } = await sb.from("admin_users").insert({
      id,
      email: cleanEmail,
      full_name: cleanName,
      role: input.role,
      password_hash: pwHash,
      is_active: true,
      created_at: now,
    });
    if (error) throw new Error(error.message);
  } else {
    const db = getDb();
    db.prepare(
      `INSERT INTO admin_users (id, email, full_name, role, password_hash, is_active, created_at)
       VALUES (?, ?, ?, ?, ?, 1, ?)`
    ).run(id, cleanEmail, cleanName, input.role, pwHash, now);
  }

  return {
    id,
    email: cleanEmail,
    fullName: cleanName,
    role: input.role,
    isActive: true,
    createdAt: now,
  };
}

export async function updateAdminUserRole(
  id: string,
  role: AdminRole,
  isActive: boolean
): Promise<void> {
  const sb = await getReadySupabase();
  if (sb) {
    const { error } = await sb
      .from("admin_users")
      .update({ role, is_active: isActive })
      .eq("id", id);
    if (error) throw new Error(error.message);
    return;
  }
  const db = getDb();
  db.prepare(`UPDATE admin_users SET role = ?, is_active = ? WHERE id = ?`).run(
    role,
    isActive ? 1 : 0,
    id
  );
}

export async function updateAdminPassword(
  id: string,
  newPassword: string
): Promise<void> {
  const pwHash = hashPassword(newPassword);
  const sb = await getReadySupabase();
  if (sb) {
    const { error } = await sb
      .from("admin_users")
      .update({ password_hash: pwHash })
      .eq("id", id);
    if (error) throw new Error(error.message);
    return;
  }
  const db = getDb();
  db.prepare(`UPDATE admin_users SET password_hash = ? WHERE id = ?`).run(
    pwHash,
    id
  );
}

export async function deleteAdminUser(id: string): Promise<void> {
  const sb = await getReadySupabase();
  if (sb) {
    const { error } = await sb.from("admin_users").delete().eq("id", id);
    if (error) throw new Error(error.message);
    return;
  }
  const db = getDb();
  db.prepare(`DELETE FROM admin_users WHERE id = ?`).run(id);
}
