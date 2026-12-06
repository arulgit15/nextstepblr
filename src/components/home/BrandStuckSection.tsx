"use client";

import React from "react";
import { ArrowRight, Flame } from "lucide-react";
import type { HomepageData } from "@/types/cms";
import { DEFAULT_HOMEPAGE } from "@/lib/default-seed";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { HeroIllustrationStage } from "@/components/motion/HeroIllustrationStage";
import { SectionAtmosphere } from "@/components/cosmic/SectionAtmosphere";
import { useLeadModal } from "@/components/layout/PublicShell";

export function BrandStuckSection({
  data,
}: {
  data?: HomepageData["stuckSection"];
}) {
  const { openLeadModal } = useLeadModal();
  const content = data || DEFAULT_HOMEPAGE.stuckSection!;

  return (
    <section className="relative overflow-hidden border-b border-black/[0.08] bg-[var(--ns-bg)] py-20 sm:py-28">
      <SectionAtmosphere texture="grid" glow="none" horizonTop intensity="subtle" />

      <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left: High-Contrast Editorial Reality Check */}
          <Reveal className="lg:col-span-7">
            <span className="inline-flex items-center gap-2.5 border border-ns-accent/35 bg-[#090A0E] px-4 py-1.5 font-mono-tabular text-xs font-bold uppercase tracking-[0.18em] text-white shadow-[0_6px_18px_-8px_rgba(224,0,0,0.4)] sm:text-[13px]">
              <Flame className="h-3.5 w-3.5 text-[#FF6B6B]" />
              <span>{content.eyebrow}</span>
            </span>

            <h2 className="mt-4 text-4xl font-semibold leading-[1.03] tracking-[-0.035em] text-[#090A0E] sm:text-5xl lg:text-6xl">
              {content.headline}{" "}
              <span className="font-editorial font-normal italic text-ns-accent">
                {content.headlineAccent}
              </span>
            </h2>

            <p className="mt-6 border-l-2 border-black/20 pl-4 text-sm leading-relaxed text-[#525866] sm:text-base">
              {content.problemBody}
            </p>

            <p className="mt-5 text-base font-medium leading-relaxed text-[#090A0E] sm:text-lg">
              {content.solutionBody}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#what-we-do"
                className="inline-flex h-11 items-center gap-2 border border-ns-accent bg-ns-accent px-6 text-xs font-semibold uppercase tracking-[0.08em] text-ns-accent-ink transition hover:border-[#090A0E] hover:bg-[#090A0E] hover:text-white"
              >
                <span>See what we do</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
              <button
                type="button"
                onClick={() => openLeadModal("brand_stuck_section")}
                className="inline-flex h-11 items-center gap-2 border border-black/15 bg-white px-5 text-xs font-semibold uppercase tracking-[0.08em] text-[#090A0E] transition hover:border-ns-accent hover:text-ns-accent-soft"
              >
                <span>Cut the fluff · Talk now</span>
              </button>
            </div>
          </Reveal>

          {/* Right: Animated Transparent Breakthrough Stage */}
          <Reveal delay={0.08} className="lg:col-span-5">
            <HeroIllustrationStage
              src="/images/stuck-breakthrough-character.webp"
              alt="Editorial illustration of a creative strategist striding upward on a crimson arrow above floating paperwork and red tape"
              width={438}
              height={521}
              maxWidthClass="max-w-[270px] sm:max-w-[310px]"
              topBadge={{
                icon: "trending",
                eyebrow: "Convert or Cut",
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
