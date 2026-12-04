import {
  getSeoForPath,
  getSiteConfig,
  listIndustries,
  listLocations,
  listServiceCategories,
  listServices,
} from "@/lib/cms";
import { getCurrentAdmin } from "@/lib/auth";
import { buildBaseStructuredData } from "@/lib/seo";

export async function getPublicShellData(
  searchParams?: { preview?: string },
  routePath = "/"
) {
  const wantsPreview = searchParams?.preview === "1";
  const admin = wantsPreview ? await getCurrentAdmin() : null;
  const isPreview = Boolean(wantsPreview && admin);

  const [site, categories, services, industries, locations, seo] = await Promise.all([
    getSiteConfig({ draft: isPreview }),
    listServiceCategories(isPreview),
    listServices(isPreview),
    listIndustries(isPreview),
    listLocations(isPreview),
    routePath ? getSeoForPath(routePath) : Promise.resolve(null),
  ]);

  const rawCustomJsonLd = seo?.structuredData?.trim() || "";
  const isLegacyPlaceholderSchema = rawCustomJsonLd.includes("https://nextstep.agency");
  const structuredData =
    rawCustomJsonLd && !isLegacyPlaceholderSchema
      ? rawCustomJsonLd
      : buildBaseStructuredData(routePath, site.data);

  return {
    config: site.data,
    categories,
    services,
    industries,
    locations,
    structuredData,
    isPreview,
  };
}
