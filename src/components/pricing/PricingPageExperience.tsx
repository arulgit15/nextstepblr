"use client";

import React from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  Check,
  Film,
  Globe,
  Palette,
} from "lucide-react";
import type { HomepageData, PricingPlan } from "@/types/cms";
import { PRICING_IMPORTANT_NOTES } from "@/lib/default-seed";
import { CosmicCtaSection } from "@/components/home/CosmicCtaSection";
import { SignalGridBackdrop } from "@/components/cosmic/SignalGridBackdrop";
import { SectionAtmosphere } from "@/components/cosmic/SectionAtmosphere";
import { CrimsonWaveDivider } from "@/components/cosmic/CatalogueDecorators";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { TiltSpotlightCard } from "@/components/motion/TiltSpotlightCard";

interface ParsedTierCell {
  tier: string;
  scope: string;
  price: string;
}

function parseVideographyTiers(features: string[]): ParsedTierCell[] {
  const defaults = ["Entry Level", "Mid Level", "Top Level"];
  return defaults.map((fallbackTier, idx) => {
    const raw = features[idx] || "";
    const parts = raw.split("|").map((s) => s.trim());
    if (parts.length >= 3) {
      return { tier: parts[0], scope: parts[1], price: parts[2] };
    }
    if (parts.length === 2) {
      return { tier: fallbackTier, scope: parts[0], price: parts[1] };
    }
    return { tier: fallbackTier, scope: "Custom", price: raw || "Custom" };
  });
}

const SECTION_LINKS = [
  { href: "#package-level", num: "01", label: "Package Level" },
  { href: "#important-note", num: "!", label: "Important Note" },
  { href: "#website-level", num: "02", label: "Website Level" },
  { href: "#creative-level", num: "03", label: "Creative Level" },
  { href: "#videography-level", num: "04", label: "Videography Level" },
];

