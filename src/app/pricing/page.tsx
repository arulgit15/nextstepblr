import React from "react";
import type { Metadata } from "next";
import { getHomePage, listPricingPlans } from "@/lib/cms";
import { getPublicShellData } from "@/lib/public-data";
import { buildPageMetadata } from "@/lib/seo";
import { PublicShell } from "@/components/layout/PublicShell";
import { PricingPageExperience } from "@/components/pricing/PricingPageExperience";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata("/pricing", {
    title: "Pricing & Retainers",
    description:
      "Transparent hourly retainers, monthly growth plans, Brand + Web launch sprints, and itemized service packages by NextStep Digital Agency.",
  });
}

export default async function PricingPage({
  searchParams,
}: {
  searchParams: Promise<{ preview?: string }>;
}) {
  const sp = await searchParams;
  const shell = await getPublicShellData(sp, "/pricing");
  const [homeRes, plans] = await Promise.all([
    getHomePage(shell.isPreview),
    listPricingPlans(shell.isPreview),
  ]);

  return (
    <PublicShell {...shell}>
      <PricingPageExperience
        copy={homeRes.data.pricingSection}
        plans={plans}
      />
    </PublicShell>
  );
}
