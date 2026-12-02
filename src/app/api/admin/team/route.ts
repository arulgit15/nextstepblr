import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import {
  deleteTeamMember,
  listTeamMembers,
  upsertTeamMember,
} from "@/lib/cms";
import { withAdmin } from "@/lib/api-helpers";

export async function GET() {
  return withAdmin("viewer", async () => {
    return NextResponse.json({ members: listTeamMembers(true) });
  });
}

export async function POST(req: Request) {
  return withAdmin("editor", async () => {
    const body = await req.json();
    const member = upsertTeamMember(body.data);
    revalidatePath("/team");
    return NextResponse.json({ member }, { status: 201 });
  });
}

export async function PUT(req: Request) {
  return withAdmin("editor", async () => {
    const body = await req.json();
    if (body.kind === "reorder" && Array.isArray(body.items)) {
      for (const item of body.items) {
        const existing = listTeamMembers(true).find((m) => m.id === item.id);
        if (existing) {
          upsertTeamMember({ ...existing, sortOrder: item.sortOrder });
        }
      }
      revalidatePath("/team");
      return NextResponse.json({ ok: true });
    }
    const member = upsertTeamMember(body.data);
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
    deleteTeamMember(id);
    revalidatePath("/team");
    return NextResponse.json({ ok: true });
  });
}
