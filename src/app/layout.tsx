import type { Metadata } from "next";
import type React from "react";
import {
  Albert_Sans,
  Cormorant_Garamond,
  DM_Sans,
  Fraunces,
  Instrument_Serif,
  JetBrains_Mono,
  Lora,
  Manrope,
  Outfit,
  Playfair_Display,
  Plus_Jakarta_Sans,
  Space_Grotesk,
  Syne,
} from "next/font/google";
import "./globals.css";
import { getSiteConfig } from "@/lib/cms";
import { getContrastInk, hexToRgbTuple, normalizeHex } from "@/lib/color-utils";
import { resolveEditorialFontVar, resolvePrimaryFontVar } from "@/lib/font-catalog";

const albertSans = Albert_Sans({ subsets: ["latin"], variable: "--font-albert-sans", display: "swap" });
const plusJakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-plus-jakarta", display: "swap" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans", display: "swap" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit", display: "swap" });
const syne = Syne({ subsets: ["latin"], variable: "--font-syne", display: "swap" });

const instrumentSerif = Instrument_Serif({ subsets: ["latin"], weight: ["400"], style: ["normal", "italic"], variable: "--font-instrument-serif", display: "swap" });
const playfairDisplay = Playfair_Display({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-playfair-display", display: "swap" });
const cormorantGaramond = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "600"], style: ["normal", "italic"], variable: "--font-cormorant-garamond", display: "swap" });
const fraunces = Fraunces({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-fraunces", display: "swap" });
const lora = Lora({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-lora", display: "swap" });

const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono", display: "swap" });

const FONT_VARS_CLASS = [
  albertSans.variable,
  plusJakarta.variable,
  spaceGrotesk.variable,
  manrope.variable,
  dmSans.variable,
  outfit.variable,
  syne.variable,
  instrumentSerif.variable,
  playfairDisplay.variable,
  cormorantGaramond.variable,
  fraunces.variable,
  lora.variable,
  jetbrainsMono.variable,
].join(" ");

export async function generateMetadata(): Promise<Metadata> {
  const { data: config } = getSiteConfig();
  const ogImg = config.seoDefaults.defaultOgImage || "/images/og-nextstep.png";
  return {
    metadataBase: new URL(
      process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
    ),
    title: {
      default: `${config.brand.agencyName} — ${config.brand.tagline}`,
      template: `%s${config.seoDefaults.siteTitleSuffix}`,
    },
    description: config.seoDefaults.defaultDescription,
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { data: config } = getSiteConfig();
  const accent = normalizeHex(config.brand.accentColor, "#FE0000");
  const accentRgb = hexToRgbTuple(accent);
  const accentInk = getContrastInk(accent);
  const bg = normalizeHex(config.brand.backgroundColor, "#000000");
  const primaryFontVar = resolvePrimaryFontVar(config.brand.fontPrimary);
  const editorialFontVar = resolveEditorialFontVar(config.brand.fontEditorial);

  return (
    <html
      lang="en"
      className={FONT_VARS_CLASS}
      style={
        {
          "--ns-accent": accent,
          "--ns-accent-rgb": accentRgb,
          "--ns-accent-ink": accentInk,
          "--ns-bg": bg,
          "--ns-font-primary": primaryFontVar,
          "--ns-font-editorial": editorialFontVar,
        } as React.CSSProperties
      }
    >
      <body className="min-h-screen bg-[var(--ns-bg)] text-white antialiased selection:bg-[rgba(var(--ns-accent-rgb),0.3)] selection:text-white">
        {children}
      </body>
    </html>
  );
}
