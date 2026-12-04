import React from "react";
import type { Metadata } from "next";
import dynamicImport from "next/dynamic";
import { getHomePage, listPricingPlans } from "@/lib/cms";
import { getPublicShellData } from "@/lib/public-data";
import { buildPageMetadata } from "@/lib/seo";
import { PublicShell } from "@/components/layout/PublicShell";
import { NeuralConduitCanvas } from "@/components/cosmic/NeuralConduitCanvas";
import { HeroSection } from "@/components/home/HeroSection";

const ServicesMosaic = dynamicImport(() =>
  import("@/components/home/ServicesMosaic").then((m) => m.ServicesMosaic)
);
const LaunchTimeline = dynamicImport(() =>
  import("@/components/home/LaunchTimeline").then((m) => m.LaunchTimeline)
);
const ArchitectureFlow = dynamicImport(() =>
  import("@/components/home/ArchitectureFlow").then((m) => m.ArchitectureFlow)
);
const PricingSection = dynamicImport(() =>
  import("@/components/home/PricingSection").then((m) => m.PricingSection)
);
const CoreSection = dynamicImport(() =>
  import("@/components/home/CoreSection").then((m) => m.CoreSection)
);
const AiSearchSection = dynamicImport(() =>
  import("@/components/home/AiSearchSection").then((m) => m.AiSearchSection)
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
      <div className="relative overflow-x-clip bg-[var(--ns-bg)]">
        <NeuralConduitCanvas />
        <div className="relative z-10">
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
        </div>
      </div>
    </PublicShell>
  );
}
