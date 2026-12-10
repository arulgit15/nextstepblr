"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BarChart2,
  CalendarCheck,
  Camera,
  Compass,
  FileText,
  Film,
  LineChart,
  Map,
  Rocket,
  Search,
  Send,
} from "lucide-react";
import type { HomepageData } from "@/types/cms";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { KineticCounter } from "@/components/motion/KineticCounter";
import { SectionAtmosphere } from "@/components/cosmic/SectionAtmosphere";

const PILLAR_ICONS = [Compass, Map, Rocket, LineChart];

const PDF_PROCESS_STEPS = [
  { label: "Research", icon: Search },
  { label: "Content Plan", icon: FileText },
  { label: "Mood Board", icon: null },
  { label: "Shoot", icon: Camera },
  { label: "Edit", icon: Film },
  { label: "Schedule", icon: CalendarCheck },
  { label: "Publishing", icon: Send },
  { label: "Reporting", icon: BarChart2 },
];

const PDF_WEEKLY_ROADMAP = [
  { week: "WEEK 1", title: "Onboarding & Research" },
  { week: "WEEK 2", title: "Planning & Moodboarding" },
  { week: "WEEK 3", title: "Shoot & Content Creation" },
  { week: "WEEK 4", title: "Editing Reels & Creatives" },
  { week: "WEEK 5", title: "Posting & Optimization" },
];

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

        {/* PDF Pages 12 & 13: 8-Step Creative Workflow & 5-Week Execution Roadmap */}
        <Reveal className="ns-burgundy-stage mt-12 rounded-[24px] p-6 sm:p-10">
          <div className="flex flex-col justify-between gap-4 border-b border-white/15 pb-6 lg:flex-row lg:items-end">
            <div>
              <span className="font-mono-tabular text-[11px] font-bold uppercase tracking-[0.2em] text-[#FFD1D1]">
                PDF Studio Playbook · Pages 12–13
              </span>
              <h3 className="mt-2 font-display-pdf text-3xl uppercase tracking-[0.06em] text-white sm:text-5xl">
                Our Processes &amp; 5-Week Delivery Time-Line
              </h3>
            </div>
            <span className="font-mono-tabular text-xs text-[#E5B8BC]">
              From research brief to published campaigns in 35 days
            </span>
          </div>

          {/* 8-Step Production Flow */}
          <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
            {PDF_PROCESS_STEPS.map((step, i) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.label}
                  className="flex flex-col items-center justify-between rounded-xl border border-white/15 bg-black/40 p-4 text-center transition hover:border-ns-accent"
                >
                  <span className="font-mono-tabular text-[10px] font-semibold text-[#FF858D]">
                    0{i + 1}
                  </span>
                  <div className="my-3 flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white">
                    {Icon ? (
                      <Icon className="h-5 w-5" />
                    ) : (
                      /* Recreated P12 Mood Board Color Swatch Motif */
                      <div className="flex h-5 w-8 overflow-hidden rounded border border-white/60">
                        <span className="flex-1 bg-[#D66786]" />
                        <span className="flex-1 bg-[#E490A7]" />
                        <span className="flex-1 bg-[#C1C896]" />
                        <span className="flex-1 bg-[#A2A87E]" />
                      </div>
                    )}
                  </div>
                  <span className="font-display-pdf text-base tracking-[0.08em] text-white">
                    {step.label}
                  </span>
                </div>
              );
            })}
          </div>

          {/* 5-Week Delivery Node Timeline (PDF Page 13) */}
          <div className="relative mt-8 border-t border-white/15 pt-7">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[58px] right-10 left-10 hidden h-[2px] bg-white/25 lg:block"
            />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {PDF_WEEKLY_ROADMAP.map((item) => (
                <div
                  key={item.week}
                  className="relative flex flex-col items-start rounded-xl border border-white/12 bg-black/30 p-4 lg:items-center lg:border-transparent lg:bg-transparent lg:p-0 lg:text-center"
                >
                  <span className="font-display-pdf text-2xl tracking-[0.08em] text-white">
                    {item.week}
                  </span>
                  <span className="relative z-10 my-2.5 hidden h-4 w-4 rounded-full border-2 border-[#FFD1D1] bg-[#93726A] shadow-[0_0_12px_rgba(255,209,209,0.5)] lg:block" />
                  <p className="mt-1 text-xs font-semibold leading-snug text-[#F5F5F5] sm:text-sm">
                    {item.title}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
