import type { Metadata } from "next";
import { getSeoForPath, getSiteConfig } from "@/lib/cms";

export async function buildPageMetadata(
  routePath: string,
  fallback: {
    title: string;
    description?: string;
    ogImage?: string | null;
  }
): Promise<Metadata> {
  const [seo, { data: config }] = await Promise.all([
    getSeoForPath(routePath),
    getSiteConfig(),
  ]);

  const title = seo?.title || fallback.title;
  const description =
    seo?.description ||
    fallback.description ||
    config.seoDefaults.defaultDescription;
  const ogImage =
    seo?.ogImage || fallback.ogImage || config.seoDefaults.defaultOgImage;

  return {
    title,
    description,
    robots: seo?.robots || "index, follow",
    alternates: seo?.canonicalUrl
      ? { canonical: seo.canonicalUrl }
      : { canonical: routePath },
    openGraph: {
      title,
      description,
      images: ogImage ? [{ url: ogImage, width: 1200, height: 630, alt: title }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ogImage ? [ogImage] : undefined,
    },
  };
}