export function PricingPageExperience({
  copy: _copy,
  plans,
}: {
  copy: HomepageData["pricingSection"];
  plans: PricingPlan[];
}) {
  const visiblePlans = plans.filter((p) => p.isVisible);
  const packagePlans = visiblePlans.filter((p) => p.billingType === "monthly");
  const websitePlans = visiblePlans.filter((p) => p.billingType === "website");
  const creativeItems = visiblePlans.filter((p) => p.billingType === "creative");
  const videoRows = visiblePlans.filter((p) => p.billingType === "videography");

  return (
    <div className="bg-[var(--ns-bg)]">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[var(--ns-border)] bg-[var(--ns-bg)] px-4 pt-24 pb-10 sm:px-8 lg:pt-28 lg:pb-14">
        <SignalGridBackdrop variant="grid" perspectiveFloor cornerHatch />
        <CrimsonWaveDivider placement="bottom" className="opacity-35" />

        <div className="relative z-10 mx-auto max-w-[1360px]">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2.5 border border-ns-accent/45 bg-[#090A0E] px-4 py-1.5 font-mono-tabular text-xs font-bold uppercase tracking-[0.26em] text-white shadow-[0_8px_24px_-10px_rgba(var(--ns-accent-rgb),0.55)]">
                <span className="h-2 w-2 bg-ns-accent" />
                <span>NextStep Rate Card &amp; Packages</span>
              </span>

              <h1 className="mt-5 text-4xl font-semibold leading-[1.03] tracking-[-0.035em] text-[var(--ns-text-primary)] sm:text-6xl">
                Transparent packages for{" "}
                <span className="font-editorial font-normal italic text-ns-accent-soft">
                  every growth stage.
                </span>
              </h1>

              <p className="mt-4 max-w-[58ch] text-sm leading-relaxed text-[var(--ns-text-secondary)] sm:text-base">
                Choose your monthly marketing package, website tier, creative rate-card deliverable, or full videography production level — clearly structured in INR.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#package-level"
                  className="inline-flex h-11 items-center gap-2 rounded-lg border border-ns-accent bg-ns-accent px-6 text-xs font-semibold uppercase tracking-[0.08em] text-ns-accent-ink transition hover:border-white hover:bg-white hover:text-[#090A0E]"
                >
                  <span>Explore Packages</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
                <Link
                  href="/contact"
                  className="inline-flex h-11 items-center gap-2 rounded-lg border border-[var(--ns-border-strong)] bg-[var(--ns-surface)] px-5 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--ns-text-primary)] transition hover:border-ns-accent"
                >
                  <span>Request Custom Quote</span>
                </Link>
              </div>
            </div>

            <div className="relative lg:col-span-5">
              <div className="relative mx-auto flex max-w-[440px] flex-col items-center justify-end pt-4">
                <div
                  aria-hidden="true"
                  className="font-display-pdf pointer-events-none select-none text-center text-[5.4rem] leading-none tracking-[0.18em] text-[var(--ns-text-primary)]/18 sm:text-[7rem]"
                >
                  PRICES
                </div>
                <img
                  src="/images/catalogue/mascots-device-heads.webp"
                  alt="NextStep four-discipline creative, tech, cinema camera, and analytics squad"
                  width={934}
                  height={1078}
                  decoding="async"
                  fetchPriority="high"
                  className="relative z-10 -mt-12 h-auto w-[78%] max-w-[330px] object-contain drop-shadow-[0_24px_38px_rgba(189,22,34,0.32)] sm:-mt-16"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick-Jump Sticky Navigation Bar */}
      <nav
        aria-label="Pricing sections"
        className="sticky top-[56px] z-30 border-b border-[var(--ns-border)] bg-[var(--ns-bg)]/95 backdrop-blur-md sm:top-[62px]"
      >
        <div className="mx-auto flex max-w-[1360px] items-center gap-2 overflow-x-auto px-4 py-3 sm:px-8">
          {SECTION_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-[var(--ns-border)] bg-[var(--ns-surface-elevated)] px-3.5 py-2 text-xs font-semibold text-[var(--ns-text-secondary)] transition hover:border-ns-accent hover:text-white"
            >
              <span className="font-mono-tabular text-[10px] font-bold text-ns-accent-soft">
                {item.num}
              </span>
              <span>{item.label}</span>
            </a>
          ))}
        </div>
      </nav>

      {/* 01 · Choose Your Package Level */}
      <section
        id="package-level"
        className="relative scroll-mt-32 overflow-hidden border-b border-[var(--ns-border)] bg-[var(--ns-bg-alt)] px-4 py-16 sm:px-8 sm:py-24"
      >
        <SectionAtmosphere texture="carbon" glow="top-right" horizonTop intensity="medium" />
        <div className="relative z-10 mx-auto max-w-[1360px]">
          <Reveal className="flex flex-col justify-between gap-4 border-b border-[var(--ns-border)] pb-8 lg:flex-row lg:items-end">
            <div>
              <span className="inline-flex items-center gap-2 border border-ns-accent/45 bg-[#090A0E] px-3.5 py-1 font-mono-tabular text-xs font-bold uppercase tracking-[0.2em] text-white">
                <span className="h-2 w-2 bg-ns-accent" />
                <span>01 · Choose Your Package Level</span>
              </span>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--ns-text-primary)] sm:text-5xl">
                Monthly Growth &amp; Social Retainers
              </h2>
            </div>
            <p className="max-w-[44ch] text-xs leading-relaxed text-[var(--ns-text-secondary)] sm:text-sm">
              Structured monthly execution combining social posts, video edits, WhatsApp &amp; Google Business management, websites, and ads.
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
            {packagePlans.map((plan) => (
              <TiltSpotlightCard
                key={plan.id}
                accentGlow={plan.isHighlighted}
                className={`relative flex flex-col justify-between rounded-2xl p-7 transition sm:p-8 ${
                  plan.isHighlighted
                    ? "ns-crimson-glass shadow-[0_28px_60px_-24px_rgba(var(--ns-accent-rgb),0.55)]"
                    : "ns-panel text-[var(--ns-text-primary)]"
                }`}
              >
                {plan.isHighlighted && (
                  <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-ns-accent via-white to-ns-accent" />
                )}

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3
                      className={`font-display-pdf text-2xl uppercase tracking-[0.08em] ${
                        plan.isHighlighted ? "text-white" : "text-ns-accent-soft"
                      }`}
                    >
                      {plan.name}
                    </h3>
                    {plan.badge && (
                      <span className="rounded bg-ns-accent px-2.5 py-0.5 font-mono-tabular text-[10px] font-semibold uppercase tracking-wider text-white">
                        {plan.badge}
                      </span>
                    )}
                  </div>

                  <p
                    className={`mt-2 min-h-[38px] text-xs leading-relaxed ${
                      plan.isHighlighted ? "text-[#E8DCDF]" : "text-[var(--ns-text-secondary)]"
                    }`}
                  >
                    {plan.subtitle}
                  </p>

                  <div
                    className={`mt-5 border-y py-5 ${
                      plan.isHighlighted ? "border-white/15" : "border-[var(--ns-border)]"
                    }`}
                  >
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-mono-tabular text-4xl font-bold tracking-tight text-white">
                        {plan.priceLabel}
                        {plan.pricePeriod}
                      </span>
                    </div>
                    {plan.billingNote && (
                      <p
                        className={`mt-1.5 font-mono-tabular text-[11px] ${
                          plan.isHighlighted ? "text-[#FFD1D1]" : "text-[var(--ns-text-muted)]"
                        }`}
                      >
                        {plan.billingNote}
                      </p>
                    )}
                  </div>

                  <ol className="mt-6 space-y-2.5">
                    {plan.features.map((feat, idx) => (
                      <li
                        key={feat}
                        className={`flex items-start gap-2.5 text-sm ${
                          plan.isHighlighted ? "text-[#F5F5F5]" : "text-[var(--ns-text-secondary)]"
                        }`}
                      >
                        <span
                          className={`font-mono-tabular mt-0.5 w-5 shrink-0 text-xs font-bold ${
                            plan.isHighlighted ? "text-[#FF858D]" : "text-ns-accent-soft"
                          }`}
                        >
                          {idx + 1}.
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <Link
                  href={plan.ctaHref || `/contact?plan=${encodeURIComponent(plan.name)}`}
                  className={`group mt-8 flex h-12 w-full items-center justify-center gap-2 rounded-lg text-xs font-semibold uppercase tracking-[0.08em] transition ${
                    plan.isHighlighted
                      ? "bg-white text-[#090A0E] hover:bg-ns-accent hover:text-white"
                      : "border border-[var(--ns-border-strong)] bg-[var(--ns-surface-elevated)] text-[var(--ns-text-primary)] hover:border-ns-accent hover:bg-ns-accent hover:text-white"
                  }`}
                >
                  <span>{plan.ctaLabel || `Choose ${plan.name}`}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </TiltSpotlightCard>
            ))}
          </div>

          {/* Important Note Banner (Slide 2) */}
          <div
            id="important-note"
            className="mt-10 scroll-mt-32 rounded-2xl border border-ns-accent/45 bg-[#090A0E] p-6 shadow-[0_18px_40px_-24px_rgba(189,22,34,0.45)] sm:p-8"
          >
            <div className="flex flex-wrap items-center gap-3 border-b border-white/12 pb-4">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-ns-accent text-white">
                <AlertCircle className="h-4 w-4" />
              </span>
              <span className="font-mono-tabular text-xs font-bold uppercase tracking-[0.22em] text-[#FF858D]">
                Important Note
              </span>
            </div>

            <ul className="mt-5 space-y-3">
              {PRICING_IMPORTANT_NOTES.map((note) => (
                <li
                  key={note}
                  className="flex items-start gap-3 text-sm leading-relaxed text-[#E2E5EA]"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ns-accent" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 02 · Choose Your Website Level */}
      <section
        id="website-level"
        className="relative scroll-mt-32 overflow-hidden border-b border-[var(--ns-border)] bg-[var(--ns-bg)] px-4 py-16 sm:px-8 sm:py-24"
      >
        <SectionAtmosphere texture="grid" glow="bottom-left" horizonTop intensity="medium" />
        <div className="relative z-10 mx-auto max-w-[1360px]">
          <Reveal className="flex flex-col justify-between gap-4 border-b border-[var(--ns-border)] pb-8 lg:flex-row lg:items-end">
            <div>
              <span className="inline-flex items-center gap-2 border border-ns-accent/45 bg-[#090A0E] px-3.5 py-1 font-mono-tabular text-xs font-bold uppercase tracking-[0.2em] text-white">
                <Globe className="h-3.5 w-3.5 text-ns-accent-soft" />
                <span>02 · Choose Your Website Level</span>
              </span>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--ns-text-primary)] sm:text-5xl">
                High-Converting Website Builds
              </h2>
            </div>
            <p className="max-w-[44ch] text-xs leading-relaxed text-[var(--ns-text-secondary)] sm:text-sm">
              Responsive, SSL-secured, SEO-ready websites scaled from personal brand launches up to multi-location enterprise platforms.
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
            {websitePlans.map((plan) => (
              <div
                key={plan.id}
                className={`relative flex flex-col justify-between rounded-2xl border p-6 transition ${
                  plan.isHighlighted
                    ? "ns-crimson-glass border-ns-accent shadow-[0_24px_54px_-24px_rgba(189,22,34,0.55)]"
                    : "border-[var(--ns-border)] bg-[var(--ns-surface)] hover:border-ns-accent/55"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-mono-tabular text-[10px] font-semibold uppercase tracking-wider ${
                        plan.isHighlighted
                          ? "bg-ns-accent text-white"
                          : "border border-ns-accent/35 bg-ns-accent/10 text-ns-accent-soft"
                      }`}
                    >
                      {plan.badge || "Website Tier"}
                    </span>
                    <span className="font-mono-tabular text-[10px] uppercase tracking-wider text-[var(--ns-text-muted)]">
                      Starting
                    </span>
                  </div>

                  <h3 className="mt-4 min-h-[52px] text-lg font-semibold leading-snug text-white">
                    {plan.name}
                  </h3>

                  <div
                    className={`mt-4 border-y py-4 ${
                      plan.isHighlighted ? "border-white/15" : "border-[var(--ns-border)]"
                    }`}
                  >
                    <div className="font-mono-tabular text-3xl font-bold tracking-tight text-white">
                      {plan.priceLabel}
                      {plan.pricePeriod}
                    </div>
                  </div>

                  <ul className="mt-5 space-y-2.5">
                    {plan.features.map((feat) => (
                      <li
                        key={feat}
                        className={`flex items-start gap-2 text-xs leading-relaxed ${
                          plan.isHighlighted ? "text-[#F5F5F5]" : "text-[var(--ns-text-secondary)]"
                        }`}
                      >
                        <Check
                          className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                            plan.isHighlighted ? "text-[#25D366]" : "text-ns-accent-soft"
                          }`}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={plan.ctaHref || `/contact?plan=${encodeURIComponent(plan.name)}`}
                  className={`mt-7 flex h-11 w-full items-center justify-center gap-2 rounded-lg text-xs font-semibold uppercase tracking-[0.08em] transition ${
                    plan.isHighlighted
                      ? "bg-white text-[#090A0E] hover:bg-ns-accent hover:text-white"
                      : "border border-[var(--ns-border-strong)] bg-[var(--ns-surface-elevated)] text-white hover:border-ns-accent hover:bg-ns-accent"
                  }`}
                >
                  <span>{plan.ctaLabel || "Select Website"}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 03 · Choose Your Creative Level */}
      <section
        id="creative-level"
        className="relative scroll-mt-32 overflow-hidden border-b border-[var(--ns-border)] bg-[var(--ns-bg-alt)] px-4 py-16 sm:px-8 sm:py-24"
      >
        <SectionAtmosphere texture="hatch" glow="center" horizonTop intensity="medium" />
        <div className="relative z-10 mx-auto max-w-[1360px]">
          <Reveal className="flex flex-col justify-between gap-4 border-b border-[var(--ns-border)] pb-8 lg:flex-row lg:items-end">
            <div>
              <span className="inline-flex items-center gap-2 border border-ns-accent/45 bg-[#090A0E] px-3.5 py-1 font-mono-tabular text-xs font-bold uppercase tracking-[0.2em] text-white">
                <Palette className="h-3.5 w-3.5 text-ns-accent-soft" />
                <span>03 · Choose Your Creative Level</span>
              </span>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--ns-text-primary)] sm:text-5xl">
                Design, Print &amp; Video Editing Rate Card
              </h2>
            </div>
            <p className="max-w-[44ch] text-xs leading-relaxed text-[var(--ns-text-secondary)] sm:text-sm">
              Transparent individual deliverables for logos, packaging, UI/UX screens, pitch decks, collateral, and edits.
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-3.5 md:grid-cols-2">
            {creativeItems.map((item, idx) => (
              <Link
                key={item.id}
                href={item.ctaHref || `/contact?plan=${encodeURIComponent(item.name)}`}
                className={`group flex items-center justify-between gap-4 rounded-xl border p-4 transition sm:px-6 sm:py-5 ${
                  item.isHighlighted
                    ? "ns-crimson-glass border-ns-accent"
                    : "border-[var(--ns-border)] bg-[var(--ns-surface)] hover:border-ns-accent/60 hover:bg-[#111319]"
                }`}
              >
                <div className="flex min-w-0 items-center gap-4">
                  <span className="font-mono-tabular flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#090A0E] text-xs font-bold text-ns-accent-soft">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-semibold text-white sm:text-base">
                        {item.name}
                      </span>
                      {item.badge && (
                        <span className="rounded border border-white/12 bg-white/[0.04] px-2 py-0.5 font-mono-tabular text-[9px] uppercase tracking-wider text-[#9CA3AF]">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    {item.subtitle && (
                      <p className="mt-0.5 truncate text-xs text-[var(--ns-text-muted)]">
                        {item.subtitle}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-3">
                  <div className="text-right">
                    <div className="font-mono-tabular text-sm font-bold text-white sm:text-base">
                      {item.priceLabel}
                    </div>
                    {item.pricePeriod && (
                      <div className="font-mono-tabular text-[10px] text-ns-accent-soft">
                        {item.pricePeriod}
                      </div>
                    )}
                  </div>
                  <ArrowRight className="h-4 w-4 text-[var(--ns-text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:text-ns-accent-soft" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 04 · Choose Your Videography Level */}
      <section
        id="videography-level"
        className="relative scroll-mt-32 overflow-hidden border-b border-[var(--ns-border)] bg-[var(--ns-bg)] px-4 py-16 sm:px-8 sm:py-24"
      >
        <SectionAtmosphere texture="grid" glow="top-right" horizonTop intensity="medium" />
        <div className="relative z-10 mx-auto max-w-[1360px]">
          <Reveal className="flex flex-col justify-between gap-4 border-b border-[var(--ns-border)] pb-8 lg:flex-row lg:items-end">
            <div>
              <span className="inline-flex items-center gap-2 border border-ns-accent/45 bg-[#090A0E] px-3.5 py-1 font-mono-tabular text-xs font-bold uppercase tracking-[0.2em] text-white">
                <Film className="h-3.5 w-3.5 text-ns-accent-soft" />
                <span>04 · Choose Your Videography Level</span>
              </span>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--ns-text-primary)] sm:text-5xl">
                Photoshoots, Animation, Reels &amp; Brand Films
              </h2>
            </div>
            <p className="max-w-[44ch] text-xs leading-relaxed text-[var(--ns-text-secondary)] sm:text-sm">
              Compare Entry Level, Mid Level, and Top Level production tiers across shoots, edits, and multi-day commercials.
            </p>
          </Reveal>

          {/* Desktop Tiered Matrix */}
          <div className="mt-10 hidden overflow-hidden rounded-2xl border border-[var(--ns-border)] bg-[var(--ns-surface)] lg:block">
            <div className="grid grid-cols-12 border-b border-white/12 bg-[#090A0E] px-6 py-4 font-mono-tabular text-xs font-bold uppercase tracking-[0.16em]">
              <div className="col-span-5 text-[#9CA3AF]">Production Service</div>
              <div className="col-span-2 text-center text-white">Entry Level</div>
              <div className="col-span-2 text-center text-[#FF858D]">Mid Level</div>
              <div className="col-span-2 text-center text-white">Top Level</div>
              <div className="col-span-1 text-right text-[#9CA3AF]">Action</div>
            </div>

            <div className="divide-y divide-[var(--ns-border)]">
              {videoRows.map((row) => {
                const tiers = parseVideographyTiers(row.features);
                return (
                  <div
                    key={row.id}
                    className={`grid grid-cols-12 items-center px-6 py-6 transition hover:bg-white/[0.03] ${
                      row.isHighlighted ? "bg-ns-accent/[0.06]" : ""
                    }`}
                  >
                    <div className="col-span-5 pr-4">
                      <div className="flex items-center gap-2.5">
                        <span className="text-base font-semibold text-white">
                          {row.name}
                        </span>
                        {row.badge && (
                          <span className="rounded border border-ns-accent/35 bg-ns-accent/10 px-2 py-0.5 font-mono-tabular text-[10px] font-semibold uppercase tracking-wider text-ns-accent-soft">
                            {row.badge}
                          </span>
                        )}
                      </div>
                      {row.subtitle && (
                        <p className="mt-1 text-xs text-[var(--ns-text-muted)]">
                          {row.subtitle}
                        </p>
                      )}
                    </div>

                    {tiers.map((cell, tIdx) => (
                      <div
                        key={cell.tier}
                        className={`col-span-2 rounded-xl px-3 py-2 text-center ${
                          tIdx === 1 ? "bg-ns-accent/[0.08] border border-ns-accent/25" : ""
                        }`}
                      >
                        <div className="font-mono-tabular text-[10px] font-semibold uppercase tracking-wider text-[var(--ns-text-muted)]">
                          {cell.scope}
                        </div>
                        <div className="font-mono-tabular mt-1 text-lg font-bold text-white">
                          {cell.price}
                        </div>
                      </div>
                    ))}

                    <div className="col-span-1 flex justify-end">
                      <Link
                        href={row.ctaHref || `/contact?plan=${encodeURIComponent(row.name)}`}
                        className="inline-flex h-9 items-center gap-1 rounded-lg border border-ns-accent/50 bg-[#090A0E] px-3 text-[11px] font-semibold text-white transition hover:bg-ns-accent"
                      >
                        <span>Book</span>
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Mobile Stacked Cards */}
          <div className="mt-8 space-y-4 lg:hidden">
            {videoRows.map((row) => {
              const tiers = parseVideographyTiers(row.features);
              return (
                <div
                  key={row.id}
                  className="rounded-2xl border border-[var(--ns-border)] bg-[var(--ns-surface)] p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-base font-semibold text-white">
                        {row.name}
                      </h3>
                      {row.subtitle && (
                        <p className="mt-1 text-xs text-[var(--ns-text-muted)]">
                          {row.subtitle}
                        </p>
                      )}
                    </div>
                    <Link
                      href={row.ctaHref || `/contact?plan=${encodeURIComponent(row.name)}`}
                      className="shrink-0 rounded-lg bg-ns-accent px-3 py-1.5 text-[11px] font-semibold text-white"
                    >
                      Book
                    </Link>
                  </div>

                  <div className="mt-4 grid grid-cols-3 gap-2">
                    {tiers.map((cell, tIdx) => (
                      <div
                        key={cell.tier}
                        className={`rounded-xl border p-3 text-center ${
                          tIdx === 1
                            ? "border-ns-accent/45 bg-ns-accent/10"
                            : "border-[var(--ns-border)] bg-[#090A0E]"
                        }`}
                      >
                        <div className="font-mono-tabular text-[9px] font-bold uppercase tracking-wider text-ns-accent-soft">
                          {cell.tier.replace(" Level", "")}
                        </div>
                        <div className="mt-1 text-[10px] text-[var(--ns-text-muted)]">
                          {cell.scope}
                        </div>
                        <div className="font-mono-tabular mt-1 text-sm font-bold text-white">
                          {cell.price}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CosmicCtaSection
        headline="Need a custom combination of website, creatives &amp; video?"
        subheadline="Tell us what you're launching — our Bengaluru studio will prepare a clear, transparent quote within one business day."
        ctaLabel="Request custom quote"
        ctaHref="/contact"
      />
    </div>
  );
}
