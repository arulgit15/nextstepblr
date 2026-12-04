import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, AlertTriangle } from "lucide-react";
import { getIndustryBySlug } from "@/lib/cms";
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
      <section className="relative overflow-hidden border-b border-black/10 bg-[var(--ns-bg)] px-4 pt-32 pb-20 sm:px-8 lg:pt-36">
        <SignalGridBackdrop variant="grid" />
        <div className="relative z-10 mx-auto max-w-[1280px]">
          <span className="inline-flex border border-ns-accent/35 bg-ns-accent/10 px-3.5 py-1 font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.16em] text-ns-accent-soft">
            Industry Playbook · {industry.name}
          </span>
          <h1 className="mt-5 max-w-[18ch] text-4xl font-semibold leading-[1.03] tracking-[-0.035em] text-[#090A0E] sm:text-6xl">
            {industry.headline}
          </h1>
          <p className="mt-4 max-w-[58ch] text-sm leading-relaxed text-[#454A57] sm:text-base">
            {industry.description}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-4 py-20 sm:px-8">
        <div className="grid grid-cols-1 divide-y divide-black/10 border border-black/12 bg-white shadow-[0_18px_40px_-24px_rgba(9,10,14,0.12)] md:grid-cols-2 md:divide-x md:divide-y-0">
          <div className="p-7 sm:p-9">
            <h2 className="text-xl font-semibold text-[#090A0E]">
              Bottlenecks we solve
            </h2>
            <ul className="mt-5 space-y-3.5">
              {industry.challenges.map((c) => (
                <li
                  key={c}
                  className="flex items-start gap-3 text-sm text-[#454A57]"
                >
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="ns-panel-accent p-7 sm:p-9">
            <h2 className="text-xl font-semibold text-[#090A0E]">
              How NextStep scales {industry.name}
            </h2>
            <ul className="mt-5 space-y-3.5">
              {industry.solutions.map((s) => (
                <li
                  key={s}
                  className="flex items-start gap-3 text-sm text-[#2E323B]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-ns-accent-soft" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14">
          <h3 className="text-lg font-semibold text-[#090A0E]">
            Recommended services for {industry.name}
          </h3>
          <div className="mt-5 grid grid-cols-1 divide-y divide-black/10 border border-black/12 bg-white sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {shell.services.slice(0, 3).map((svc) => (
              <Link
                key={svc.id}
                href={`/services/${svc.slug}`}
                className="group flex items-center justify-between p-5 transition hover:bg-[#F6F7F9]"
              >
                <span className="text-sm font-semibold text-[#090A0E]">
                  {svc.title}
                </span>
                <ArrowRight className="h-4 w-4 text-ns-accent-soft" />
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
