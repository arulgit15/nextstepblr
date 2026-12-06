"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Flame,
  Megaphone,
  Palette,
  Share2,
  Sparkles,
  Target,
  Video,
  XCircle,
} from "lucide-react";
import type { AboutPageData } from "@/types/cms";
import { DEFAULT_ABOUT_PAGE } from "@/lib/default-seed";
import { SignalGridBackdrop } from "@/components/cosmic/SignalGridBackdrop";
import { SectionAtmosphere } from "@/components/cosmic/SectionAtmosphere";
import { NS_EASE, Reveal } from "@/components/motion/MotionPrimitives";
import { TiltSpotlightCard } from "@/components/motion/TiltSpotlightCard";
import { KineticCounter } from "@/components/motion/KineticCounter";
import { HeroIllustrationStage } from "@/components/motion/HeroIllustrationStage";
import { CosmicCtaSection } from "@/components/home/CosmicCtaSection";

const PILLAR_ICONS = [Sparkles, Flame, Target];

export function AboutExperience({ data }: { data: AboutPageData }) {
  const [compareMode, setCompareMode] = useState<"five" | "one">("one");
  const vendorIcons = [Palette, Code2, Share2, Megaphone, Video];

  const chronicle = data.chronicle || DEFAULT_ABOUT_PAGE.chronicle!;
  const corePillars = data.corePillars || DEFAULT_ABOUT_PAGE.corePillars!;
  const rulebook = data.rulebook || DEFAULT_ABOUT_PAGE.rulebook!;

  return (
    <div className="bg-[var(--ns-bg)]">
      {/* 1. The Next Step Formula Hero Split */}
      <section className="relative overflow-hidden border-b border-black/10 bg-white px-4 pt-24 pb-12 sm:px-8 lg:pt-28 lg:pb-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_78%_35%,rgba(224,0,0,0.07),rgba(255,255,255,0.98)_65%)]"
        />
        <SignalGridBackdrop variant="grid" />

        <div className="relative z-10 mx-auto max-w-[1360px]">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <span className="inline-flex items-center gap-2.5 border border-ns-accent/35 bg-[#090A0E] px-4 py-1.5 font-mono-tabular text-xs font-bold uppercase tracking-[0.18em] text-white sm:text-[13px]">
                <span className="h-2 w-2 bg-ns-accent" />
                <span>{data.hero.wordmark || "The Next Step Formula"}</span>
              </span>

              <h1 className="mt-6 text-4xl font-semibold leading-[1.03] tracking-[-0.035em] text-[#090A0E] sm:text-5xl lg:text-6xl">
                {data.hero.cardTitle}
              </h1>

              <p className="mt-6 max-w-[58ch] border-l-2 border-ns-accent pl-5 text-sm leading-relaxed text-[#454A57] sm:text-base">
                {data.hero.cardSubtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/work"
                  className="inline-flex h-11 items-center gap-2 bg-ns-accent px-6 text-xs font-semibold uppercase tracking-[0.08em] text-white transition hover:bg-[#090A0E]"
                >
                  <span>See Our Work</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex h-11 items-center gap-2 border border-black/15 bg-white px-6 text-xs font-semibold uppercase tracking-[0.08em] text-[#090A0E] transition hover:border-ns-accent hover:text-ns-accent-soft"
                >
                  <span>Start a Conversation</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4">
              <HeroIllustrationStage
                src="/images/about-formula-character.webp"
                alt="Editorial illustration of NextStep creative strategists collaborating around bold crimson ideas"
                width={530}
                height={525}
                maxWidthClass="max-w-[250px] sm:max-w-[270px]"
                topBadge={{
                  icon: "sparkles",
                  eyebrow: "The Formula",
                  label: "Creative + Strategy",
                }}
                bottomBadge={{ label: "Zero Corporate Fluff" }}
              />
            </div>
          </div>

          <div className="mt-10 grid grid-cols-2 divide-x divide-y divide-black/10 border border-black/12 bg-white shadow-[0_18px_40px_-24px_rgba(9,10,14,0.12)] md:grid-cols-4 md:divide-y-0">
            {data.stats.map((st, idx) => (
              <div key={st.label} className="p-6">
                <div className="font-mono-tabular text-[10px] uppercase tracking-[0.18em] text-[#525866]">
                  0{idx + 1} · Metric
                </div>
                <div className="font-mono-tabular mt-2 text-3xl font-semibold text-[#090A0E] sm:text-4xl">
                  <KineticCounter value={st.value} />
                </div>
                <div className="mt-1.5 text-xs font-medium text-ns-accent-soft">
                  {st.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. The Next Step Chronicle · HOW IT STARTED */}
      <section className="relative overflow-x-clip border-b border-black/[0.08] bg-[#F6F7F9] px-4 py-20 sm:px-8 sm:py-28">
        <SectionAtmosphere texture="dots" glow="top-right" horizonTop intensity="subtle" />
        <div className="relative z-10 mx-auto grid max-w-[1280px] grid-cols-1 gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <span className="inline-flex items-center gap-2.5 border border-ns-accent/35 bg-[#090A0E] px-4 py-1.5 font-mono-tabular text-xs font-bold uppercase tracking-[0.18em] text-white sm:text-[13px]">
              <span className="h-2 w-2 bg-ns-accent" />
              <span>{chronicle.eyebrow}</span>
            </span>

            <h2 className="mt-5 text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#090A0E] sm:text-4xl lg:text-5xl">
              {data.storyHeading}
            </h2>

            <p className="mt-6 border-l-3 border-ns-accent bg-white p-5 text-sm font-medium leading-relaxed text-[#090A0E] shadow-xs sm:text-base">
              {chronicle.lead}
            </p>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="space-y-6 border border-black/10 bg-white p-7 shadow-[0_20px_50px_-28px_rgba(9,10,14,0.14)] sm:p-10">
              {chronicle.paragraphs.map((para, idx) => (
                <p
                  key={idx}
                  className="text-base leading-relaxed text-[#2E323B] sm:text-lg sm:leading-8"
                >
                  {para}
                </p>
              ))}

              <div className="border-t border-black/10 pt-6">
                <p className="font-editorial text-2xl italic text-[#C60000] sm:text-3xl">
                  {chronicle.closing}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. OUR CORE PILLARS · THE THINKING BEHIND THE CREATIVE. */}
      <section className="relative overflow-hidden border-b border-black/[0.08] bg-white px-4 py-20 sm:px-8 sm:py-28">
        <SectionAtmosphere texture="grid" glow="bottom-left" horizonTop intensity="subtle" />
        <div className="relative z-10 mx-auto max-w-[1320px]">
          <Reveal className="max-w-[720px]">
            <span className="inline-flex items-center gap-2.5 border border-ns-accent/35 bg-[#090A0E] px-4 py-1.5 font-mono-tabular text-xs font-bold uppercase tracking-[0.18em] text-white sm:text-[13px]">
              <span className="h-2 w-2 bg-ns-accent" />
              <span>{corePillars.eyebrow}</span>
            </span>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-[#090A0E] sm:text-5xl">
              {corePillars.headline}
            </h2>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {corePillars.items.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              return (
                <Reveal key={pillar.number} delay={idx * 0.06}>
                  <TiltSpotlightCard
                    accentGlow={idx === 2}
                    className="flex h-full flex-col justify-between border border-black/12 bg-[#FAFBFD] p-7 transition hover:border-ns-accent hover:bg-white"
                  >
                    <div>
                      <div className="flex items-center justify-between border-b border-black/10 pb-4">
                        <span className="font-mono-tabular text-sm font-bold text-[#C60000]">
                          {pillar.number}
                        </span>
                        <span className="flex h-10 w-10 items-center justify-center bg-[#090A0E] text-[#FF6B6B]">
                          <Icon className="h-4 w-4" />
                        </span>
                      </div>
                      <h3 className="mt-6 text-2xl font-semibold tracking-tight text-[#090A0E]">
                        {pillar.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#454A57]">
                        {pillar.description}
                      </p>
                    </div>
                  </TiltSpotlightCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. THE NEXT STEP RULEBOOK */}
      <section className="relative overflow-hidden border-b border-black/[0.08] bg-[#F6F7F9] px-4 py-20 sm:px-8 sm:py-28">
        <SectionAtmosphere texture="carbon" glow="center" horizonTop intensity="subtle" />
        <div className="relative z-10 mx-auto max-w-[1320px]">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <span className="inline-flex items-center gap-2.5 border border-ns-accent/35 bg-[#090A0E] px-4 py-1.5 font-mono-tabular text-xs font-bold uppercase tracking-[0.18em] text-white sm:text-[13px]">
                <span className="h-2 w-2 bg-ns-accent" />
                <span>{rulebook.eyebrow}</span>
              </span>
              <h2 className="mt-4 text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#090A0E] sm:text-4xl lg:text-5xl">
                {rulebook.headline}
              </h2>

              <div className="mt-8">
                <HeroIllustrationStage
                  src="/images/about-rulebook-character.webp"
                  alt="Editorial illustration of a creative director breaking past rigid grids toward a crimson portal"
                  width={587}
                  height={548}
                  maxWidthClass="max-w-[270px] sm:max-w-[300px]"
                  topBadge={{
                    icon: "flame",
                    eyebrow: "Rule 04",
                    label: "Curiosity Over Comfort",
                  }}
                  bottomBadge={{ label: "4 Core Rules" }}
                  priority={false}
                />
              </div>
            </Reveal>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {rulebook.rules.map((rule, idx) => (
                <Reveal key={rule.code} delay={idx * 0.05}>
                  <div className="flex h-full flex-col justify-between border border-black/15 bg-[#090A0E] p-6 text-white shadow-[0_18px_40px_-24px_rgba(9,10,14,0.45)] transition hover:border-ns-accent sm:p-7">
                    <div>
                      <div className="flex items-center justify-between border-b border-white/12 pb-3">
                        <span className="font-mono-tabular text-xs font-bold tracking-[0.18em] text-[#FF6B6B]">
                          {rule.code}
                        </span>
                        <span className="h-2 w-2 bg-ns-accent" />
                      </div>
                      <h3 className="mt-4 text-xl font-semibold tracking-tight text-white">
                        {rule.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#D4D6DA]">
                        {rule.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Interactive Comparative Operating Model */}
      <section className="relative overflow-hidden border-b border-black/[0.08] bg-white px-4 py-20 sm:px-8 sm:py-28">
        <SectionAtmosphere texture="dots" glow="center" horizonTop intensity="subtle" />
        <div className="relative z-10 mx-auto max-w-[1260px]">
          <Reveal className="flex flex-col justify-between gap-6 border-b border-black/10 pb-8 lg:flex-row lg:items-end">
            <div>
              <span className="inline-flex items-center gap-2.5 border border-ns-accent/35 bg-[#090A0E] px-4 py-1.5 font-mono-tabular text-xs font-bold uppercase tracking-[0.18em] text-white sm:text-[13px]">
                <span className="h-2 w-2 bg-ns-accent" />
                <span>Operating Model</span>
              </span>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#090A0E] sm:text-5xl">
                {data.comparison.headline}
              </h2>
            </div>

            <div className="inline-flex w-fit border border-black/15 bg-[#F6F7F9] p-1">
              <button
                type="button"
                onClick={() => setCompareMode("five")}
                className={`relative h-10 px-4 text-xs font-semibold transition ${
                  compareMode === "five"
                    ? "text-ns-accent-ink"
                    : "text-[#3B404C] hover:text-[#090A0E]"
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
                    : "text-[#3B404C] hover:text-[#090A0E]"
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

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
            <div
              onMouseEnter={() => setCompareMode("five")}
              className={`relative flex flex-col justify-between border p-6 transition-all duration-300 sm:p-7 lg:col-span-6 ${
                compareMode === "five"
                  ? "border-red-600/45 bg-[#FFF8F8] shadow-[0_14px_34px_-16px_rgba(220,38,38,0.18)]"
                  : "border-black/12 bg-[#F6F7F9] opacity-90 hover:opacity-100"
              }`}
            >
              <div>
                <div className="flex items-center justify-between border-b border-black/10 pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-7 w-7 items-center justify-center border border-red-600/35 bg-red-50 text-red-700">
                      <XCircle className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-sm font-semibold text-[#090A0E]">
                      {data.comparison.leftTab}
                    </span>
                  </div>
                  <span className="font-mono-tabular text-[10px] font-semibold uppercase tracking-[0.16em] text-red-700">
                    Disconnected Handoffs
                  </span>
                </div>

                <div className="mt-5 space-y-2.5">
                  {data.comparison.fragmentedAgencies.map((item, idx) => {
                    const VIcon = vendorIcons[idx % vendorIcons.length];
                    return (
                      <div
                        key={item.name}
                        className="flex items-start justify-between gap-3 border border-black/10 bg-white px-4 py-3"
                      >
                        <div className="flex items-start gap-3">
                          <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center border border-black/10 bg-[#F6F7F9] text-[#525866]">
                            <VIcon className="h-3.5 w-3.5" />
                          </span>
                          <div>
                            <div className="text-xs font-semibold text-[#090A0E]">
                              {item.name}
                            </div>
                            <p className="mt-0.5 text-[11px] leading-relaxed text-[#454A57]">
                              {item.problem}
                            </p>
                          </div>
                        </div>
                        <span className="mt-1 shrink-0 font-mono-tabular text-[10px] font-semibold text-red-700">
                          Silo 0{idx + 1}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between gap-3 border border-red-600/25 bg-red-50 px-4 py-3">
                <span className="text-xs font-semibold text-red-900">
                  {data.comparison.fragmentedCenterNote}
                </span>
                <span className="font-mono-tabular text-[10px] font-semibold uppercase tracking-wider text-red-700">
                  Gap in ownership
                </span>
              </div>
            </div>

            <TiltSpotlightCard
              accentGlow
              className={`relative flex flex-col justify-between border p-6 transition-all duration-300 sm:p-7 lg:col-span-6 ${
                compareMode === "one"
                  ? "border-ns-accent bg-[#090A0E] text-white shadow-[0_24px_50px_-24px_rgba(9,10,14,0.38)]"
                  : "border-black/20 bg-[#111319] text-white"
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
                    <span className="border border-ns-accent/55 bg-ns-accent px-2.5 py-0.5 font-mono-tabular text-[10px] font-semibold uppercase tracking-[0.14em] text-white">
                      Recommended
                    </span>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-1.5 border border-white/12 bg-black/50 p-2.5">
                    {["Brand", "Websites", "Google SEO", "Paid Ads", "CRM"].map(
                      (tag) => (
                        <span
                          key={tag}
                          className="border border-white/15 bg-white/[0.06] px-2.5 py-1 font-mono-tabular text-[10px] font-medium text-white"
                        >
                          {tag}
                        </span>
                      )
                    )}
                    <span className="ml-auto font-mono-tabular text-[10px] font-semibold text-[#FF6B6B]">
                      Synced Daily
                    </span>
                  </div>

                  <div className="mt-5 space-y-3">
                    {data.comparison.unifiedPoints.map((pt, i) => (
                      <div
                        key={pt.title}
                        className="border border-white/12 bg-white/[0.04] p-4 transition hover:border-ns-accent/65"
                      >
                        <div className="flex items-center justify-between">
                          <h3 className="text-sm font-semibold text-white sm:text-base">
                            {pt.title}
                          </h3>
                          <span className="font-mono-tabular text-[10px] font-semibold text-[#FF6B6B]">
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

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/12 pt-4">
                  <span className="font-mono-tabular text-[11px] text-[#D4D6DA]">
                    1 brief · 1 accountable team
                  </span>
                  <Link
                    href="/contact"
                    className="inline-flex h-9 items-center gap-1.5 bg-ns-accent px-4 text-[11px] font-semibold uppercase tracking-[0.08em] text-ns-accent-ink transition hover:bg-white hover:text-[#090A0E]"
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

      {/* 6. High-Contrast Editorial Quote Spread */}
      <section className="relative overflow-hidden bg-[#F6F7F9] px-4 py-24 sm:px-8">
        <SectionAtmosphere texture="rings" glow="bottom-left" horizonTop intensity="subtle" />
        <Reveal className="relative z-10 mx-auto max-w-[960px] border-l-3 border-ns-accent pl-6 sm:pl-10">
          <span className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.2em] text-[#525866]">
            {data.founderStatement.eyebrow}
          </span>
          <blockquote className="mt-5 text-2xl font-semibold leading-snug tracking-tight text-[#090A0E] sm:text-4xl">
            &ldquo;{data.founderStatement.quote}{" "}
            <span className="font-editorial font-normal italic text-ns-accent-soft">
              {data.founderStatement.highlightPhrase}
            </span>
            &rdquo;
          </blockquote>
          <div className="mt-6 font-mono-tabular text-xs text-[#525866]">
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
