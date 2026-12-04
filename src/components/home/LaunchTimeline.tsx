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
      className="relative scroll-mt-20 overflow-hidden border-b border-black/[0.08] bg-[#F6F7F9] py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="ns-grid-hairline pointer-events-none absolute inset-0 opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_50%,rgba(246,247,249,0.55),rgba(246,247,249,0.94)_76%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-8">
        <Reveal className="flex flex-col justify-between gap-6 border-b border-black/10 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-[700px]">
            <span className="inline-flex items-center gap-2.5 border border-ns-accent/35 bg-[#090A0E] px-4 py-1.5 font-mono-tabular text-xs font-bold uppercase tracking-[0.18em] text-white shadow-[0_6px_18px_-8px_rgba(224,0,0,0.4)] sm:text-[13px]">
              <span className="h-2 w-2 bg-ns-accent" />
              <span>{data.badge}</span>
            </span>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-[#090A0E] sm:text-5xl">
              {data.headline}
            </h2>
            <p className="mt-3.5 max-w-[58ch] text-sm leading-relaxed text-[#454A57] sm:text-base">
              {data.description}
            </p>
          </div>

          <Link
            href={data.ctaHref || "/services"}
            className="inline-flex h-11 w-fit shrink-0 items-center gap-2 border border-ns-accent bg-ns-accent px-6 text-xs font-semibold uppercase tracking-[0.08em] text-ns-accent-ink transition hover:border-[#090A0E] hover:bg-[#090A0E] hover:text-white"
          >
            <span>{data.ctaLabel || "Find Your Next Step Packages"}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </Reveal>

        {/* Interactive 2-Column Connected System Stage (Desktop + Mobile) */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:col-span-7">
            {stages.map((stage, idx) => {
              const Icon = STAGE_ICONS[idx % STAGE_ICONS.length];
              const isSelected = activeIdx === idx;
              return (
                <TiltSpotlightCard
                  key={stage.id}
                  accentGlow={isSelected || stage.highlight}
                  className={`flex flex-col justify-between border p-6 transition-colors ${
                    isSelected
                      ? "ns-panel-accent"
                      : "border-black/10 bg-white/95 hover:border-black/25 hover:bg-white"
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
                              : "border-black/12 bg-[#F6F7F9] text-ns-accent-soft"
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="font-mono-tabular text-[11px] font-semibold text-[#525866]">
                          0{idx + 1}
                        </span>
                      </div>

                      <h3 className="mt-4 text-lg font-semibold leading-snug text-[#090A0E]">
                        {stage.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#454A57]">
                        {stage.caption}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center gap-2 font-mono-tabular text-[11px] font-semibold text-ns-accent-soft">
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isSelected ? "bg-ns-accent" : "bg-black/20"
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
              <TiltSpotlightCard accentGlow className="ns-panel-accent p-6">
                <div className="flex items-center justify-between border-b border-black/10 pb-3.5">
                  <span className="font-mono-tabular text-[10px] font-semibold uppercase tracking-[0.18em] text-ns-accent-soft">
                    Active Pillar · 0{activeIdx + 1}
                  </span>
                  <ActiveIcon className="h-4 w-4 text-ns-accent-soft" />
                </div>
                <h3 className="mt-4 text-xl font-semibold text-[#090A0E] sm:text-2xl">
                  {activeStage.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#2E323B]">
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
      </div>
    </section>
  );
}
