import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import {
  deletePortfolioCategory,
  deletePortfolioProject,
  listPortfolioCategories,
  listPortfolioProjects,
  upsertPortfolioCategory,
  upsertPortfolioProject,
} from "@/lib/cms";
import { withAdmin } from "@/lib/api-helpers";

export async function GET() {
  return withAdmin("viewer", async () => {
    const [categories, projects] = await Promise.all([
      listPortfolioCategories(),
      listPortfolioProjects(true),
    ]);
    return NextResponse.json({
      categories,
      projects,
    });
  });
}

export async function POST(req: Request) {
  return withAdmin("editor", async () => {
    const body = await req.json();
    if (body.kind === "category") {
      const category = await upsertPortfolioCategory(body.data);
      revalidateTag("cms");
    revalidatePath("/work");
      return NextResponse.json({ category }, { status: 201 });
    }
    const project = await upsertPortfolioProject(body.data);
    revalidateTag("cms");
    revalidatePath("/work");
    return NextResponse.json({ project }, { status: 201 });
  });
}

export async function PUT(req: Request) {
  return withAdmin("editor", async () => {
    const body = await req.json();
    if (body.kind === "category") {
      const category = await upsertPortfolioCategory(body.data);
      revalidateTag("cms");
    revalidatePath("/work");
      return NextResponse.json({ category });
    }
    if (body.kind === "reorder" && Array.isArray(body.items)) {
      const all = await listPortfolioProjects(true);
      for (const item of body.items) {
        const existing = all.find((p) => p.id === item.id);
        if (existing) {
          await upsertPortfolioProject({ ...existing, sortOrder: item.sortOrder });
        }
      }
      revalidateTag("cms");
    revalidatePath("/work");
      return NextResponse.json({ ok: true });
    }
    const project = await upsertPortfolioProject(body.data);
    revalidateTag("cms");
    revalidatePath("/work");
    return NextResponse.json({ project });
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
      await deletePortfolioCategory(id);
    } else {
      await deletePortfolioProject(id);
    }
    revalidateTag("cms");
    revalidatePath("/work");
    return NextResponse.json({ ok: true });
  });
}
