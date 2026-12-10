"use client";

import React from "react";
import { ArrowRight, Flame } from "lucide-react";
import type { HomepageData } from "@/types/cms";
import { DEFAULT_HOMEPAGE } from "@/lib/default-seed";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { HeroIllustrationStage } from "@/components/motion/HeroIllustrationStage";
import { SectionAtmosphere } from "@/components/cosmic/SectionAtmosphere";
import { ApertureRadarGauge } from "@/components/cosmic/CatalogueDecorators";
import { useLeadModal } from "@/components/layout/PublicShell";

export function BrandStuckSection({
  data,
}: {
  data?: HomepageData["stuckSection"];
}) {
  const { openLeadModal } = useLeadModal();
  const content = data || DEFAULT_HOMEPAGE.stuckSection!;

  return (
    <section className="relative overflow-hidden border-b border-[var(--ns-border)] bg-[var(--ns-bg)] py-20 sm:py-28">
      <SectionAtmosphere texture="hatch" glow="top-right" horizonTop intensity="medium" />

      <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left: High-Contrast Editorial Reality Check (Echoing PDF Page 03) */}
          <Reveal className="relative lg:col-span-7">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-10 -left-8 opacity-40 text-[var(--ns-text-primary)]"
            >
              <ApertureRadarGauge className="h-32 w-32" />
            </div>

            <span className="relative inline-flex items-center gap-2.5 border border-ns-accent/45 bg-[#090A0E] px-4 py-1.5 font-mono-tabular text-xs font-bold uppercase tracking-[0.18em] text-white shadow-[0_6px_18px_-8px_rgba(var(--ns-accent-rgb),0.45)] sm:text-[13px]">
              <Flame className="h-3.5 w-3.5 text-[#FF7A82]" />
              <span>{content.eyebrow}</span>
            </span>

            <h2 className="relative mt-4 text-4xl font-semibold leading-[1.03] tracking-[-0.035em] text-[var(--ns-text-primary)] sm:text-5xl lg:text-6xl">
              {content.headline}{" "}
              <span className="font-editorial font-normal italic text-ns-accent-soft">
                {content.headlineAccent}
              </span>
            </h2>

            <p className="mt-6 border-l-2 border-ns-accent/70 pl-4 text-sm leading-relaxed text-[var(--ns-text-muted)] sm:text-base">
              {content.problemBody}
            </p>

            <p className="mt-5 text-base font-medium leading-relaxed text-[var(--ns-text-primary)] sm:text-lg">
              {content.solutionBody}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#what-we-do"
                className="inline-flex h-11 items-center gap-2 border border-ns-accent bg-ns-accent px-6 text-xs font-semibold uppercase tracking-[0.08em] text-ns-accent-ink transition hover:border-white hover:bg-white hover:text-[#090A0E]"
              >
                <span>See what we do</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
              <button
                type="button"
                onClick={() => openLeadModal("brand_stuck_section")}
                className="inline-flex h-11 items-center gap-2 border border-[var(--ns-border-strong)] bg-[var(--ns-surface)] px-5 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--ns-text-primary)] transition hover:border-ns-accent hover:text-ns-accent-soft"
              >
                <span>Cut the fluff · Talk now</span>
              </button>
            </div>
          </Reveal>

          {/* Right: PDF Page 03 Armchair Creative Character */}
          <Reveal delay={0.08} className="lg:col-span-5">
            <HeroIllustrationStage
              src="/images/catalogue/lounger-creative.webp"
              alt="NextStep creative director in sunglasses reading brand lookbook in black armchair"
              width={862}
              height={884}
              maxWidthClass="max-w-[320px] sm:max-w-[380px]"
              topBadge={{
                icon: "trending",
                eyebrow: "Impossible to Ignore",
                label: "Build · Launch · Scale",
              }}
              bottomBadge={{ label: "Move Revenue" }}
              priority={false}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
