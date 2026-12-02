import { NextResponse } from "next/server";
import { authenticateAdmin, setAdminSessionCookie } from "@/lib/auth";
import { loginSchema } from "@/lib/validation";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid credentials" },
        { status: 400 }
      );
    }

    const result = await authenticateAdmin(
      parsed.data.email,
      parsed.data.password
    );
    if (!result) {
      return NextResponse.json(
        { error: "Invalid email or password" },
        { status: 401 }
      );
    }

    const forwardedProto = req.headers.get("x-forwarded-proto") || "";
    const reqUrl = new URL(req.url);
    const isHttps =
      forwardedProto.split(",")[0].trim() === "https" ||
      reqUrl.protocol === "https:";

    await setAdminSessionCookie(result.token, isHttps);
    return NextResponse.json({ user: result.user });
  } catch (err) {
    console.error("[Login Error]", err);
    return NextResponse.json(
      { error: "Unable to sign in right now" },
      { status: 500 }
    );
  }
}
