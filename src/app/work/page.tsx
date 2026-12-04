import React from "react";
import type { Metadata } from "next";
import { listPortfolioCategories, listPortfolioProjects } from "@/lib/cms";
import { getPublicShellData } from "@/lib/public-data";
import { buildBaseStructuredData, buildPageMetadata, getSiteBaseUrl } from "@/lib/seo";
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

  const baseUrl = getSiteBaseUrl();
  const collectionNode = {
    "@type": "CollectionPage",
    name: "Client Work | NextStep Digital Agency",
    url: `${baseUrl}/work`,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: projects.map((p, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: p.title,
        url: p.liveUrl || `${baseUrl}/work`,
      })),
    },
  };

  return (
    <PublicShell
      {...shell}
      structuredData={buildBaseStructuredData("/work", shell.config, [collectionNode])}
    >
      <WorkShowcase categories={categories} projects={projects} />
    </PublicShell>
  );
}
