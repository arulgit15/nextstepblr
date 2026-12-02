import React from "react";
import type { Metadata } from "next";
import { getLegalPage } from "@/lib/cms";
import { getPublicShellData } from "@/lib/public-data";
import { buildPageMetadata } from "@/lib/seo";
import { PublicShell } from "@/components/layout/PublicShell";
import { LegalView } from "@/components/layout/LegalView";

export const dynamic = "force-dynamic";
export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata("/privacy-policy", { title: "Privacy Policy" });
}

export default async function PrivacyPolicyPage({
  searchParams,
}: {
  searchParams: Promise<{ preview?: string }>;
}) {
  const sp = await searchParams;
  const shell = await getPublicShellData(sp, "/privacy-policy");
  const page = (await getLegalPage("privacy-policy", shell.isPreview))!.data;
  return (
    <PublicShell {...shell}>
      <LegalView page={page} />
    </PublicShell>
  );
}
