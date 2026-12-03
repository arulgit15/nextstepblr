import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import {
  deleteService,
  deleteServiceCategory,
  listServiceCategories,
  listServices,
  upsertService,
  upsertServiceCategory,
} from "@/lib/cms";
import { withAdmin } from "@/lib/api-helpers";

export async function GET() {
  return withAdmin("viewer", async () => {
    const [categories, services] = await Promise.all([
      listServiceCategories(true),
      listServices(true),
    ]);
    return NextResponse.json({
      categories,
      services,
    });
  });
}

export async function POST(req: Request) {
  return withAdmin("editor", async () => {
    const body = await req.json();
    if (body.kind === "category") {
      const category = await upsertServiceCategory(body.data);
      revalidateTag("cms");
      revalidatePath("/services");
      revalidatePath("/", "layout");
      return NextResponse.json({ category }, { status: 201 });
    }
    const service = await upsertService(body.data);
    revalidateTag("cms");
    revalidatePath("/services");
    revalidatePath(`/services/${service.slug}`);
    return NextResponse.json({ service }, { status: 201 });
  });
}

export async function PUT(req: Request) {
  return withAdmin("editor", async () => {
    const body = await req.json();
    if (body.kind === "category") {
      const category = await upsertServiceCategory(body.data);
      revalidateTag("cms");
      revalidatePath("/services");
      revalidatePath("/", "layout");
      return NextResponse.json({ category });
    }
    if (body.kind === "reorder" && Array.isArray(body.items)) {
      const all = await listServices(true);
      for (const item of body.items) {
        const existing = all.find((s) => s.id === item.id);
        if (existing) {
          await upsertService({ ...existing, sortOrder: item.sortOrder });
        }
      }
      revalidateTag("cms");
      revalidatePath("/services");
      return NextResponse.json({ ok: true });
    }
    if (!body.data?.title || !body.data?.slug) {
      return NextResponse.json({ error: "Service title and slug are required" }, { status: 400 });
    }
    const previous = body.data?.id
      ? (await listServices(true)).find((s) => s.id === body.data.id)
      : undefined;
    const service = await upsertService(body.data);
    revalidateTag("cms");
    revalidatePath("/services");
    revalidatePath("/sitemap.xml");
    if (previous && previous.slug !== service.slug) {
      revalidatePath(`/services/${previous.slug}`);
    }
    revalidatePath(`/services/${service.slug}`);
    return NextResponse.json({ service });
  });
}

export async function DELETE(req: Request) {
  return withAdmin("admin", async () => {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    const kind = searchParams.get("kind");
    if (!id) {
      return NextResponse.json({ error: "ID required" }, { status: 400 });
    }
    if (kind === "category") {
      await deleteServiceCategory(id);
    } else {
      await deleteService(id);
    }
    revalidateTag("cms");
    revalidatePath("/services");
    return NextResponse.json({ ok: true });
  });
}
