import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { NextResponse } from "next/server";
import {
  createMediaAsset,
  deleteMediaAsset,
  getHomePage,
  getMediaAssetById,
  getSiteConfig,
  listBlogPosts,
  listMediaAssets,
  listPortfolioProjects,
  listServices,
  listTeamMembers,
  updateMediaAsset,
} from "@/lib/cms";
import { withAdmin } from "@/lib/api-helpers";
import {
  createSupabaseAdminClient,
  isSupabaseServerConfigured,
} from "@/lib/supabase/server";

const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads");
const ALLOWED_TYPES = new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/gif",
  "image/svg+xml",
  "video/mp4",
  "video/webm",
]);

interface MediaReferenceContext {
  logoUrl?: string | null;
  defaultOgImage?: string | null;
  heroBgImage?: string | null;
  heroBgVideo?: string | null;
  services: Array<{ title: string; imageUrl?: string | null }>;
  projects: Array<{ title: string; images: string[]; videoUrl?: string | null }>;
  members: Array<{ name: string; photoUrl?: string | null }>;
  blogPosts: Array<{ title: string; coverImageUrl?: string | null; ogImage?: string | null }>;
}

async function buildMediaReferenceContext(): Promise<MediaReferenceContext> {
  const [siteRes, homeRes, services, projects, members, blogPosts] = await Promise.all([
    getSiteConfig({ draft: true }),
    getHomePage(true),
    listServices(true),
    listPortfolioProjects(true),
    listTeamMembers(true),
    listBlogPosts(true),
  ]);
  return {
    logoUrl: siteRes.data.brand.logoUrl,
    defaultOgImage: siteRes.data.seoDefaults.defaultOgImage,
    heroBgImage: homeRes.data.hero.backgroundImageUrl,
    heroBgVideo: homeRes.data.hero.backgroundVideoUrl,
    services,
    projects,
    members,
    blogPosts,
  };
}

function findMediaReferences(url: string, ctx: MediaReferenceContext): string[] {
  const refs: string[] = [];
  if (ctx.logoUrl === url) refs.push("Brand Logo");
  if (ctx.defaultOgImage === url) refs.push("Default OG Image");
  if (ctx.heroBgImage === url || ctx.heroBgVideo === url) {
    refs.push("Homepage Hero Media");
  }
  for (const s of ctx.services) {
    if (s.imageUrl === url) refs.push(`Service: ${s.title}`);
  }
  for (const p of ctx.projects) {
    if (p.images.includes(url) || p.videoUrl === url) refs.push(`Project: ${p.title}`);
  }
  for (const m of ctx.members) {
    if (m.photoUrl === url) refs.push(`Team: ${m.name}`);
  }
  for (const b of ctx.blogPosts) {
    if (b.coverImageUrl === url || b.ogImage === url) refs.push(`Blog: ${b.title}`);
  }
  return refs;
}

function extractSupabaseStoragePath(url: string): string | null {
  const marker = "/storage/v1/object/public/media/";
  const idx = url.indexOf(marker);
  if (idx === -1) return null;
  const raw = url.slice(idx + marker.length).split("?")[0];
  return raw ? decodeURIComponent(raw) : null;
}

