import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, AlertTriangle } from "lucide-react";
import { getIndustryBySlug } from "@/lib/cms";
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
  const ind = await getIndustryBySlug(slug);
  if (!ind) return { title: "Industry Not Found" };
  return buildPageMetadata(`/industries/${slug}`, {
    title: ind.seoTitle || `${ind.name} Growth Marketing`,
    description: ind.seoDescription || ind.description,
  });
}

export default async function IndustryPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ preview?: string }>;
}) {
  const { slug } = await params;
  const sp = await searchParams;
  const shell = await getPublicShellData(sp, `/industries/${slug}`);
  const industry = await getIndustryBySlug(slug);

  if (!industry) {
    notFound();
  }

  return (
    <PublicShell {...shell}>
      <section className="relative flex min-h-[65dvh] flex-col items-center justify-center overflow-hidden bg-[var(--ns-bg)] px-4 pt-28 pb-24 text-center sm:px-8">
        <PlanetaryHorizon intensity="normal" />
        <div className="relative z-10 mx-auto max-w-[840px]">
          <span className="inline-flex rounded-full border border-ns-accent/35 bg-ns-accent/10 px-4 py-1 text-xs font-semibold text-ns-accent">
            Industry Playbook · {industry.name}
          </span>
          <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-[-0.03em] text-white sm:text-6xl">
            {industry.headline}
          </h1>
          <p className="mx-auto mt-4 max-w-[58ch] text-sm text-[#B5BAC2] sm:text-base">
            {industry.description}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1180px] px-4 py-20 sm:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="ns-glass rounded-[24px] p-7">
            <h2 className="text-xl font-semibold text-white">
              Bottlenecks we solve
            </h2>
            <ul className="mt-5 space-y-3.5">
              {industry.challenges.map((c) => (
                <li
                  key={c}
                  className="flex items-start gap-3 text-sm text-[#B5BAC2]"
                >
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="ns-glass-accent rounded-[24px] p-7">
            <h2 className="text-xl font-semibold text-white">
              How NextStep scales {industry.name}
            </h2>
            <ul className="mt-5 space-y-3.5">
              {industry.solutions.map((s) => (
                <li
                  key={s}
                  className="flex items-start gap-3 text-sm text-[#D4D6DA]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-ns-accent" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14">
          <h3 className="text-lg font-semibold text-white">
            Recommended services for {industry.name}
          </h3>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {shell.services.slice(0, 3).map((svc) => (
              <Link
                key={svc.id}
                href={`/services/${svc.slug}`}
                className="ns-glass group flex items-center justify-between rounded-[18px] p-5 transition hover:border-ns-accent/45"
              >
                <span className="text-sm font-semibold text-white">
                  {svc.title}
                </span>
                <ArrowRight className="h-4 w-4 text-ns-accent" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CosmicCtaSection
        headline={`Scale your ${industry.name} brand`}
        subheadline="Get a custom audit tailored to your category metrics and funnel."
        ctaLabel="Book an audit"
        ctaHref="/contact"
      />
    </PublicShell>
  );
}
