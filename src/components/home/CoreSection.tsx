"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  LineChart,
  Map,
  Rocket,
} from "lucide-react";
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
      className="relative overflow-hidden border-b border-[var(--ns-border)] bg-[var(--ns-bg)] py-20 sm:py-28"
    >
      <SectionAtmosphere
        texture="hatch"
        glow="bottom-left"
        horizonTop
        intensity="medium"
      />
      <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-8">
        <Reveal className="mb-12 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2.5 border border-ns-accent/45 bg-[#090A0E] px-4 py-1.5 font-mono-tabular text-xs font-bold uppercase tracking-[0.18em] text-white shadow-[0_6px_18px_-8px_rgba(var(--ns-accent-rgb),0.45)] sm:text-[13px]">
              <span className="h-2 w-2 bg-ns-accent" />
              <span>{data.eyebrow}</span>
            </span>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-[var(--ns-text-primary)] sm:text-5xl">
              {data.headline}
            </h2>
          </div>

          <div className="ns-panel flex items-center justify-between gap-4 rounded-xl p-3.5 lg:col-span-5">
            <div className="h-14 w-24 shrink-0 overflow-hidden rounded-lg border border-[var(--ns-border)] bg-[#090A0E] p-1">
              <img
                src="/images/catalogue/crew-personal-brand.webp"
                alt="NextStep connected production and marketing workflow"
                width={1200}
                height={777}
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
            <div className="min-w-0 flex-1 font-mono-tabular text-[11px] text-[var(--ns-text-muted)]">
              <div className="font-semibold text-[var(--ns-text-primary)]">
                01 — 0<KineticCounter value={`${data.pillars.length}`} /> Step Cadence
              </div>
              <div className="mt-0.5 truncate">
                Live dashboard &amp; weekly plain-English updates
              </div>
            </div>
            <Link
              href="/contact"
              className="hidden shrink-0 rounded-lg border border-[var(--ns-border-strong)] bg-[var(--ns-surface-elevated)] px-3 py-2 font-mono-tabular text-[10px] font-semibold uppercase tracking-wider text-[var(--ns-text-primary)] transition hover:border-ns-accent hover:text-ns-accent-soft sm:inline-flex"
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
                className={`relative flex flex-col justify-between rounded-2xl border p-6 text-left transition-all duration-300 sm:p-7 ${
                  isActive
                    ? "ns-crimson-glass shadow-[0_22px_48px_-24px_rgba(var(--ns-accent-rgb),0.45)]"
                    : "border-[var(--ns-border)] bg-[var(--ns-surface)] text-[var(--ns-text-primary)] hover:border-ns-accent/55"
                }`}
              >
                <div className="w-full">
                  <div className="flex items-center justify-between border-b border-current/12 pb-4">
                    <span
                      className={`font-mono-tabular text-xs font-semibold ${
                        isActive ? "text-[#FFD1D1]" : "text-ns-accent-soft"
                      }`}
                    >
                      {pillar.number}
                    </span>
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-lg border transition ${
                        isActive
                          ? "border-ns-accent bg-ns-accent text-white"
                          : "border-[var(--ns-border)] bg-[var(--ns-surface-elevated)] text-ns-accent-soft"
                      }`}
                    >
                      <StepIcon className="h-4 w-4" />
                    </span>
                  </div>

                  <h3
                    className={`mt-5 text-2xl font-semibold tracking-tight ${
                      isActive ? "text-white" : "text-[var(--ns-text-primary)]"
                    }`}
                  >
                    {pillar.title}
                  </h3>
                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      isActive ? "text-[#F5F5F5]" : "text-[var(--ns-text-secondary)]"
                    }`}
                  >
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-6 flex w-full items-center justify-between pt-3 font-mono-tabular text-[10px] font-semibold uppercase tracking-[0.16em]">
                  <span className={isActive ? "text-[#FFD1D1]" : "text-[var(--ns-text-muted)]"}>
                    Phase {pillar.number}
                  </span>
                  <ArrowRight
                    className={`h-3.5 w-3.5 transition-transform ${
                      isActive
                        ? "translate-x-0.5 text-[#FFD1D1]"
                        : "text-[var(--ns-text-muted)]"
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
