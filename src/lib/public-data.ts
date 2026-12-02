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

  const site = getSiteConfig({ draft: isPreview });
  const categories = listServiceCategories(isPreview);
  const services = listServices(isPreview);
  const industries = listIndustries(isPreview);
  const locations = listLocations(isPreview);
  const seo = routePath ? getSeoForPath(routePath) : null;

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
