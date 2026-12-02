import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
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
    return NextResponse.json({
      categories: listServiceCategories(true),
      services: listServices(true),
    });
  });
}

export async function POST(req: Request) {
  return withAdmin("editor", async () => {
    const body = await req.json();
    if (body.kind === "category") {
      const category = upsertServiceCategory(body.data);
      revalidatePath("/services");
      revalidatePath("/", "layout");
      return NextResponse.json({ category }, { status: 201 });
    }
    const service = upsertService(body.data);
    revalidatePath("/services");
    revalidatePath(`/services/${service.slug}`);
    return NextResponse.json({ service }, { status: 201 });
  });
}

export async function PUT(req: Request) {
  return withAdmin("editor", async () => {
    const body = await req.json();
    if (body.kind === "category") {
      const category = upsertServiceCategory(body.data);
      revalidatePath("/services");
      revalidatePath("/", "layout");
      return NextResponse.json({ category });
    }
    if (body.kind === "reorder" && Array.isArray(body.items)) {
      for (const item of body.items) {
        const existing = listServices(true).find((s) => s.id === item.id);
        if (existing) {
          upsertService({ ...existing, sortOrder: item.sortOrder });
        }
      }
      revalidatePath("/services");
      return NextResponse.json({ ok: true });
    }
    if (!body.data?.title || !body.data?.slug) {
      return NextResponse.json({ error: "Service title and slug are required" }, { status: 400 });
    }
    const previous = body.data?.id
      ? listServices(true).find((s) => s.id === body.data.id)
      : undefined;
    const service = upsertService(body.data);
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
      deleteServiceCategory(id);
    } else {
      deleteService(id);
    }
    revalidatePath("/services");
    return NextResponse.json({ ok: true });
  });
}
