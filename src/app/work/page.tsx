import React from "react";
import type { Metadata } from "next";
import { listPortfolioCategories, listPortfolioProjects } from "@/lib/cms";
import { getPublicShellData } from "@/lib/public-data";
import { buildPageMetadata } from "@/lib/seo";
import { PublicShell } from "@/components/layout/PublicShell";
import { WorkShowcase } from "@/components/work/WorkShowcase";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata("/work", { title: "Work" });
}

export default async function WorkPage({
  searchParams,
}: {
  searchParams: Promise<{ preview?: string }>;
}) {
  const sp = await searchParams;
  const shell = await getPublicShellData(sp, "/work");
  const [categories, projects] = await Promise.all([
    listPortfolioCategories(),
    listPortfolioProjects(shell.isPreview),
  ]);

  return (
    <PublicShell {...shell}>
      <WorkShowcase categories={categories} projects={projects} />
    </PublicShell>
  );
}
