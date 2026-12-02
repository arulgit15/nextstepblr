import { NextResponse } from "next/server";
import {
  createAdminUser,
  deleteAdminUser,
  listAdminUsers,
  updateAdminPassword,
  updateAdminUserRole,
} from "@/lib/auth";
import { withAdmin } from "@/lib/api-helpers";

export async function GET() {
  return withAdmin("admin", async () => {
    return NextResponse.json({ users: await listAdminUsers() });
  });
}

export async function POST(req: Request) {
  return withAdmin("super_admin", async () => {
    const body = await req.json();
    if (!body.email || !body.fullName || !body.password || String(body.password).length < 6) {
      return NextResponse.json(
        { error: "Email, full name, and 6+ char password are required" },
        { status: 400 }
      );
    }
    const user = await createAdminUser({
      email: body.email,
      fullName: body.fullName,
      role: body.role || "editor",
      password: body.password,
    });
    return NextResponse.json({ user }, { status: 201 });
  });
}

export async function PATCH(req: Request) {
  return withAdmin("super_admin", async () => {
    const body = await req.json();
    if (!body.id) {
      return NextResponse.json({ error: "User ID required" }, { status: 400 });
    }
    if (body.resetPassword) {
      if (String(body.resetPassword).length < 6) {
        return NextResponse.json(
          { error: "Password must be at least 6 characters" },
          { status: 400 }
        );
      }
      await updateAdminPassword(body.id, String(body.resetPassword));
      return NextResponse.json({ ok: true });
    }
    const existing = (await listAdminUsers()).find((u) => u.id === body.id);
    if (!existing) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }
    const nextRole = body.role ?? existing.role;
    const nextActive = typeof body.isActive === "boolean" ? body.isActive : existing.isActive;
    await updateAdminUserRole(body.id, nextRole, nextActive);
    return NextResponse.json({ ok: true });
  });
}

export async function DELETE(req: Request) {
  return withAdmin("super_admin", async (admin) => {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "User ID required" }, { status: 400 });
    }
    if (id === admin.id) {
      return NextResponse.json({ error: "Cannot delete your own account" }, { status: 400 });
    }
    await deleteAdminUser(id);
    return NextResponse.json({ ok: true });
  });
}