async function removeStoredMediaObject(
  url: string,
  supabase: ReturnType<typeof createSupabaseAdminClient> | null
) {
  if (!url) return;
  if (url.startsWith("/uploads/")) {
    const filePath = path.join(process.cwd(), "public", url.replace(/^\//, ""));
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
    return;
  }
  const storagePath = extractSupabaseStoragePath(url);
  if (storagePath && supabase) {
    const { error } = await supabase.storage.from("media").remove([storagePath]);
    if (error) {
      console.warn("[Media Cleanup] Failed to remove Supabase object:", storagePath, error.message);
    }
  }
}

export async function GET(req: Request) {
  return withAdmin("viewer", async () => {
    const { searchParams } = new URL(req.url);
    const folder = searchParams.get("folder") || undefined;
    const [rawAssets, refCtx] = await Promise.all([
      listMediaAssets(folder),
      buildMediaReferenceContext(),
    ]);
    const assets = rawAssets.map((a) => ({
      ...a,
      usedBy: findMediaReferences(a.url, refCtx),
    }));
    return NextResponse.json({ assets });
  });
}

export async function POST(req: Request) {
  return withAdmin("editor", async () => {
    const formData = await req.formData();
    const file = formData.get("file");
    const folder = String(formData.get("folder") || "general").replace(
      /[^a-z0-9-_]/gi,
      ""
    );
    const altText = String(formData.get("altText") || "");
    const replaceId = formData.get("replaceId")
      ? String(formData.get("replaceId"))
      : null;

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }
    if (!ALLOWED_TYPES.has(file.type)) {
      return NextResponse.json(
        { error: `Unsupported file type: ${file.type}` },
        { status: 400 }
      );
    }
    if (file.size > 25 * 1024 * 1024) {
      return NextResponse.json(
        { error: "File exceeds 25 MB upload limit" },
        { status: 400 }
      );
    }

    const ext = path.extname(file.name) || ".bin";
    const safeName = `${Date.now()}-${crypto.randomUUID().slice(0, 6)}${ext}`;
    const buffer = Buffer.from(await file.arrayBuffer());

    let url = `/uploads/${safeName}`;
    const supabase = isSupabaseServerConfigured()
      ? createSupabaseAdminClient()
      : null;

    if (supabase) {
      const storagePath = `${folder || "general"}/${safeName}`;
      const { error: uploadErr } = await supabase.storage
        .from("media")
        .upload(storagePath, buffer, {
          contentType: file.type,
          upsert: true,
        });
      if (uploadErr) {
        return NextResponse.json(
          { error: `Supabase upload failed: ${uploadErr.message}` },
          { status: 500 }
        );
      }
      const { data: pub } = supabase.storage
        .from("media")
        .getPublicUrl(storagePath);
      url = pub.publicUrl;
    } else {
      try {
        if (!fs.existsSync(UPLOAD_DIR)) {
          fs.mkdirSync(UPLOAD_DIR, { recursive: true });
        }
        const dest = path.join(UPLOAD_DIR, safeName);
        fs.writeFileSync(dest, buffer);
      } catch {
        return NextResponse.json(
          {
            error:
              "Disk storage is read-only here. Configure Supabase Storage environment variables for uploads.",
          },
          { status: 503 }
        );
      }
    }

    if (replaceId) {
      const previous = await getMediaAssetById(replaceId);
      const updated = await updateMediaAsset(replaceId, {
        url,
        fileName: file.name,
        altText: altText || file.name,
        folder,
      });
      if (previous && previous.url !== url) {
        await removeStoredMediaObject(previous.url, supabase);
      }
      return NextResponse.json({ asset: updated });
    }

    const asset = await createMediaAsset({
      fileName: file.name,
      url,
      mimeType: file.type,
      sizeBytes: file.size,
      folder: folder || "general",
      altText: altText || file.name,
    });

    return NextResponse.json({ asset }, { status: 201 });
  });
}

export async function PATCH(req: Request) {
  return withAdmin("editor", async () => {
    const body = await req.json();
    if (!body.id) {
      return NextResponse.json({ error: "Asset ID required" }, { status: 400 });
    }
    const updated = await updateMediaAsset(body.id, {
      altText: body.altText,
      folder: body.folder,
    });
    return NextResponse.json({ asset: updated });
  });
}

export async function DELETE(req: Request) {
  return withAdmin("admin", async () => {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "Asset ID required" }, { status: 400 });
    }
    const removed = await deleteMediaAsset(id);
    if (removed) {
      const supabase = isSupabaseServerConfigured()
        ? createSupabaseAdminClient()
        : null;
      await removeStoredMediaObject(removed.url, supabase);
    }
    return NextResponse.json({ ok: true });
  });
}
