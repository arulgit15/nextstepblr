import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import {
  deleteIndustry,
  deleteSeoEntry,
  listIndustries,
  listSeoEntries,
  upsertIndustry,
  upsertSeoEntry,
} from "@/lib/cms";
import { withAdmin } from "@/lib/api-helpers";

export async function GET() {
  return withAdmin("viewer", async () => {
    const [seoEntries, industries] = await Promise.all([
      listSeoEntries(),
      listIndustries(true),
    ]);
    return NextResponse.json({
      seoEntries,
      industries,
    });
  });
}

export async function PUT(req: Request) {
  return withAdmin("editor", async () => {
    const body = await req.json();
    if (body.kind === "industry") {
      const industry = await upsertIndustry(body.data);
      revalidateTag("cms");
      revalidatePath(`/industries/${industry.slug}`);
      revalidatePath("/sitemap.xml");
      revalidateTag("cms");
    revalidatePath("/", "layout");
      return NextResponse.json({ industry });
    }
    const entry = await upsertSeoEntry(body.data);
    revalidateTag("cms");
    revalidatePath(entry.path);
    revalidatePath("/sitemap.xml");
    return NextResponse.json({ entry });
  });
}

export async function DELETE(req: Request) {
  return withAdmin("admin", async () => {
    const { searchParams } = new URL(req.url);
    const kind = searchParams.get("kind");
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "ID required" }, { status: 400 });
    }
    if (kind === "industry") {
      await deleteIndustry(id);
    } else {
      await deleteSeoEntry(id);
    }
    revalidateTag("cms");
    revalidatePath("/", "layout");
    return NextResponse.json({ ok: true });
  });
}
