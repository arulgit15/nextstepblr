import React from "react";
import type { Metadata } from "next";
import { getHomePage, listPricingPlans } from "@/lib/cms";
import { getPublicShellData } from "@/lib/public-data";
import { buildPageMetadata } from "@/lib/seo";
import { PublicShell } from "@/components/layout/PublicShell";
import { PricingPageExperience } from "@/components/pricing/PricingPageExperience";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata("/pricing", {
    title: "Pricing & Packages",
    description:
      "Transparent growth packages (₹18k–₹55k), website build levels (₹13,999–₹59,999), creative rate card, and videography production tiers by NextStep Digital Agency.",
  });
}

export default async function PricingPage() {
  const [shell, homeRes, plans] = await Promise.all([
    getPublicShellData(undefined, "/pricing"),
    getHomePage(false),
    listPricingPlans(false),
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
