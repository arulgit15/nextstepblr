import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import type { AdminRole } from "@/types/cms";

export async function withAdmin(
  minRole: AdminRole,
  handler: (user: Awaited<ReturnType<typeof requireAdmin>>) => Promise<NextResponse>
) {
  try {
    const user = await requireAdmin(minRole);
    return await handler(user);
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Server error";
    if (msg === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Authentication required" }, { status: 401 });
    }
    if (msg === "FORBIDDEN") {
      return NextResponse.json({ error: "Insufficient permissions" }, { status: 403 });
    }
    console.error("[Admin API Error]", err);
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
