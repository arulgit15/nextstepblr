import type { Metadata } from "next";
import { getSeoForPath, getSiteConfig } from "@/lib/cms";
import type { SiteConfigData } from "@/types/cms";

export function getSiteBaseUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit && !/^https?:\/\/(localhost|127\.0\.0\.1)/i.test(explicit)) {
    return explicit.replace(/\/+$/, "");
  }
  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProd) return `https://${vercelProd.replace(/^https?:\/\//, "").replace(/\/+$/, "")}`;
  const vercelUrl = process.env.VERCEL_URL?.trim();
  if (vercelUrl) return `https://${vercelUrl.replace(/^https?:\/\//, "").replace(/\/+$/, "")}`;
  if (process.env.NODE_ENV === "production") return "https://nextstepblr.vercel.app";
  return (explicit || "http://localhost:3000").replace(/\/+$/, "");
}

export async function buildPageMetadata(
  routePath: string,
  fallback: {
    title: string;
    description?: string;
    ogImage?: string | null;
  }
): Promise<Metadata> {
  const baseUrl = getSiteBaseUrl();
  const [seo, { data: config }] = await Promise.all([
    getSeoForPath(routePath),
    getSiteConfig(),
  ]);

  const cleanPath = routePath === "/" ? "" : routePath;
  const canonicalUrl = seo?.canonicalUrl?.trim()
    ? seo.canonicalUrl.startsWith("http")
      ? seo.canonicalUrl
      : `${baseUrl}${seo.canonicalUrl.startsWith("/") ? seo.canonicalUrl : `/${seo.canonicalUrl}`}`
    : `${baseUrl}${cleanPath}`;

  const title = seo?.title || fallback.title;
  const description =
    seo?.description ||
    fallback.description ||
    config.seoDefaults.defaultDescription;
  const rawOg = seo?.ogImage || fallback.ogImage || config.seoDefaults.defaultOgImage;
  const ogImage = rawOg
    ? rawOg.startsWith("http")
      ? rawOg
      : `${baseUrl}${rawOg.startsWith("/") ? rawOg : `/${rawOg}`}`
    : undefined;

  return {
    title,
    description,
    keywords: [
      "website development Bengaluru",
      "web design company India",
      "digital marketing agency Bengaluru",
      "technical SEO India",
      "Google Ads Meta Ads agency",
      "NextStep Digital Agency",
    ],
    robots: seo?.robots || "index, follow",
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      alternateLocale: ["en_US", "en_GB"],
      siteName: config.brand.agencyName,
      url: canonicalUrl,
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

export function buildBaseStructuredData(
  routePath: string,
  config: SiteConfigData,
  extraNodes: Record<string, unknown>[] = []
): string {
  const baseUrl = getSiteBaseUrl();
  const sameAs = (config.footer.socialLinks || [])
    .map((s) => s.url?.trim())
    .filter((u): u is string => Boolean(u && u.startsWith("http") && !/^https:\/\/(linkedin|x|youtube)\.com\/?$/i.test(u)));

  const graph: Record<string, unknown>[] = [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": `${baseUrl}/#organization`,
      name: `${config.brand.agencyName} Digital Agency`,
      url: baseUrl,
      logo: `${baseUrl}${config.brand.logoUrl || "/logo/nextstep-header.png"}`,
      image: `${baseUrl}${config.seoDefaults.defaultOgImage || "/images/og-nextstep.png"}`,
      email: config.contact.email,
      telephone: config.contact.phone,
      address: {
        "@type": "PostalAddress",
        streetAddress: config.contact.address,
        addressLocality: "Bengaluru",
        addressRegion: "KA",
        postalCode: "560018",
        addressCountry: "IN",
      },
      areaServed: [
        { "@type": "City", name: "Bengaluru" },
        { "@type": "Country", name: "India" },
        "Global",
      ],
      openingHours: "Mo-Sa 09:30-19:00",
      ...(sameAs.length > 0 ? { sameAs } : {}),
    },
    {
      "@type": "WebSite",
      "@id": `${baseUrl}/#website`,
      url: baseUrl,
      name: `${config.brand.agencyName} Digital Agency`,
      publisher: { "@id": `${baseUrl}/#organization` },
      inLanguage: "en-IN",
    },
  ];

  if (routePath !== "/") {
    const segments = routePath.split("/").filter(Boolean);
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: baseUrl },
        ...segments.map((seg, i) => ({
          "@type": "ListItem",
          position: i + 2,
          name: seg.replace(/-/g, " "),
          item: `${baseUrl}/${segments.slice(0, i + 1).join("/")}`,
        })),
      ],
    });
  }

  for (const node of extraNodes) {
    graph.push(node);
  }

  return JSON.stringify({
    "@context": "https://schema.org",
    "@graph": graph,
  });
}
