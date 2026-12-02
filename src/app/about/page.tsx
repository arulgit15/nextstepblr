import React from "react";
import type { Metadata } from "next";
import { getAboutPage } from "@/lib/cms";
import { getPublicShellData } from "@/lib/public-data";
import { buildPageMetadata } from "@/lib/seo";
import { PublicShell } from "@/components/layout/PublicShell";
import { AboutExperience } from "@/components/about/AboutExperience";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata("/about", { title: "About" });
}

export default async function AboutPage({
  searchParams,
}: {
  searchParams: Promise<{ preview?: string }>;
}) {
  const sp = await searchParams;
  const shell = await getPublicShellData(sp, "/about");
  const about = (await getAboutPage(shell.isPreview)).data;

  return (
    <PublicShell {...shell}>
      <AboutExperience data={about} />
    </PublicShell>
  );
}
