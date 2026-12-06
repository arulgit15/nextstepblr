"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Compass, LineChart, Map, Rocket } from "lucide-react";
import type { HomepageData } from "@/types/cms";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { KineticCounter } from "@/components/motion/KineticCounter";
import { SectionAtmosphere } from "@/components/cosmic/SectionAtmosphere";

const PILLAR_ICONS = [Compass, Map, Rocket, LineChart];

export function CoreSection({ data }: { data: HomepageData["coreSection"] }) {
  const [activeIdx, setActiveIdx] = useState<number>(3);

  return (
    <section
      id="how-we-work"
      className="relative overflow-hidden border-b border-black/[0.08] bg-[var(--ns-bg)] py-20 sm:py-28"
    >
      <SectionAtmosphere
        texture="diagonal"
        glow="bottom-left"
        horizonTop
        intensity="subtle"
      />
      <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-8">
        <Reveal className="mb-12 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2.5 border border-ns-accent/35 bg-[#090A0E] px-4 py-1.5 font-mono-tabular text-xs font-bold uppercase tracking-[0.18em] text-white shadow-[0_6px_18px_-8px_rgba(224,0,0,0.4)] sm:text-[13px]">
              <span className="h-2 w-2 bg-ns-accent" />
              <span>{data.eyebrow}</span>
            </span>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-[#090A0E] sm:text-5xl">
              {data.headline}
            </h2>
          </div>

          <div className="flex items-center justify-between gap-4 border border-black/12 bg-[#F6F7F9] p-3.5 lg:col-span-5">
            <div className="h-14 w-24 shrink-0 overflow-hidden border border-black/12 bg-white p-1">
              <img
                src="/images/services-ecosystem-character.webp"
                alt="NextStep connected marketing systems illustration"
                width={664}
                height={380}
                decoding="async"
                className="h-full w-full object-contain transition-transform duration-500 hover:scale-105"
              />
            </div>
            <div className="min-w-0 flex-1 font-mono-tabular text-[11px] text-[#525866]">
              <div className="font-semibold text-[#090A0E]">
                01 — 0<KineticCounter value={`${data.pillars.length}`} /> Step Cadence
              </div>
              <div className="mt-0.5 truncate">
                Live dashboard &amp; weekly plain-English updates
              </div>
            </div>
            <Link
              href="/contact"
              className="hidden shrink-0 border border-black/15 bg-white px-3 py-2 font-mono-tabular text-[10px] font-semibold uppercase tracking-wider text-[#090A0E] transition hover:border-ns-accent hover:text-ns-accent-soft sm:inline-flex"
            >
              Start →
            </Link>
          </div>
        </Reveal>

        {/* Visible 4-Stage Execution Stepper Grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {data.pillars.map((pillar, idx) => {
            const StepIcon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
            const isActive = activeIdx === idx;

            return (
              <button
                key={pillar.number}
                type="button"
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
                className={`relative flex flex-col justify-between border p-6 text-left transition-all duration-300 sm:p-7 ${
                  isActive
                    ? "border-ns-accent bg-[#090A0E] text-white shadow-[0_22px_48px_-24px_rgba(9,10,14,0.45)]"
                    : "border-black/12 bg-white text-[#090A0E] hover:border-ns-accent/65"
                }`}
              >
                <div className="w-full">
                  <div className="flex items-center justify-between border-b border-current/10 pb-4">
                    <span
                      className={`font-mono-tabular text-xs font-semibold ${
                        isActive ? "text-[#FF6B6B]" : "text-ns-accent-soft"
                      }`}
                    >
                      {pillar.number}
                    </span>
                    <span
                      className={`flex h-9 w-9 items-center justify-center border transition ${
                        isActive
                          ? "border-ns-accent bg-ns-accent text-white"
                          : "border-black/12 bg-[#F6F7F9] text-ns-accent-soft"
                      }`}
                    >
                      <StepIcon className="h-4 w-4" />
                    </span>
                  </div>

                  <h3
                    className={`mt-5 text-2xl font-semibold tracking-tight ${
                      isActive ? "text-white" : "text-[#090A0E]"
                    }`}
                  >
                    {pillar.title}
                  </h3>
                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      isActive ? "text-[#D4D6DA]" : "text-[#454A57]"
                    }`}
                  >
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-6 flex w-full items-center justify-between pt-3 font-mono-tabular text-[10px] font-semibold uppercase tracking-[0.16em]">
                  <span className={isActive ? "text-[#FF6B6B]" : "text-[#525866]"}>
                    Phase {pillar.number}
                  </span>
                  <ArrowRight
                    className={`h-3.5 w-3.5 transition-transform ${
                      isActive ? "translate-x-0.5 text-[#FF6B6B]" : "text-black/30"
                    }`}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
