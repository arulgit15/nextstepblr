import type { Metadata } from "next";
import type React from "react";
import "./globals.css";
import { getSiteConfig } from "@/lib/cms";
import {
  getContrastInk,
  hexToRgbTuple,
  isDarkSurface,
  normalizeHex,
} from "@/lib/color-utils";
import { resolveEditorialFontVar, resolvePrimaryFontVar } from "@/lib/font-catalog";
import { getActiveFontClasses } from "@/lib/fonts";
import { getSiteBaseUrl } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { data: config } = await getSiteConfig();
  const baseUrl = getSiteBaseUrl();
  const ogImg = config.seoDefaults.defaultOgImage || "/images/og-nextstep.png";
  return {
    metadataBase: new URL(baseUrl),
    title: {
      default: `${config.brand.agencyName} — ${config.brand.tagline}`,
      template: `%s${config.seoDefaults.siteTitleSuffix}`,
    },
    description: config.seoDefaults.defaultDescription,
    alternates: {
      types: {
        "application/rss+xml": `${baseUrl}/blog/rss.xml`,
      },
    },
    manifest: "/manifest.webmanifest",
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/icons/favicon-16x16.png", sizes: "16x16", type: "image/png" },
        { url: "/icons/favicon-32x32.png", sizes: "32x32", type: "image/png" },
        { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
        { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      ],
      shortcut: "/favicon.ico",
      apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    },
    openGraph: {
      title: `${config.brand.agencyName} — ${config.brand.tagline}`,
      description: config.seoDefaults.defaultDescription,
      images: [{ url: ogImg, width: 1200, height: 630, alt: config.brand.agencyName }],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${config.brand.agencyName} — ${config.brand.tagline}`,
      description: config.seoDefaults.defaultDescription,
      images: [ogImg],
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { data: config } = await getSiteConfig();
  const accent = normalizeHex(config.brand.accentColor, "#BD1622");
  const accentRgb = hexToRgbTuple(accent, "189, 22, 34");
  const accentInk = getContrastInk(accent);
  const bg = normalizeHex(config.brand.backgroundColor, "#000000");
  const darkMode = isDarkSurface(bg);
  const primaryFontVar = resolvePrimaryFontVar(config.brand.fontPrimary);
  const editorialFontVar = resolveEditorialFontVar(config.brand.fontEditorial);
  const activeFontClasses = getActiveFontClasses(
    config.brand.fontPrimary,
    config.brand.fontEditorial
  );

  return (
    <html
      lang="en"
      data-theme={darkMode ? "dark" : "light"}
      className={activeFontClasses}
      style={
        {
          "--ns-accent": accent,
          "--ns-accent-rgb": accentRgb,
          "--ns-accent-ink": accentInk,
          "--ns-bg": bg,
          "--ns-font-primary": primaryFontVar,
          "--ns-font-editorial": editorialFontVar,
          colorScheme: darkMode ? "dark" : "light",
        } as React.CSSProperties
      }
    >
      <body className="min-h-screen bg-[var(--ns-bg)] text-[var(--ns-text-primary)] antialiased selection:bg-[rgba(var(--ns-accent-rgb),0.28)] selection:text-[var(--ns-text-primary)]">
        {children}
      </body>
    </html>
  );
}
