import type { MetadataRoute } from "next";
import { getSiteConfig } from "@/lib/cms";
import { normalizeHex } from "@/lib/color-utils";

export const dynamic = "force-dynamic";

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const { data: config } = await getSiteConfig();
  return {
    name: `${config.brand.agencyName} — Digital Agency`,
    short_name: config.brand.agencyName,
    description: config.seoDefaults.defaultDescription,
    start_url: "/",
    display: "standalone",
    background_color: normalizeHex(config.brand.backgroundColor, "#000000"),
    theme_color: normalizeHex(config.brand.accentColor, "#FE0000"),
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/icons/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
