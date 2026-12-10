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
      {/* 1. 01 · WHO WE ARE — PDF Page 02 Burgundy Showcase + Instagram Mockup */}
      <section className="relative overflow-hidden border-b border-[var(--ns-border)] bg-[var(--ns-bg)] px-4 pt-24 pb-12 sm:px-8 lg:pt-28 lg:pb-14">
        <SignalGridBackdrop variant="grid" perspectiveFloor cornerHatch />

        <div className="relative z-10 mx-auto max-w-[1360px]">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2.5 border border-ns-accent/45 bg-[#090A0E] px-4 py-1.5 font-mono-tabular text-xs font-bold uppercase tracking-[0.24em] text-white sm:text-[13px]">
                <span className="h-2 w-2 bg-ns-accent" />
                <span>01 · Who We Are · {data.hero.wordmark || "NextStep Formula"}</span>
              </span>

              <h1 className="mt-6 text-4xl font-semibold leading-[1.03] tracking-[-0.035em] text-[var(--ns-text-primary)] sm:text-5xl lg:text-6xl">
                {data.hero.cardTitle}
              </h1>

              <p className="mt-6 max-w-[58ch] border-l-2 border-ns-accent pl-5 text-sm leading-relaxed text-[var(--ns-text-secondary)] sm:text-base">
                {data.hero.cardSubtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/work"
                  className="inline-flex h-11 items-center gap-2 rounded-lg bg-ns-accent px-6 text-xs font-semibold uppercase tracking-[0.08em] text-white transition hover:bg-white hover:text-[#090A0E]"
                >
                  <span>See Our Work</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex h-11 items-center gap-2 rounded-lg border border-[var(--ns-border-strong)] bg-[var(--ns-surface)] px-6 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--ns-text-primary)] transition hover:border-ns-accent hover:text-ns-accent-soft"
                >
                  <span>Start a Conversation</span>
                </Link>
              </div>
            </div>

            {/* Right: PDF Page 02 Burgundy Stage + @nextstepblr Phone Mockup */}
            <div className="lg:col-span-5">
              <div className="ns-burgundy-stage relative mx-auto grid max-w-[490px] grid-cols-12 items-center gap-4 rounded-[26px] p-5 sm:p-6">
                <div className="col-span-6 overflow-hidden rounded-[22px] border border-white/20 bg-black shadow-[0_24px_48px_-12px_rgba(0,0,0,0.8)]">
                  <img
                    src="/images/catalogue/ig-profile-nextstepblr.webp"
                    alt="@nextstepblr studio Instagram showcase from Bengaluru catalogue"
                    width={437}
                    height={896}
                    decoding="async"
                    fetchPriority="high"
                    className="block h-auto w-full object-contain"
                  />
                </div>
                <div className="col-span-6 space-y-3 text-left">
                  <div className="font-mono-tabular text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFD1D1]">
                    @nextstepblr · Bengaluru
                  </div>
                  <p className="text-sm font-semibold leading-snug text-white">
                    Built by people who have won in their own fields.
                  </p>
                  <p className="text-xs leading-relaxed text-[#E8DCDF]">
                    We partner with founders who want a team that thinks like an owner — adapting to your pace, pressure, and goals.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-2 divide-x divide-y divide-[var(--ns-border)] rounded-xl border border-[var(--ns-border)] bg-[var(--ns-surface)] shadow-[0_18px_40px_-24px_rgba(0,0,0,0.45)] md:grid-cols-4 md:divide-y-0">
            {data.stats.map((st, idx) => (
              <div key={st.label} className="p-6">
                <div className="font-mono-tabular text-[10px] uppercase tracking-[0.18em] text-[var(--ns-text-muted)]">
                  0{idx + 1} · Metric
                </div>
                <div className="font-mono-tabular mt-2 text-3xl font-semibold text-[var(--ns-text-primary)] sm:text-4xl">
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
      <section className="relative overflow-x-clip border-b border-[var(--ns-border)] bg-[var(--ns-bg-alt)] px-4 py-20 sm:px-8 sm:py-28">
        <SectionAtmosphere texture="hatch" glow="top-right" horizonTop intensity="subtle" />
        <div className="relative z-10 mx-auto grid max-w-[1280px] grid-cols-1 gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <span className="inline-flex items-center gap-2.5 border border-ns-accent/45 bg-[#090A0E] px-4 py-1.5 font-mono-tabular text-xs font-bold uppercase tracking-[0.18em] text-white sm:text-[13px]">
              <span className="h-2 w-2 bg-ns-accent" />
              <span>{chronicle.eyebrow}</span>
            </span>

            <h2 className="mt-5 text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-[var(--ns-text-primary)] sm:text-4xl lg:text-5xl">
              {data.storyHeading}
            </h2>

            <p className="mt-6 border-l-3 border-ns-accent bg-[var(--ns-surface)] p-5 text-sm font-medium leading-relaxed text-[var(--ns-text-primary)] shadow-xs sm:text-base">
              {chronicle.lead}
            </p>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="space-y-6 rounded-2xl border border-[var(--ns-border)] bg-[var(--ns-surface)] p-7 shadow-[0_20px_50px_-28px_rgba(0,0,0,0.5)] sm:p-10">
              {chronicle.paragraphs.map((para, idx) => (
                <p
                  key={idx}
                  className="text-base leading-relaxed text-[var(--ns-text-secondary)] sm:text-lg sm:leading-8"
                >
                  {para}
                </p>
              ))}

              <div className="border-t border-[var(--ns-border)] pt-6">
                <p className="font-editorial text-2xl italic text-ns-accent-soft sm:text-3xl">
                  {chronicle.closing}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. OUR CORE PILLARS */}
      <section className="relative overflow-hidden border-b border-[var(--ns-border)] bg-[var(--ns-bg)] px-4 py-20 sm:px-8 sm:py-28">
        <SectionAtmosphere texture="grid" glow="bottom-left" horizonTop intensity="subtle" />
        <div className="relative z-10 mx-auto max-w-[1320px]">
          <Reveal className="max-w-[720px]">
            <span className="inline-flex items-center gap-2.5 border border-ns-accent/45 bg-[#090A0E] px-4 py-1.5 font-mono-tabular text-xs font-bold uppercase tracking-[0.18em] text-white sm:text-[13px]">
              <span className="h-2 w-2 bg-ns-accent" />
              <span>{corePillars.eyebrow}</span>
            </span>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-[var(--ns-text-primary)] sm:text-5xl">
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
                    className={`flex h-full flex-col justify-between rounded-2xl border p-7 transition ${
                      idx === 2
                        ? "ns-crimson-glass"
                        : "border-[var(--ns-border)] bg-[var(--ns-surface)] hover:border-ns-accent"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between border-b border-current/12 pb-4">
                        <span
                          className={`font-mono-tabular text-sm font-bold ${
                            idx === 2 ? "text-[#FFD1D1]" : "text-ns-accent-soft"
                          }`}
                        >
                          {pillar.number}
                        </span>
                        <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#090A0E] text-[#FF858D]">
                          <Icon className="h-4 w-4" />
                        </span>
                      </div>
                      <h3
                        className={`mt-6 text-2xl font-semibold tracking-tight ${
                          idx === 2 ? "text-white" : "text-[var(--ns-text-primary)]"
                        }`}
                      >
                        {pillar.title}
                      </h3>
                      <p
                        className={`mt-3 text-sm leading-relaxed ${
                          idx === 2 ? "text-[#F5F5F5]" : "text-[var(--ns-text-secondary)]"
                        }`}
                      >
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

      {/* 4. THE NEXT STEP RULEBOOK + PDF Editorial Creative Stage */}
      <section className="relative overflow-hidden border-b border-[var(--ns-border)] bg-[var(--ns-bg-alt)] px-4 py-20 sm:px-8 sm:py-28">
        <SectionAtmosphere texture="carbon" glow="center" horizonTop intensity="subtle" />
        <div className="relative z-10 mx-auto max-w-[1320px]">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <span className="inline-flex items-center gap-2.5 border border-ns-accent/45 bg-[#090A0E] px-4 py-1.5 font-mono-tabular text-xs font-bold uppercase tracking-[0.18em] text-white sm:text-[13px]">
                <span className="h-2 w-2 bg-ns-accent" />
                <span>{rulebook.eyebrow}</span>
              </span>
              <h2 className="mt-4 text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-[var(--ns-text-primary)] sm:text-4xl lg:text-5xl">
                {rulebook.headline}
              </h2>

              <div className="mt-8">
                <HeroIllustrationStage
                  src="/images/catalogue/lounger-creative.webp"
                  alt="NextStep creative director lounging in armchair reviewing editorial lookbook"
                  width={862}
                  height={884}
                  maxWidthClass="max-w-[290px] sm:max-w-[330px]"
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
                  <div className="ns-crimson-glass flex h-full flex-col justify-between rounded-2xl p-6 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.5)] transition hover:border-white/50 sm:p-7">
                    <div>
                      <div className="flex items-center justify-between border-b border-white/15 pb-3">
                        <span className="font-mono-tabular text-xs font-bold tracking-[0.18em] text-[#FFD1D1]">
                          {rule.code}
                        </span>
                        <span className="h-2 w-2 bg-ns-accent" />
                      </div>
                      <h3 className="mt-4 text-xl font-semibold tracking-tight text-white">
                        {rule.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#E8DCDF]">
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

      {/* 5. Interactive Comparative Operating Model + PDF Page 04 5 Departments Visual */}
      <section className="relative overflow-hidden border-b border-[var(--ns-border)] bg-[var(--ns-bg)] px-4 py-20 sm:px-8 sm:py-28">
        <SectionAtmosphere texture="dots" glow="center" horizonTop intensity="subtle" />
        <div className="relative z-10 mx-auto max-w-[1260px]">
          <Reveal className="flex flex-col justify-between gap-6 border-b border-[var(--ns-border)] pb-8 lg:flex-row lg:items-end">
            <div>
              <span className="inline-flex items-center gap-2.5 border border-ns-accent/45 bg-[#090A0E] px-4 py-1.5 font-mono-tabular text-xs font-bold uppercase tracking-[0.18em] text-white sm:text-[13px]">
                <span className="h-2 w-2 bg-ns-accent" />
                <span>Operating Model</span>
              </span>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--ns-text-primary)] sm:text-5xl">
                {data.comparison.headline}
              </h2>
            </div>

            <div className="inline-flex w-fit border border-[var(--ns-border-strong)] bg-[var(--ns-surface-elevated)] p-1">
              <button
                type="button"
                onClick={() => setCompareMode("five")}
                className={`relative h-10 px-4 text-xs font-semibold transition ${
                  compareMode === "five"
                    ? "text-ns-accent-ink"
                    : "text-[var(--ns-text-secondary)] hover:text-[var(--ns-text-primary)]"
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
                    : "text-[var(--ns-text-secondary)] hover:text-[var(--ns-text-primary)]"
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
              className={`relative flex flex-col justify-between rounded-2xl border p-6 transition-all duration-300 sm:p-7 lg:col-span-6 ${
                compareMode === "five"
                  ? "border-red-500/45 bg-red-950/20 shadow-[0_14px_34px_-16px_rgba(220,38,38,0.22)]"
                  : "border-[var(--ns-border)] bg-[var(--ns-surface)] opacity-90 hover:opacity-100"
              }`}
            >
              <div>
                <div className="flex items-center justify-between border-b border-[var(--ns-border)] pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-7 w-7 items-center justify-center border border-red-500/35 bg-red-500/15 text-red-400">
                      <XCircle className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-sm font-semibold text-[var(--ns-text-primary)]">
                      {data.comparison.leftTab}
                    </span>
                  </div>
                  <span className="font-mono-tabular text-[10px] font-semibold uppercase tracking-[0.16em] text-red-400">
                    Disconnected Handoffs
                  </span>
                </div>

                <div className="mt-5 space-y-2.5">
                  {data.comparison.fragmentedAgencies.map((item, idx) => {
                    const VIcon = vendorIcons[idx % vendorIcons.length];
                    return (
                      <div
                        key={item.name}
                        className="flex items-start justify-between gap-3 rounded-xl border border-[var(--ns-border)] bg-[var(--ns-bg-alt)] px-4 py-3"
                      >
                        <div className="flex items-start gap-3">
                          <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center border border-[var(--ns-border)] bg-[var(--ns-surface)] text-[var(--ns-text-muted)]">
                            <VIcon className="h-3.5 w-3.5" />
                          </span>
                          <div>
                            <div className="text-xs font-semibold text-[var(--ns-text-primary)]">
                              {item.name}
                            </div>
                            <p className="mt-0.5 text-[11px] leading-relaxed text-[var(--ns-text-secondary)]">
                              {item.problem}
                            </p>
                          </div>
                        </div>
                        <span className="mt-1 shrink-0 font-mono-tabular text-[10px] font-semibold text-red-400">
                          Silo 0{idx + 1}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between gap-3 rounded-xl border border-red-500/30 bg-red-950/35 px-4 py-3">
                <span className="text-xs font-semibold text-red-200">
                  {data.comparison.fragmentedCenterNote}
                </span>
                <span className="font-mono-tabular text-[10px] font-semibold uppercase tracking-wider text-red-300">
                  Gap in ownership
                </span>
              </div>
            </div>

            <TiltSpotlightCard
              accentGlow
              className="ns-crimson-glass relative flex flex-col justify-between rounded-2xl p-6 transition-all duration-300 sm:p-7 lg:col-span-6"
            >
              <div
                onMouseEnter={() => setCompareMode("one")}
                className="flex h-full flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-white/15 pb-4">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-7 w-7 items-center justify-center bg-ns-accent text-ns-accent-ink">
                        <CheckCircle2 className="h-4 w-4" />
                      </span>
                      <span className="text-sm font-semibold text-white">
                        {data.comparison.rightTab}
                      </span>
                    </div>
                    <span className="border border-white/30 bg-ns-accent px-2.5 py-0.5 font-mono-tabular text-[10px] font-semibold uppercase tracking-[0.14em] text-white">
                      Recommended
                    </span>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-1.5 border border-white/15 bg-black/50 p-2.5">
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
                    <span className="ml-auto font-mono-tabular text-[10px] font-semibold text-[#FF858D]">
                      Synced Daily
                    </span>
                  </div>

                  <div className="mt-5 space-y-3">
                    {data.comparison.unifiedPoints.map((pt, i) => (
                      <div
                        key={pt.title}
                        className="rounded-xl border border-white/15 bg-black/40 p-4 transition hover:border-ns-accent/70"
                      >
                        <div className="flex items-center justify-between">
                          <h3 className="text-sm font-semibold text-white sm:text-base">
                            {pt.title}
                          </h3>
                          <span className="font-mono-tabular text-[10px] font-semibold text-[#FF858D]">
                            0{i + 1}
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#E8DCDF]">
                          {pt.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4">
                  <span className="font-mono-tabular text-[11px] text-[#E5B8BC]">
                    1 brief · 1 accountable team
                  </span>
                  <Link
                    href="/contact"
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-white px-4 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#090A0E] transition hover:bg-ns-accent hover:text-white"
                  >
                    <span>Work with one team</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </TiltSpotlightCard>
          </div>

          {/* PDF Page 04 5-Department Showcase Visual */}
          <div className="ns-burgundy-stage mt-8 rounded-2xl p-6 text-center">
            <p className="font-display-pdf text-2xl tracking-[0.08em] text-white sm:text-3xl">
              5 Departments. Crafting Your Business — Why five teams when one can do it all?
            </p>
            <img
              src="/images/catalogue/departments-5-cards.webp"
              alt="Five integrated NextStep departments"
              width={1254}
              height={563}
              decoding="async"
              className="mx-auto mt-5 h-auto w-full max-w-[960px] object-contain"
            />
          </div>
        </div>
      </section>

      {/* 6. High-Contrast Editorial Quote Spread */}
      <section className="relative overflow-hidden bg-[var(--ns-bg-alt)] px-4 py-24 sm:px-8">
        <SectionAtmosphere texture="rings" glow="bottom-left" horizonTop intensity="subtle" />
        <Reveal className="relative z-10 mx-auto max-w-[960px] border-l-3 border-ns-accent pl-6 sm:pl-10">
          <span className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--ns-text-muted)]">
            {data.founderStatement.eyebrow}
          </span>
          <blockquote className="mt-5 text-2xl font-semibold leading-snug tracking-tight text-[var(--ns-text-primary)] sm:text-4xl">
            &ldquo;{data.founderStatement.quote}{" "}
            <span className="font-editorial font-normal italic text-ns-accent-soft">
              {data.founderStatement.highlightPhrase}
            </span>
            &rdquo;
          </blockquote>
          <div className="mt-6 font-mono-tabular text-xs text-[var(--ns-text-muted)]">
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
