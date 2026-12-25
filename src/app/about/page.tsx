import React from "react";
import type { Metadata } from "next";
import { getAboutPage } from "@/lib/cms";
import { getPublicShellData } from "@/lib/public-data";
import { buildPageMetadata } from "@/lib/seo";
import { PublicShell } from "@/components/layout/PublicShell";
import { AboutExperience } from "@/components/about/AboutExperience";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata("/about", { title: "About" });
}

export default async function AboutPage() {
  const [shell, aboutRes] = await Promise.all([
    getPublicShellData(undefined, "/about"),
    getAboutPage(false),
  ]);
  const about = aboutRes.data;

  return (
    <PublicShell {...shell}>
      <AboutExperience data={about} />
    </PublicShell>
  );
}
