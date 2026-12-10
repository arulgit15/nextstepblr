"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Clapperboard,
  LayoutTemplate,
  Palette,
  Target,
} from "lucide-react";
import type { HomepageData } from "@/types/cms";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { TiltSpotlightCard } from "@/components/motion/TiltSpotlightCard";
import { OrbitalIconCluster } from "@/components/motion/OrbitalIconCluster";
import { SectionAtmosphere } from "@/components/cosmic/SectionAtmosphere";

const STAGE_ICONS = [
  Target,
  Clapperboard,
  Palette,
  LayoutTemplate,
];

export function LaunchTimeline({
  data,
}: {
  data: HomepageData["launchTimeline"];
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const stages = data.milestones.slice(0, 6);
  const activeStage = stages[activeIdx] || stages[0];
  const ActiveIcon = STAGE_ICONS[activeIdx % STAGE_ICONS.length];

  return (
    <section
      id="what-we-do"
      className="relative scroll-mt-20 overflow-hidden border-b border-[var(--ns-border)] bg-[var(--ns-bg-alt)] py-20 sm:py-28"
    >
      <SectionAtmosphere texture="grid" glow="bottom-left" horizonTop intensity="subtle" />

      <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-8">
        <Reveal className="flex flex-col justify-between gap-6 border-b border-[var(--ns-border)] pb-10 lg:flex-row lg:items-end">
          <div className="max-w-[700px]">
            <span className="inline-flex items-center gap-2.5 border border-ns-accent/45 bg-[#090A0E] px-4 py-1.5 font-mono-tabular text-xs font-bold uppercase tracking-[0.18em] text-white shadow-[0_6px_18px_-8px_rgba(var(--ns-accent-rgb),0.45)] sm:text-[13px]">
              <span className="h-2 w-2 bg-ns-accent" />
              <span>{data.badge}</span>
            </span>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-[var(--ns-text-primary)] sm:text-5xl">
              {data.headline}
            </h2>
            <p className="mt-3.5 max-w-[58ch] text-sm leading-relaxed text-[var(--ns-text-secondary)] sm:text-base">
              {data.description}
            </p>
          </div>

          <Link
            href={data.ctaHref || "/services"}
            className="inline-flex h-11 w-fit shrink-0 items-center gap-2 border border-ns-accent bg-ns-accent px-6 text-xs font-semibold uppercase tracking-[0.08em] text-ns-accent-ink transition hover:border-white hover:bg-white hover:text-[#090A0E]"
          >
            <span>{data.ctaLabel || "Find Your Next Step Packages"}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </Reveal>

        {/* Interactive 2-Column Connected System Stage */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:col-span-7">
            {stages.map((stage, idx) => {
              const Icon = STAGE_ICONS[idx % STAGE_ICONS.length];
              const isSelected = activeIdx === idx;
              return (
                <TiltSpotlightCard
                  key={stage.id}
                  accentGlow={isSelected || stage.highlight}
                  className={`flex flex-col justify-between rounded-xl border p-6 transition-colors ${
                    isSelected
                      ? "ns-panel-accent"
                      : "border-[var(--ns-border)] bg-[var(--ns-surface)] hover:border-ns-accent/45"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    onMouseEnter={() => setActiveIdx(idx)}
                    className="flex h-full w-full flex-col justify-between text-left"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span
                          className={`flex h-10 w-10 items-center justify-center border transition ${
                            isSelected
                              ? "border-ns-accent bg-ns-accent text-ns-accent-ink"
                              : "border-[var(--ns-border)] bg-[var(--ns-surface-elevated)] text-ns-accent-soft"
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="font-mono-tabular text-[11px] font-semibold text-[var(--ns-text-muted)]">
                          0{idx + 1}
                        </span>
                      </div>

                      <h3 className="mt-4 text-lg font-semibold leading-snug text-[var(--ns-text-primary)]">
                        {stage.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[var(--ns-text-secondary)]">
                        {stage.caption}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center gap-2 font-mono-tabular text-[11px] font-semibold text-ns-accent-soft">
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isSelected ? "bg-ns-accent" : "bg-[var(--ns-border-strong)]"
                        }`}
                      />
                      <span>{stage.highlight ? "Conversion engine" : "Growth pillar"}</span>
                    </div>
                  </button>
                </TiltSpotlightCard>
              );
            })}
          </div>

          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            {activeStage && (
              <TiltSpotlightCard accentGlow className="ns-panel-accent rounded-xl p-6">
                <div className="flex items-center justify-between border-b border-[var(--ns-border)] pb-3.5">
                  <span className="font-mono-tabular text-[10px] font-semibold uppercase tracking-[0.18em] text-ns-accent-soft">
                    Active Pillar · 0{activeIdx + 1}
                  </span>
                  <ActiveIcon className="h-4 w-4 text-ns-accent-soft" />
                </div>
                <h3 className="mt-4 text-xl font-semibold text-[var(--ns-text-primary)] sm:text-2xl">
                  {activeStage.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ns-text-secondary)]">
                  {activeStage.caption}
                </p>
              </TiltSpotlightCard>
            )}

            <OrbitalIconCluster
              compact
              centerTop="UNIFIED STACK"
              centerTitle="All Channels Under One Desk"
            />
          </div>
        </div>

        {/* PDF Page 04 Showcase: 5 Departments Under One Roof */}
        <Reveal className="ns-burgundy-stage mt-12 rounded-[24px] p-6 sm:p-10">
          <div className="flex flex-col justify-between gap-4 border-b border-white/15 pb-6 lg:flex-row lg:items-end">
            <div>
              <span className="font-mono-tabular text-[11px] font-bold uppercase tracking-[0.26em] text-[#FFD1D1]">
                03 · Our Departments
              </span>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-4xl">
                5 Departments. Crafting Your Business.
              </h3>
            </div>
            <p className="font-display-pdf text-lg uppercase tracking-[0.08em] text-[#FF858D] sm:text-xl">
              Why five teams when one can do it all?
            </p>
          </div>

          <div className="mt-7 overflow-hidden rounded-2xl border border-white/15 bg-black/50 p-3 sm:p-5">
            <img
              src="/images/catalogue/departments-5-cards.webp"
              alt="Five NextStep departments: Business Strategy, Content Creation, Digital Marketing, Creative Design, and Video Production"
              width={1254}
              height={563}
              decoding="async"
              className="mx-auto h-auto w-full max-w-[1060px] object-contain"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
