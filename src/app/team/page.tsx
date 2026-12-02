import React from "react";
import type { Metadata } from "next";
import { getTeamPage, listTeamMembers } from "@/lib/cms";
import { getPublicShellData } from "@/lib/public-data";
import { buildPageMetadata } from "@/lib/seo";
import { PublicShell } from "@/components/layout/PublicShell";
import { TeamExperience } from "@/components/team/TeamExperience";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata("/team", { title: "Team" });
}

export default async function TeamPage({
  searchParams,
}: {
  searchParams: Promise<{ preview?: string }>;
}) {
  const sp = await searchParams;
  const shell = await getPublicShellData(sp, "/team");
  const [pageRes, members] = await Promise.all([
    getTeamPage(shell.isPreview),
    listTeamMembers(shell.isPreview),
  ]);
  const page = pageRes.data;

  return (
    <PublicShell {...shell}>
      <TeamExperience page={page} members={members} />
    </PublicShell>
  );
}
