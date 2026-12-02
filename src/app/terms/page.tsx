import React from "react";
import type { Metadata } from "next";
import { getLegalPage } from "@/lib/cms";
import { getPublicShellData } from "@/lib/public-data";
import { buildPageMetadata } from "@/lib/seo";
import { PublicShell } from "@/components/layout/PublicShell";
import { LegalView } from "@/components/layout/LegalView";

export const dynamic = "force-dynamic";
export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata("/terms", { title: "Terms & Conditions" });
}

export default async function TermsPage({
  searchParams,
}: {
  searchParams: Promise<{ preview?: string }>;
}) {
  const sp = await searchParams;
  const shell = await getPublicShellData(sp, "/terms");
  const page = (await getLegalPage("terms", shell.isPreview))!.data;
  return (
    <PublicShell {...shell}>
      <LegalView page={page} />
    </PublicShell>
  );
}
