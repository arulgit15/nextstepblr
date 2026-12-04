import React from "react";
import type { Metadata } from "next";
import dynamicImport from "next/dynamic";
import { getHomePage, listPricingPlans } from "@/lib/cms";
import { getPublicShellData } from "@/lib/public-data";
import { buildPageMetadata } from "@/lib/seo";
import { PublicShell } from "@/components/layout/PublicShell";
import { HeroSection } from "@/components/home/HeroSection";
import { TrustedBrandsStrip } from "@/components/home/TrustedBrandsStrip";
import { SpotlightTickerStrip } from "@/components/home/SpotlightTickerStrip";

const BrandStuckSection = dynamicImport(() =>
  import("@/components/home/BrandStuckSection").then((m) => m.BrandStuckSection)
);
const LaunchTimeline = dynamicImport(() =>
  import("@/components/home/LaunchTimeline").then((m) => m.LaunchTimeline)
);
const CoreSection = dynamicImport(() =>
  import("@/components/home/CoreSection").then((m) => m.CoreSection)
);
const ServicesMosaic = dynamicImport(() =>
  import("@/components/home/ServicesMosaic").then((m) => m.ServicesMosaic)
);
const PricingSection = dynamicImport(() =>
  import("@/components/home/PricingSection").then((m) => m.PricingSection)
);
const CosmicCtaSection = dynamicImport(() =>
  import("@/components/home/CosmicCtaSection").then((m) => m.CosmicCtaSection)
);

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata("/", {
    title: "NextStep — Unified Digital Growth & Brand Engineering Agency",
  });
}

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ preview?: string }>;
}) {
  const sp = await searchParams;
  const shell = await getPublicShellData(sp, "/");
  const [homeRes, plans] = await Promise.all([
    getHomePage(shell.isPreview),
    listPricingPlans(shell.isPreview),
  ]);
  const home = homeRes.data;

  return (
    <PublicShell {...shell}>
      <HeroSection data={home.hero} />
      <TrustedBrandsStrip
        label={home.trustedBrandsLabel}
        brands={home.trustedBrands}
      />
      <SpotlightTickerStrip items={home.tickerItems} />
      <BrandStuckSection data={home.stuckSection} />
      <LaunchTimeline data={home.launchTimeline} />
      <CoreSection data={home.coreSection} />
      <ServicesMosaic data={home.servicesMosaic} />
      <PricingSection copy={home.pricingSection} plans={plans} />
      <CosmicCtaSection
        headline={home.bottomCta.headline}
        subheadline={home.bottomCta.subheadline}
        ctaLabel={home.bottomCta.ctaLabel}
        ctaHref={home.bottomCta.ctaHref}
      />
    </PublicShell>
  );
}
