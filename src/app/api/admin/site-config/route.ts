import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { getSiteConfig, publishSiteConfig, saveSiteConfig } from "@/lib/cms";
import { withAdmin } from "@/lib/api-helpers";

export async function GET() {
  return withAdmin("viewer", async () => {
    const [draft, published] = await Promise.all([
      getSiteConfig({ draft: true }),
      getSiteConfig({ draft: false }),
    ]);
    return NextResponse.json({
      draft: draft.data,
      published: published.data,
      hasUnpublishedChanges: draft.hasUnpublishedChanges,
      updatedAt: draft.updatedAt,
      publishedAt: draft.publishedAt,
    });
  });
}

export async function PUT(req: Request) {
  return withAdmin("editor", async () => {
    const body = await req.json();
    const publishNow = body.publishNow !== false;
    await saveSiteConfig(body.data, publishNow);
    revalidateTag("cms");
    revalidatePath("/", "layout");
    return NextResponse.json({
      ok: true,
      hasUnpublishedChanges: !publishNow,
    });
  });
}

export async function POST() {
  return withAdmin("editor", async () => {
    await publishSiteConfig();
    revalidateTag("cms");
    revalidatePath("/", "layout");
    return NextResponse.json({ ok: true, hasUnpublishedChanges: false });
  });
}
