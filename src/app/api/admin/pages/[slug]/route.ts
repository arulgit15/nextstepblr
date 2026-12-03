import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { getCmsPage, getContactPage, publishCmsPage, saveCmsPage } from "@/lib/cms";
import { withAdmin } from "@/lib/api-helpers";

export async function GET(
  _req: Request,
  context: { params: Promise<{ slug: string }> }
) {
  return withAdmin("viewer", async () => {
    const { slug } = await context.params;
    const draft =
      slug === "contact"
        ? await getContactPage(true)
        : await getCmsPage(slug, { draft: true });
    if (!draft) {
      return NextResponse.json({ error: "Page not found" }, { status: 404 });
    }
    return NextResponse.json(draft);
  });
}

export async function PUT(
  req: Request,
  context: { params: Promise<{ slug: string }> }
) {
  return withAdmin("editor", async () => {
    const { slug } = await context.params;
    const body = await req.json();
    const publishNow = body.publishNow !== false;
    await saveCmsPage(slug, body.data, publishNow);
    revalidateTag("cms");
    revalidatePath(slug === "home" ? "/" : `/${slug}`);
    return NextResponse.json({ ok: true, hasUnpublishedChanges: !publishNow });
  });
}

export async function POST(
  _req: Request,
  context: { params: Promise<{ slug: string }> }
) {
  return withAdmin("editor", async () => {
    const { slug } = await context.params;
    await publishCmsPage(slug);
    revalidateTag("cms");
    revalidatePath(slug === "home" ? "/" : `/${slug}`);
    return NextResponse.json({ ok: true, hasUnpublishedChanges: false });
  });
}
