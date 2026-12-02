import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import {
  deleteIndustry,
  deleteLocation,
  deleteSeoEntry,
  listIndustries,
  listLocations,
  listSeoEntries,
  upsertIndustry,
  upsertLocation,
  upsertSeoEntry,
} from "@/lib/cms";
import { withAdmin } from "@/lib/api-helpers";

export async function GET() {
  return withAdmin("viewer", async () => {
    return NextResponse.json({
      seoEntries: listSeoEntries(),
      industries: listIndustries(true),
      locations: listLocations(true),
    });
  });
}

export async function PUT(req: Request) {
  return withAdmin("editor", async () => {
    const body = await req.json();
    if (body.kind === "industry") {
      const industry = upsertIndustry(body.data);
      revalidatePath(`/industries/${industry.slug}`);
      revalidatePath("/sitemap.xml");
      revalidatePath("/", "layout");
      return NextResponse.json({ industry });
    }
    if (body.kind === "location") {
      const location = upsertLocation(body.data);
      revalidatePath(`/locations/${location.slug}`);
      revalidatePath("/sitemap.xml");
      revalidatePath("/", "layout");
      return NextResponse.json({ location });
    }
    const entry = upsertSeoEntry(body.data);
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
      deleteIndustry(id);
    } else if (kind === "location") {
      deleteLocation(id);
    } else {
      deleteSeoEntry(id);
    }
    revalidatePath("/", "layout");
    return NextResponse.json({ ok: true });
  });
}
