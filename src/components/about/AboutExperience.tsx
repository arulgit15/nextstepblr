"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Megaphone,
  Palette,
  Share2,
  Video,
  XCircle,
} from "lucide-react";
import type { AboutPageData } from "@/types/cms";
import { SignalGridBackdrop } from "@/components/cosmic/SignalGridBackdrop";
import { SectionAtmosphere } from "@/components/cosmic/SectionAtmosphere";
import { ClipReveal, NS_EASE, Reveal } from "@/components/motion/MotionPrimitives";
import { TiltSpotlightCard } from "@/components/motion/TiltSpotlightCard";
import { KineticCounter } from "@/components/motion/KineticCounter";
import { OrbitalIconCluster } from "@/components/motion/OrbitalIconCluster";
import { CosmicCtaSection } from "@/components/home/CosmicCtaSection";

export function AboutExperience({ data }: { data: AboutPageData }) {
  const [compareMode, setCompareMode] = useState<"five" | "one">("one");
  const [activeCommitment, setActiveCommitment] = useState(0);
  const vendorIcons = [Palette, Code2, Share2, Megaphone, Video];

  return (
    <div className="bg-[var(--ns-bg)]">
      {/* 1. Asymmetric Editorial Masthead + Horizontal Ledger Stats */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[var(--ns-bg)] px-4 pt-32 pb-20 sm:px-8 lg:pt-36">
        <img
          src="/images/studio-craft.webp"
          alt=""
          width={1280}
          height={800}
          fetchPriority="high"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.18]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_30%,rgba(5,5,7,0.3),rgba(5,5,7,0.92)_78%)]"
        />
        <SignalGridBackdrop variant="grid" />

        <div className="relative z-10 mx-auto max-w-[1360px]">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <span className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.2em] text-ns-accent-soft">
                Studio Manifesto · {data.hero.wordmark || "ABOUT"}
              </span>
              <h1 className="mt-4 text-4xl font-semibold leading-[1.03] tracking-[-0.035em] text-white sm:text-6xl lg:text-7xl">
                {data.hero.cardTitle}
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="border-l-2 border-ns-accent pl-5 text-sm leading-relaxed text-[#B5BAC2] sm:text-base">
                {data.hero.cardSubtitle}
              </p>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-2 divide-x divide-y divide-white/10 border border-white/10 bg-[#07080B] md:grid-cols-4 md:divide-y-0">
            {data.stats.map((st, idx) => (
              <div key={st.label} className="p-6">
                <div className="font-mono-tabular text-[10px] uppercase tracking-[0.18em] text-[#9CA3AF]">
                  0{idx + 1} · Metric
                </div>
                <div className="font-mono-tabular mt-2 text-3xl font-semibold text-white sm:text-4xl">
                  <KineticCounter value={st.value} />
                </div>
                <div className="mt-1.5 text-xs text-ns-accent-soft">
                  {st.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Stacked Editorial Chapter Index */}
      <section className="relative overflow-hidden border-b border-white/[0.08] bg-[#040406] px-4 py-20 sm:px-8 sm:py-28">
        <SectionAtmosphere texture="carbon" glow="top-right" horizonTop intensity="medium" />
        <div className="relative z-10 mx-auto max-w-[1280px]">
          <Reveal className="mb-14 max-w-[660px]">
            <span className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.2em] text-ns-accent-soft">
              Our Architecture
            </span>
            <h2 className="mt-2.5 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
              {data.storyHeading}
            </h2>
          </Reveal>

          <div className="space-y-6">
            {data.chapters.map((ch, idx) => (
              <ClipReveal key={ch.chapter} delay={idx * 0.05}>
                <div className="grid grid-cols-1 border border-white/10 bg-[#090A0D] lg:grid-cols-12">
                  <div className="flex flex-col justify-between border-b border-white/10 p-6 sm:p-8 lg:col-span-4 lg:border-r lg:border-b-0">
                    <span className="font-editorial text-4xl italic text-ns-accent-soft sm:text-5xl">
                      {ch.chapter}
                    </span>
                    <div className="mt-6">
                      <div className="font-mono-tabular text-3xl font-semibold text-white">
                        {ch.metric}
                      </div>
                      <div className="mt-1 text-xs text-[#9CA3AF]">
                        {ch.metricCaption}
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-8">
                    <h3 className="text-2xl font-semibold text-white sm:text-3xl">
                      {ch.title}
                    </h3>
                    <p className="mt-3 max-w-[62ch] text-sm leading-relaxed text-[#B5BAC2] sm:text-base">
                      {ch.description}
                    </p>
                  </div>
                </div>
              </ClipReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Interactive Comparative Split Matrix */}
      <section className="relative overflow-hidden border-b border-white/[0.08] bg-[var(--ns-bg)] px-4 py-20 sm:px-8 sm:py-28">
        <SectionAtmosphere texture="dots" glow="center" horizonTop intensity="subtle" />
        <div className="relative z-10 mx-auto max-w-[1260px]">
          <Reveal className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
            <div>
              <span className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.2em] text-ns-accent-soft">
                Operating Model
              </span>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
                {data.comparison.headline}
              </h2>
            </div>

            <div className="inline-flex w-fit border border-white/15 bg-black p-1">
              <button
                type="button"
                onClick={() => setCompareMode("five")}
                className={`relative h-10 px-4 text-xs font-semibold transition ${
                  compareMode === "five"
                    ? "text-ns-accent-ink"
                    : "text-[#B5BAC2] hover:text-white"
                }`}
              >
                {compareMode === "five" && (
                  <motion.span
                    layoutId="about-compare-pill"
                    transition={{ duration: 0.3, ease: NS_EASE }}
                    className="absolute inset-0 bg-ns-accent"
                  />
                )}
                <span className="relative z-10">{data.comparison.leftTab}</span>
              </button>
              <button
                type="button"
                onClick={() => setCompareMode("one")}
                className={`relative h-10 px-4 text-xs font-semibold transition ${
                  compareMode === "one"
                    ? "text-ns-accent-ink"
                    : "text-[#B5BAC2] hover:text-white"
                }`}
              >
                {compareMode === "one" && (
                  <motion.span
                    layoutId="about-compare-pill"
                    transition={{ duration: 0.3, ease: NS_EASE }}
                    className="absolute inset-0 bg-ns-accent"
                  />
                )}
                <span className="relative z-10">{data.comparison.rightTab}</span>
              </button>
            </div>
          </Reveal>

          {/* Dual-Column Side-by-Side Architecture Comparison (Highlighted by toggle) */}
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
            {/* Left Card: Fragmented Separate Vendors */}
            <div
              onMouseEnter={() => setCompareMode("five")}
              className={`relative flex flex-col justify-between border p-6 transition-all duration-300 sm:p-7 lg:col-span-6 ${
                compareMode === "five"
                  ? "border-red-500/45 bg-[#0A080A] shadow-[0_0_32px_-12px_rgba(239,68,68,0.28)]"
                  : "border-white/10 bg-[#07080A] opacity-85 hover:opacity-100"
              }`}
            >
              <div>
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-7 w-7 items-center justify-center border border-red-500/40 bg-red-500/15 text-red-400">
                      <XCircle className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-sm font-semibold text-white">
                      {data.comparison.leftTab}
                    </span>
                  </div>
                  <span className="font-mono-tabular text-[10px] uppercase tracking-[0.16em] text-red-300">
                    Disconnected Handoffs
                  </span>
                </div>

                <div className="mt-5 space-y-2.5">
                  {data.comparison.fragmentedAgencies.map((item, idx) => {
                    const VIcon = vendorIcons[idx % vendorIcons.length];
                    return (
                      <div
                        key={item.name}
                        className="flex items-start justify-between gap-3 border border-white/[0.08] bg-black/55 px-4 py-3"
                      >
                        <div className="flex items-start gap-3">
                          <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center border border-white/10 bg-white/[0.03] text-[#9CA3AF]">
                            <VIcon className="h-3.5 w-3.5" />
                          </span>
                          <div>
                            <div className="text-xs font-semibold text-white">
                              {item.name}
                            </div>
                            <p className="mt-0.5 text-[11px] leading-relaxed text-[#A3A7AD]">
                              {item.problem}
                            </p>
                          </div>
                        </div>
                        <span className="mt-1 shrink-0 font-mono-tabular text-[10px] text-red-400/80">
                          Silo 0{idx + 1}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Bottleneck Outcome Footer */}
              <div className="mt-5 flex items-center justify-between gap-3 border border-red-500/35 bg-red-500/[0.09] px-4 py-3">
                <span className="text-xs font-semibold text-red-200">
                  {data.comparison.fragmentedCenterNote}
                </span>
                <span className="font-mono-tabular text-[10px] uppercase tracking-wider text-red-300">
                  Gap in ownership
                </span>
              </div>
            </div>

            {/* Right Card: Unified NextStep Studio */}
            <TiltSpotlightCard
              accentGlow
              className={`relative flex flex-col justify-between border p-6 transition-all duration-300 sm:p-7 lg:col-span-6 ${
                compareMode === "one"
                  ? "ns-panel-accent"
                  : "border-white/15 bg-[#090B0E]"
              }`}
            >
              <div
                onMouseEnter={() => setCompareMode("one")}
                className="flex h-full flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-white/12 pb-4">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-7 w-7 items-center justify-center bg-ns-accent text-ns-accent-ink">
                        <CheckCircle2 className="h-4 w-4" />
                      </span>
                      <span className="text-sm font-semibold text-white">
                        {data.comparison.rightTab}
                      </span>
                    </div>
                    <span className="border border-ns-accent/45 bg-ns-accent/15 px-2.5 py-0.5 font-mono-tabular text-[10px] font-semibold uppercase tracking-[0.14em] text-ns-accent-soft">
                      Recommended
                    </span>
                  </div>

                  {/* Connected Discipline Bar */}
                  <div className="mt-5 flex flex-wrap items-center gap-1.5 border border-white/10 bg-black/60 p-2.5">
                    {["Brand", "Websites", "Google SEO", "Paid Ads", "CRM"].map(
                      (tag) => (
                        <span
                          key={tag}
                          className="border border-ns-accent/35 bg-ns-accent/10 px-2.5 py-1 font-mono-tabular text-[10px] font-medium text-white"
                        >
                          {tag}
                        </span>
                      )
                    )}
                    <span className="ml-auto font-mono-tabular text-[10px] text-ns-accent-soft">
                      Synced Daily
                    </span>
                  </div>

                  <div className="mt-5 space-y-3">
                    {data.comparison.unifiedPoints.map((pt, i) => (
                      <div
                        key={pt.title}
                        className="border border-white/12 bg-black/50 p-4 transition hover:border-ns-accent/55"
                      >
                        <div className="flex items-center justify-between">
                          <h3 className="text-sm font-semibold text-white sm:text-base">
                            {pt.title}
                          </h3>
                          <span className="font-mono-tabular text-[10px] font-semibold text-ns-accent-soft">
                            0{i + 1}
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#D4D6DA]">
                          {pt.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Unified Outcome Action Footer */}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/12 pt-4">
                  <span className="font-mono-tabular text-[11px] text-[#D4D6DA]">
                    1 brief · 1 accountable team
                  </span>
                  <Link
                    href="/contact"
                    className="inline-flex h-9 items-center gap-1.5 bg-ns-accent px-4 text-[11px] font-semibold uppercase tracking-[0.08em] text-ns-accent-ink transition hover:bg-white hover:text-black"
                  >
                    <span>Work with one team</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </TiltSpotlightCard>
          </div>
        </div>
      </section>

      {/* 4. Stepped Architectural Milestone Track */}
      <section className="relative overflow-hidden border-b border-white/[0.08] bg-[#040406] px-4 py-20 sm:px-8 sm:py-24">
        <SectionAtmosphere texture="rings" glow="bottom-left" horizonTop intensity="subtle" />
        <div className="relative z-10 mx-auto max-w-[1320px]">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
            {data.milestones.map((m, idx) => (
              <Reveal
                key={m.year}
                delay={idx * 0.06}
                className={`border border-white/10 bg-[#0A0B0E] p-6 ${
                  idx % 2 === 1 ? "md:translate-y-6" : ""
                }`}
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <span className="font-editorial text-3xl text-white">
                    {m.year}
                  </span>
                  <span className="h-2.5 w-2.5 bg-ns-accent" />
                </div>
                <div className="mt-4 font-mono-tabular text-xs font-semibold uppercase tracking-[0.14em] text-ns-accent-soft">
                  {m.title}
                </div>
                <div className="mt-1 text-[11px] font-medium text-[#9CA3AF]">
                  {m.subtitle}
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#A3A7AD]">
                  {m.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Synced Commitments Pill Switchboard */}
      <section className="relative overflow-hidden border-b border-white/[0.08] bg-[var(--ns-bg)] px-4 py-20 sm:px-8 sm:py-28">
        <SectionAtmosphere texture="grid" glow="top-right" horizonTop intensity="subtle" />
        <div className="relative z-10 mx-auto grid max-w-[1280px] grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <span className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9CA3AF]">
              {data.commitments.eyebrow}
            </span>
            <h2 className="mt-2.5 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              {data.commitments.headline}
            </h2>

            <div className="mt-8 divide-y divide-white/10 border-y border-white/10">
              {data.commitments.items.map((item, idx) => {
                const active = activeCommitment === idx;
                return (
                  <button
                    key={item.title}
                    type="button"
                    onMouseEnter={() => setActiveCommitment(idx)}
                    onClick={() => setActiveCommitment(idx)}
                    className={`w-full border-l-2 py-4 pl-5 pr-3 text-left transition ${
                      active
                        ? "border-ns-accent bg-white/[0.03]"
                        : "border-transparent hover:bg-white/[0.015]"
                    }`}
                  >
                    <h3 className="text-base font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#A3A7AD] sm:text-sm">
                      {item.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6">
            <OrbitalIconCluster
              centerTop="NEXTSTEP MODEL"
              centerTitle="Design · Tech · Search · Ads"
            />
          </Reveal>
        </div>
      </section>

      {/* 6. Asymmetric Swiss Bento Grid */}
      <section className="relative overflow-hidden border-b border-white/[0.08] bg-[#040406] px-4 py-20 sm:px-8 sm:py-28">
        <SectionAtmosphere texture="carbon" glow="center" horizonTop intensity="medium" />
        <div className="relative z-10 mx-auto max-w-[1280px]">
          <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              {data.impactBento.headline}
            </h2>
            <p className="max-w-[42ch] text-xs text-[#A3A7AD] sm:text-sm">
              {data.impactBento.subheadline}
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {data.impactBento.cards.map((card, idx) => (
              <Reveal
                key={card.number}
                delay={idx * 0.06}
                className={idx === 0 ? "lg:col-span-2" : ""}
              >
                <TiltSpotlightCard
                  accentGlow={idx === 0}
                  className={`flex h-full flex-col justify-between border p-7 transition hover:border-ns-accent/55 ${
                    idx === 0
                      ? "ns-panel-accent"
                      : "border-white/10 bg-[#0A0B0E]"
                  }`}
                >
                  <div>
                    <span className="font-mono-tabular text-xs font-semibold text-ns-accent-soft">
                      {card.number}
                    </span>
                    <h3 className="mt-3 text-xl font-semibold text-white">
                      {card.title}
                    </h3>
                  </div>
                  <p className="mt-4 text-xs leading-relaxed text-[#B5BAC2] sm:text-sm">
                    {card.description}
                  </p>
                </TiltSpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. High-Contrast Editorial Quote Spread */}
      <section className="relative overflow-hidden bg-[var(--ns-bg)] px-4 py-24 sm:px-8">
        <SectionAtmosphere texture="rings" glow="bottom-left" horizonTop intensity="subtle" />
        <Reveal className="relative z-10 mx-auto max-w-[960px] border-l-2 border-ns-accent pl-6 sm:pl-10">
          <span className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9CA3AF]">
            {data.founderStatement.eyebrow}
          </span>
          <blockquote className="mt-5 text-2xl font-semibold leading-snug tracking-tight text-white sm:text-4xl">
            &ldquo;{data.founderStatement.quote}{" "}
            <span className="font-editorial font-normal italic text-ns-accent-soft">
              {data.founderStatement.highlightPhrase}
            </span>
            &rdquo;
          </blockquote>
          <div className="mt-6 font-mono-tabular text-xs text-[#9CA3AF]">
            — {data.founderStatement.attribution}
          </div>
        </Reveal>
      </section>

      <CosmicCtaSection
        headline={data.bottomCta.headline}
        subheadline={data.bottomCta.subheadline}
        ctaLabel={data.bottomCta.ctaLabel}
        ctaHref={data.bottomCta.ctaHref}
      />
    </div>
  );
}
