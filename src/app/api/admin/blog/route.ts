import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { deleteBlogPost, listBlogPosts, upsertBlogPost } from "@/lib/cms";
import { withAdmin } from "@/lib/api-helpers";

export async function GET() {
  return withAdmin("viewer", async () => {
    const posts = await listBlogPosts(true);
    return NextResponse.json({ posts });
  });
}

function revalidateBlogRoutes(slug?: string) {
  revalidateTag("cms");
  revalidatePath("/blog");
  revalidatePath("/sitemap.xml");
  revalidatePath("/blog/rss.xml");
  if (slug) {
    revalidatePath(`/blog/${slug}`);
  }
}

export async function POST(req: Request) {
  return withAdmin("editor", async () => {
    const body = await req.json();
    const payload = body?.data || body;
    if (!payload?.title?.trim()) {
      return NextResponse.json({ error: "Article title is required." }, { status: 400 });
    }
    const post = await upsertBlogPost({
      ...payload,
      slug: payload.slug || payload.title,
    });
    revalidateBlogRoutes(post.slug);
    return NextResponse.json({ post }, { status: 201 });
  });
}

export async function PUT(req: Request) {
  return withAdmin("editor", async () => {
    const body = await req.json();
    const payload = body?.data || body;
    if (!payload?.title?.trim()) {
      return NextResponse.json({ error: "Article title is required." }, { status: 400 });
    }
    const post = await upsertBlogPost({
      ...payload,
      slug: payload.slug || payload.title,
    });
    revalidateBlogRoutes(post.slug);
    return NextResponse.json({ post });
  });
}

export async function DELETE(req: Request) {
  return withAdmin("admin", async () => {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "ID required" }, { status: 400 });
    }
    await deleteBlogPost(id);
    revalidateBlogRoutes();
    return NextResponse.json({ ok: true });
  });
}
