import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getServiceBySlug } from "@/lib/cms";
import { getPublicShellData } from "@/lib/public-data";
import { buildPageMetadata } from "@/lib/seo";
import { PublicShell } from "@/components/layout/PublicShell";
import { ServiceDetailExperience } from "@/components/services/ServiceDetailExperience";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug, false);
  if (!service) return { title: "Service Not Found" };
  return buildPageMetadata(`/services/${slug}`, {
    title: service.seoTitle || service.title,
    description: service.seoDescription || service.shortDescription,
    ogImage: service.imageUrl,
  });
}

export default async function ServiceDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ preview?: string }>;
}) {
  const { slug } = await params;
  const sp = await searchParams;
  const shell = await getPublicShellData(sp, `/services/${slug}`);
  const service = await getServiceBySlug(slug, shell.isPreview);

  if (!service) {
    notFound();
  }

  return (
    <PublicShell {...shell}>
      <ServiceDetailExperience
        service={service}
        industries={shell.industries}
      />
    </PublicShell>
  );
}
