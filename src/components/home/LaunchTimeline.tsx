"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  LayoutTemplate,
  MessageSquareDot,
  SearchCheck,
  Target,
} from "lucide-react";
import type { HomepageData } from "@/types/cms";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { TiltSpotlightCard } from "@/components/motion/TiltSpotlightCard";
import { OrbitalIconCluster } from "@/components/motion/OrbitalIconCluster";

const STAGE_ICONS = [
  LayoutTemplate,
  SearchCheck,
  Target,
  MessageSquareDot,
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
    <section className="relative overflow-hidden border-b border-white/[0.08] bg-[#040406]/80 py-20 sm:py-28">
      {/* Brushed Anodized Precision Backdrop Texture */}
      <img
        src="/images/process-bg.webp"
        alt=""
        width={1280}
        height={800}
        decoding="async"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.14]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_50%,rgba(4,4,6,0.45),rgba(4,4,6,0.94)_76%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-8">
        <Reveal className="flex flex-col justify-between gap-6 border-b border-white/10 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-[700px]">
            <span className="inline-flex items-center gap-2 border border-white/12 bg-white/[0.03] px-3.5 py-1 font-mono-tabular text-[11px] uppercase tracking-[0.18em] text-ns-accent-soft">
              {data.badge}
            </span>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
              {data.headline}
            </h2>
            <p className="mt-3.5 max-w-[58ch] text-sm leading-relaxed text-[#B5BAC2] sm:text-base">
              {data.description}
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex h-11 w-fit shrink-0 items-center gap-2 border border-ns-accent bg-ns-accent px-6 text-xs font-semibold uppercase tracking-[0.08em] text-ns-accent-ink transition hover:border-white hover:bg-white hover:text-black"
          >
            <span>Plan your system</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </Reveal>

        {/* Redesigned Interactive 2-Column Connected System Stage (Desktop + Mobile) */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left: Interactive 4-Step Connected Cards with Semantic Icons */}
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
                      : "border-white/10 bg-[#0A0B0E]/90 hover:border-white/25"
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
                              : "border-white/12 bg-black text-ns-accent-soft"
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="font-mono-tabular text-[11px] font-semibold text-[#9CA3AF]">
                          Step 0{idx + 1}
                        </span>
                      </div>

                      <h3 className="mt-4 text-lg font-semibold leading-snug text-white">
                        {stage.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#B5BAC2]">
                        {stage.caption}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center gap-2 font-mono-tabular text-[11px] text-ns-accent-soft">
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isSelected ? "bg-ns-accent" : "bg-white/25"
                        }`}
                      />
                      <span>{stage.highlight ? "Outcome milestone" : "Connected step"}</span>
                    </div>
                  </button>
                </TiltSpotlightCard>
              );
            })}
          </div>

          {/* Right: Live Active Stage Spotlight + Team-Inspired Glowing Icon Cluster */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            {activeStage && (
              <TiltSpotlightCard accentGlow className="ns-panel-accent p-6">
                <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
                  <span className="font-mono-tabular text-[10px] uppercase tracking-[0.18em] text-ns-accent-soft">
                    Active Stage · 0{activeIdx + 1}
                  </span>
                  <ActiveIcon className="h-4 w-4 text-ns-accent-soft" />
                </div>
                <h3 className="mt-4 text-xl font-semibold text-white sm:text-2xl">
                  {activeStage.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#D4D6DA]">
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
