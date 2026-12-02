import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, MapPin } from "lucide-react";
import { getLocationBySlug } from "@/lib/cms";
import { getPublicShellData } from "@/lib/public-data";
import { buildPageMetadata } from "@/lib/seo";
import { PublicShell } from "@/components/layout/PublicShell";
import { PlanetaryHorizon } from "@/components/cosmic/PlanetaryHorizon";
import { CosmicCtaSection } from "@/components/home/CosmicCtaSection";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const loc = await getLocationBySlug(slug);
  if (!loc) return { title: "Location Not Found" };
  return buildPageMetadata(`/locations/${slug}`, {
    title: loc.seoTitle || `Digital Agency in ${loc.city}`,
    description: loc.seoDescription || loc.description,
  });
}

export default async function LocationPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ preview?: string }>;
}) {
  const { slug } = await params;
  const sp = await searchParams;
  const shell = await getPublicShellData(sp, `/locations/${slug}`);
  const location = await getLocationBySlug(slug);

  if (!location) {
    notFound();
  }

  return (
    <PublicShell {...shell}>
      <section className="relative flex min-h-[65dvh] flex-col items-center justify-center overflow-hidden bg-[var(--ns-bg)] px-4 pt-28 pb-24 text-center sm:px-8">
        <PlanetaryHorizon intensity="normal" />
        <div className="relative z-10 mx-auto max-w-[840px]">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-ns-accent/35 bg-ns-accent/10 px-4 py-1 text-xs font-semibold text-ns-accent">
            <MapPin className="h-3.5 w-3.5" />
            <span>
              {location.city} · {location.regionGroup}
            </span>
          </span>
          <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-[-0.03em] text-white sm:text-6xl">
            {location.headline}
          </h1>
          <p className="mx-auto mt-4 max-w-[58ch] text-sm text-[#B5BAC2] sm:text-base">
            {location.description}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1180px] px-4 py-20 sm:px-8">
        <div className="ns-glass-accent rounded-[24px] p-8">
          <h2 className="text-2xl font-semibold text-white">
            Local execution capabilities in {location.city}
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {location.highlights.map((h) => (
              <div
                key={h}
                className="flex items-center gap-3 rounded-[16px] border border-white/10 bg-black/60 p-4 text-sm text-[#D4D6DA]"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-ns-accent" />
                <span>{h}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shell.services.slice(0, 6).map((svc) => (
            <Link
              key={svc.id}
              href={`/services/${svc.slug}`}
              className="ns-glass group flex items-center justify-between rounded-[18px] p-5 transition hover:border-ns-accent/45"
            >
              <div>
                <div className="text-sm font-semibold text-white">
                  {svc.title}
                </div>
                <div className="mt-1 text-xs text-[#8B919A]">
                  Available for {location.city} brands
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-ns-accent" />
            </Link>
          ))}
        </div>
      </section>

      <CosmicCtaSection
        headline={`Partner with NextStep in ${location.city}`}
        subheadline="Book a strategy call and receive a tailored roadmap within one business day."
        ctaLabel="Let's talk"
        ctaHref="/contact"
      />
    </PublicShell>
  );
}
