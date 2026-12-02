import type { Metadata } from "next";
import { getSeoForPath, getSiteConfig } from "@/lib/cms";

export function buildPageMetadata(
  routePath: string,
  fallback: {
    title: string;
    description?: string;
    ogImage?: string | null;
  }
): Metadata {
  const seo = getSeoForPath(routePath);
  const { data: config } = getSiteConfig();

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
      images: ogImage ? [ogImage] : undefined,
    },
  };
}
