import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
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
    return NextResponse.json({
      categories: listPortfolioCategories(),
      projects: listPortfolioProjects(true),
    });
  });
}

export async function POST(req: Request) {
  return withAdmin("editor", async () => {
    const body = await req.json();
    if (body.kind === "category") {
      const category = upsertPortfolioCategory(body.data);
      revalidatePath("/work");
      return NextResponse.json({ category }, { status: 201 });
    }
    const project = upsertPortfolioProject(body.data);
    revalidatePath("/work");
    return NextResponse.json({ project }, { status: 201 });
  });
}

export async function PUT(req: Request) {
  return withAdmin("editor", async () => {
    const body = await req.json();
    if (body.kind === "category") {
      const category = upsertPortfolioCategory(body.data);
      revalidatePath("/work");
      return NextResponse.json({ category });
    }
    if (body.kind === "reorder" && Array.isArray(body.items)) {
      for (const item of body.items) {
        const existing = listPortfolioProjects(true).find((p) => p.id === item.id);
        if (existing) {
          upsertPortfolioProject({ ...existing, sortOrder: item.sortOrder });
        }
      }
      revalidatePath("/work");
      return NextResponse.json({ ok: true });
    }
    const project = upsertPortfolioProject(body.data);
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
      deletePortfolioCategory(id);
    } else {
      deletePortfolioProject(id);
    }
    revalidatePath("/work");
    return NextResponse.json({ ok: true });
  });
}
