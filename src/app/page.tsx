import React from "react";
import type { Metadata } from "next";
import { getHomePage, listPricingPlans } from "@/lib/cms";
import { getPublicShellData } from "@/lib/public-data";
import { buildPageMetadata } from "@/lib/seo";
import { PublicShell } from "@/components/layout/PublicShell";
import { HeroSection } from "@/components/home/HeroSection";
import { ServicesMosaic } from "@/components/home/ServicesMosaic";
import { LaunchTimeline } from "@/components/home/LaunchTimeline";
import { ArchitectureFlow } from "@/components/home/ArchitectureFlow";
import { PricingSection } from "@/components/home/PricingSection";
import { CoreSection } from "@/components/home/CoreSection";
import { AiSearchSection } from "@/components/home/AiSearchSection";
import { CosmicCtaSection } from "@/components/home/CosmicCtaSection";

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
      <ServicesMosaic data={home.servicesMosaic} />
      <LaunchTimeline data={home.launchTimeline} />
      <ArchitectureFlow data={home.architectureFlow} />
      <PricingSection copy={home.pricingSection} plans={plans} />
      <CoreSection data={home.coreSection} />
      <AiSearchSection
        data={home.aiSimulator}
        agencyName={shell.config.brand.agencyName}
      />
      <CosmicCtaSection
        headline={home.bottomCta.headline}
        subheadline={home.bottomCta.subheadline}
        ctaLabel={home.bottomCta.ctaLabel}
        ctaHref={home.bottomCta.ctaHref}
      />
    </PublicShell>
  );
}
