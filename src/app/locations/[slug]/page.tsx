import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, MapPin } from "lucide-react";
import { getLocationBySlug } from "@/lib/cms";
import { getPublicShellData } from "@/lib/public-data";
import { buildPageMetadata } from "@/lib/seo";
import { PublicShell } from "@/components/layout/PublicShell";
import { SignalGridBackdrop } from "@/components/cosmic/SignalGridBackdrop";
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
      <section className="relative overflow-hidden border-b border-white/10 bg-[var(--ns-bg)] px-4 pt-32 pb-20 sm:px-8 lg:pt-36">
        <SignalGridBackdrop variant="diagonal" />
        <div className="relative z-10 mx-auto max-w-[1280px]">
          <span className="inline-flex items-center gap-1.5 border border-ns-accent/40 bg-ns-accent/15 px-3.5 py-1 font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.16em] text-ns-accent-soft">
            <MapPin className="h-3.5 w-3.5" />
            <span>
              {location.city} · {location.regionGroup}
            </span>
          </span>
          <h1 className="mt-5 max-w-[18ch] text-4xl font-semibold leading-[1.03] tracking-[-0.035em] text-white sm:text-6xl">
            {location.headline}
          </h1>
          <p className="mt-4 max-w-[58ch] text-sm leading-relaxed text-[#B5BAC2] sm:text-base">
            {location.description}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-4 py-20 sm:px-8">
        <div className="ns-panel-accent p-7 sm:p-9">
          <h2 className="text-2xl font-semibold text-white">
            Local execution capabilities in {location.city}
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {location.highlights.map((h) => (
              <div
                key={h}
                className="flex items-center gap-3 border border-white/10 bg-black/70 p-4 text-sm text-[#D4D6DA]"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-ns-accent-soft" />
                <span>{h}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 divide-y divide-white/10 border border-white/12 bg-[#08090C] sm:grid-cols-2 lg:grid-cols-3 lg:divide-x lg:divide-y">
          {shell.services.slice(0, 6).map((svc) => (
            <Link
              key={svc.id}
              href={`/services/${svc.slug}`}
              className="group flex items-center justify-between p-5 transition hover:bg-white/[0.04]"
            >
              <div>
                <div className="text-sm font-semibold text-white">
                  {svc.title}
                </div>
                <div className="mt-1 text-xs text-[#9CA3AF]">
                  Available for {location.city} brands
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-ns-accent-soft" />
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
