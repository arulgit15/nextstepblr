"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { HomepageData, PricingPlan } from "@/types/cms";
import { PricingSection } from "@/components/home/PricingSection";
import { CosmicCtaSection } from "@/components/home/CosmicCtaSection";
import { SignalGridBackdrop } from "@/components/cosmic/SignalGridBackdrop";
import { CrimsonWaveDivider } from "@/components/cosmic/CatalogueDecorators";

export function PricingPageExperience({
  copy,
  plans,
}: {
  copy: HomepageData["pricingSection"];
  plans: PricingPlan[];
}) {
  return (
    <div className="bg-[var(--ns-bg)]">
      {/* PDF Page 18 Inspired Obsidian-Crimson Prices Hero */}
      <section className="relative overflow-hidden border-b border-[var(--ns-border)] bg-[var(--ns-bg)] px-4 pt-24 pb-10 sm:px-8 lg:pt-28 lg:pb-14">
        <SignalGridBackdrop variant="grid" perspectiveFloor cornerHatch />
        <CrimsonWaveDivider placement="bottom" className="opacity-35" />

        <div className="relative z-10 mx-auto max-w-[1360px]">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2.5 border border-ns-accent/45 bg-[#090A0E] px-4 py-1.5 font-mono-tabular text-xs font-bold uppercase tracking-[0.26em] text-white shadow-[0_8px_24px_-10px_rgba(var(--ns-accent-rgb),0.55)]">
                <span className="h-2 w-2 bg-ns-accent" />
                <span>08 · Prices &amp; Retainers</span>
              </span>

              <h1 className="mt-5 text-4xl font-semibold leading-[1.03] tracking-[-0.035em] text-[var(--ns-text-primary)] sm:text-6xl">
                Transparent studio{" "}
                <span className="font-editorial font-normal italic text-ns-accent-soft">
                  retainers &amp; sprints.
                </span>
              </h1>

              <p className="mt-4 max-w-[58ch] text-sm leading-relaxed text-[var(--ns-text-secondary)] sm:text-base">
                Choose flexible hourly engineering &amp; creative support, dedicated monthly growth retainers, or fixed-scope bundles managed under one Bengaluru roof.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#retainer-plans"
                  className="inline-flex h-11 items-center gap-2 rounded-lg border border-ns-accent bg-ns-accent px-6 text-xs font-semibold uppercase tracking-[0.08em] text-ns-accent-ink transition hover:border-white hover:bg-white hover:text-[#090A0E]"
                >
                  <span>Compare Retainer Plans</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
                <Link
                  href="/services"
                  className="inline-flex h-11 items-center gap-2 rounded-lg border border-[var(--ns-border-strong)] bg-[var(--ns-surface)] px-5 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--ns-text-primary)] transition hover:border-ns-accent"
                >
                  <span>Explore Services</span>
                </Link>
              </div>
            </div>

            {/* Oversized PDF "PRICES" Typography Layered Behind Device-Head Mascot Squad */}
            <div className="relative lg:col-span-5">
              <div className="relative mx-auto flex max-w-[440px] flex-col items-center justify-end pt-4">
                <div
                  aria-hidden="true"
                  className="font-display-pdf pointer-events-none select-none text-center text-[5.4rem] leading-none tracking-[0.18em] text-[var(--ns-text-primary)]/18 sm:text-[7rem]"
                >
                  PRICES
                </div>
                <img
                  src="/images/catalogue/mascots-device-heads.webp"
                  alt="NextStep four-discipline creative, tech, cinema camera, and analytics squad"
                  width={934}
                  height={1078}
                  decoding="async"
                  fetchPriority="high"
                  className="relative z-10 -mt-12 h-auto w-[78%] max-w-[330px] object-contain drop-shadow-[0_24px_38px_rgba(189,22,34,0.32)] sm:-mt-16"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Interactive Existing Studio Retainers & Bundles (Managed via Admin CMS) */}
      <div id="retainer-plans" className="scroll-mt-20">
        <PricingSection copy={copy} plans={plans} />
      </div>

      <CosmicCtaSection
        headline="Need a custom combination of website, creatives & ads?"
        subheadline="Tell us what you're launching — our Bengaluru studio will prepare a clear, transparent quote within one business day."
        ctaLabel="Request custom quote"
        ctaHref="/contact"
      />
    </div>
  );
}
