import { NextResponse } from "next/server";
import { deleteLead, updateLead } from "@/lib/cms";
import { leadUpdateSchema } from "@/lib/validation";
import { withAdmin } from "@/lib/api-helpers";

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  return withAdmin("editor", async () => {
    const { id } = await context.params;
    const body = await req.json();
    const parsed = leadUpdateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid update" },
        { status: 400 }
      );
    }
    const updated = await updateLead(id, parsed.data);
    if (!updated) {
      return NextResponse.json({ error: "Lead not found" }, { status: 404 });
    }
    return NextResponse.json({ lead: updated });
  });
}

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  return withAdmin("admin", async () => {
    const { id } = await context.params;
    await deleteLead(id);
    return NextResponse.json({ ok: true });
  });
}
