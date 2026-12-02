import {
  getSeoForPath,
  getSiteConfig,
  listIndustries,
  listLocations,
  listServiceCategories,
  listServices,
} from "@/lib/cms";
import { getCurrentAdmin } from "@/lib/auth";

export async function getPublicShellData(
  searchParams?: { preview?: string },
  routePath?: string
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

  return {
    config: site.data,
    categories,
    services,
    industries,
    locations,
    structuredData: seo?.structuredData || "",
    isPreview,
  };
}
