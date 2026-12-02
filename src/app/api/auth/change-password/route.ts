import { NextResponse } from "next/server";
import { authenticateAdmin, updateAdminPassword } from "@/lib/auth";
import { withAdmin } from "@/lib/api-helpers";

export async function POST(req: Request) {
  return withAdmin("viewer", async (user) => {
    const body = await req.json();
    const currentPassword = String(body.currentPassword || "");
    const newPassword = String(body.newPassword || "");

    if (newPassword.length < 6) {
      return NextResponse.json(
        { error: "New password must be at least 6 characters" },
        { status: 400 }
      );
    }

    const verified = await authenticateAdmin(user.email, currentPassword);
    if (!verified) {
      return NextResponse.json(
        { error: "Current password is incorrect" },
        { status: 400 }
      );
    }

    await updateAdminPassword(user.id, newPassword);
    return NextResponse.json({ ok: true });
  });
}
