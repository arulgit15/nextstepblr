import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import {
  deleteTeamMember,
  listTeamMembers,
  upsertTeamMember,
} from "@/lib/cms";
import { withAdmin } from "@/lib/api-helpers";

export async function GET() {
  return withAdmin("viewer", async () => {
    return NextResponse.json({ members: await listTeamMembers(true) });
  });
}

export async function POST(req: Request) {
  return withAdmin("editor", async () => {
    const body = await req.json();
    const member = await upsertTeamMember(body.data);
    revalidateTag("cms");
    revalidatePath("/team");
    return NextResponse.json({ member }, { status: 201 });
  });
}

export async function PUT(req: Request) {
  return withAdmin("editor", async () => {
    const body = await req.json();
    if (body.kind === "reorder" && Array.isArray(body.items)) {
      const all = await listTeamMembers(true);
      for (const item of body.items) {
        const existing = all.find((m) => m.id === item.id);
        if (existing) {
          await upsertTeamMember({ ...existing, sortOrder: item.sortOrder });
        }
      }
      revalidateTag("cms");
    revalidatePath("/team");
      return NextResponse.json({ ok: true });
    }
    const member = await upsertTeamMember(body.data);
    revalidateTag("cms");
    revalidatePath("/team");
    return NextResponse.json({ member });
  });
}

export async function DELETE(req: Request) {
  return withAdmin("admin", async () => {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "ID required" }, { status: 400 });
    }
    await deleteTeamMember(id);
    revalidateTag("cms");
    revalidatePath("/team");
    return NextResponse.json({ ok: true });
  });
}
