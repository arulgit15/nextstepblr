import React from "react";
import type { Metadata } from "next";
import { getPublicShellData } from "@/lib/public-data";
import { buildPageMetadata } from "@/lib/seo";
import { PublicShell } from "@/components/layout/PublicShell";
import { ServicesCatalog } from "@/components/services/ServicesCatalog";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata("/services", { title: "Services" });
}

export default async function ServicesPage({
  searchParams,
}: {
  searchParams: Promise<{ preview?: string }>;
}) {
  const sp = await searchParams;
  const shell = await getPublicShellData(sp, "/services");
  const addressParts = shell.config.contact.address
    .split(",")
    .map((p) => p.trim())
    .filter(Boolean);
  const studioCity =
    addressParts.length >= 2
      ? addressParts.slice(-2, -1)[0]
      : shell.config.contact.address;

  return (
    <PublicShell {...shell}>
      <ServicesCatalog
        categories={shell.categories}
        services={shell.services}
        industriesCount={shell.industries.length}
        locationText={studioCity || "Bengaluru"}
      />
    </PublicShell>
  );
}
