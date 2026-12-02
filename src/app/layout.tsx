import type { Metadata } from "next";
import type React from "react";
import { Albert_Sans, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { getSiteConfig } from "@/lib/cms";
import { hexToRgbTuple, normalizeHex } from "@/lib/color-utils";

const albertSans = Albert_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-albert-sans",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const { data: config } = getSiteConfig();
  return {
    metadataBase: new URL(
      process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
    ),
    title: {
      default: `${config.brand.agencyName} — ${config.brand.tagline}`,
      template: `%s${config.seoDefaults.siteTitleSuffix}`,
    },
    description: config.seoDefaults.defaultDescription,
    openGraph: {
      title: `${config.brand.agencyName} — ${config.brand.tagline}`,
      description: config.seoDefaults.defaultDescription,
      images: [config.seoDefaults.defaultOgImage],
      type: "website",
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { data: config } = getSiteConfig();
  const accent = normalizeHex(config.brand.accentColor, "#2EE59D");
  const accentRgb = hexToRgbTuple(accent);
  const bg = normalizeHex(config.brand.backgroundColor, "#000000");

  return (
    <html
      lang="en"
      className={`${albertSans.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
      style={
        {
          "--ns-accent": accent,
          "--ns-accent-rgb": accentRgb,
          "--ns-bg": bg,
        } as React.CSSProperties
      }
    >
      <body className="min-h-screen bg-[var(--ns-bg)] text-white antialiased selection:bg-[rgba(var(--ns-accent-rgb),0.3)] selection:text-white">
        {children}
      </body>
    </html>
  );
}
