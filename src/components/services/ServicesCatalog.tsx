"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Sparkles,
  XCircle,
} from "lucide-react";
import type { ServiceCategory, ServiceItem } from "@/types/cms";
import {
  REVENUE_FORMULA_HERO,
  SERVICES_DISCIPLINES,
  type DisciplineData,
} from "@/lib/services-formula-data";
import { SignalGridBackdrop } from "@/components/cosmic/SignalGridBackdrop";
import { SectionAtmosphere } from "@/components/cosmic/SectionAtmosphere";
import { NS_EASE, Reveal } from "@/components/motion/MotionPrimitives";
import { HeroIllustrationStage } from "@/components/motion/HeroIllustrationStage";
import { DisciplineMotionVisual } from "@/components/services/DisciplineMotionVisual";
import { CosmicCtaSection } from "@/components/home/CosmicCtaSection";
import { useLeadModal } from "@/components/layout/PublicShell";

function DisciplineChapter({
  discipline,
  index,
  onBook,
}: {
  discipline: DisciplineData;
  index: number;
  onBook: (source: string) => void;
}) {
  const prefersReduced = useReducedMotion();
  const [activeSolveIdx, setActiveSolveIdx] = useState<number>(1);
  const [expandedAll, setExpandedAll] = useState<boolean>(false);

  const visibleBuilds = expandedAll
    ? discipline.builds
    : discipline.builds.slice(0, 4);
  const isAltBg = index % 2 === 0;

  return (
    <section
      id={discipline.id}
      className={`relative scroll-mt-32 overflow-hidden border-b border-black/[0.08] px-4 py-16 sm:px-8 sm:py-24 ${
        isAltBg ? "bg-[#F6F7F9]" : "bg-white"
      }`}
    >
      <SectionAtmosphere
        texture={isAltBg ? "dots" : "grid"}
        glow={isAltBg ? "top-right" : "bottom-left"}
        horizonTop
        intensity="subtle"
      />

      <div className="relative z-10 mx-auto max-w-[1360px] space-y-12">
        {/* A. Discipline Hook + Custom Animated Motion UI Card */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 border border-ns-accent/35 bg-[#090A0E] px-3.5 py-1.5 font-mono-tabular text-xs font-bold uppercase tracking-[0.18em] text-white">
                <span className="h-2 w-2 bg-[#E00000]" />
                <span>{discipline.number}</span>
              </span>
              <span className="rounded-full border border-[#C60000]/20 bg-[#FFF0F0] px-3.5 py-1 font-mono-tabular text-xs font-semibold text-[#C60000]">
                {discipline.badge}
              </span>
            </div>

            <h2 className="mt-5 text-3xl font-semibold tracking-[-0.03em] text-[#090A0E] sm:text-5xl">
              {discipline.title}
            </h2>

            <p className="mt-4 text-lg font-semibold leading-snug text-[#090A0E] sm:text-xl">
              {discipline.hook}
            </p>

            <p className="mt-3.5 max-w-[60ch] text-sm leading-relaxed text-[#454A57] sm:text-base">
              {discipline.intro}
            </p>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5">
            <DisciplineMotionVisual id={discipline.id} />
          </Reveal>
        </div>

        {/* B. Interactive 3-Stage Stepper: What [Discipline] Solves For Your Growth */}
        <div>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-xl font-semibold tracking-tight text-[#090A0E] sm:text-2xl">
              {discipline.solvesHeading}
            </h3>
            <span className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C60000]">
              Problem → Solution → Gain
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            {discipline.solves.map((stage, idx) => {
              const active = activeSolveIdx === idx;
              return (
                <button
                  key={stage.number}
                  type="button"
                  onMouseEnter={() => setActiveSolveIdx(idx)}
                  onClick={() => setActiveSolveIdx(idx)}
                  className={`flex flex-col justify-between rounded-2xl border p-6 text-left transition-all duration-300 ${
                    active
                      ? "border-[#E00000] bg-[#090A0E] text-white shadow-[0_22px_48px_-24px_rgba(9,10,14,0.45)]"
                      : "border-black/12 bg-white text-[#090A0E] hover:border-[#C60000]/50"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-current/12 pb-3.5">
                      <span
                        className={`font-mono-tabular text-xs font-bold uppercase tracking-[0.16em] ${
                          active ? "text-[#FF6B6B]" : "text-[#C60000]"
                        }`}
                      >
                        {stage.number} · {stage.label}
                      </span>
                      <span
                        className={`h-2 w-2 rounded-full ${
                          active ? "bg-[#E00000]" : "bg-black/20"
                        }`}
                      />
                    </div>
                    <p
                      className={`mt-4 text-sm leading-relaxed ${
                        active ? "text-[#E4E7EC]" : "text-[#454A57]"
                      }`}
                    >
                      {stage.text}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* C. Expandable Spring Bento Drawer: What We Build / Create / Do (All 10 Items) */}
        <div className="rounded-2xl border border-black/12 bg-white p-6 shadow-[0_18px_42px_-26px_rgba(9,10,14,0.12)] sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/10 pb-5">
            <div>
              <span className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C60000]">
                Included Scope · {discipline.builds.length} Capabilities
              </span>
              <h3 className="mt-1.5 text-xl font-semibold text-[#090A0E] sm:text-2xl">
                {discipline.buildsHeading}
              </h3>
            </div>

            <button
              type="button"
              aria-expanded={expandedAll}
              onClick={() => setExpandedAll((prev) => !prev)}
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-black/15 bg-[#090A0E] px-4 text-xs font-semibold text-white transition hover:border-[#E00000] hover:bg-[#E00000]"
            >
              <span>
                {expandedAll
                  ? "Show fewer deliverables"
                  : `View all ${discipline.builds.length} deliverables`}
              </span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-300 ${
                  expandedAll ? "rotate-180" : ""
                }`}
              />
            </button>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3.5 md:grid-cols-2">
            <AnimatePresence initial={false}>
              {visibleBuilds.map((item, bIdx) => (
                <motion.div
                  key={item.lead}
                  initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.25, ease: NS_EASE }}
                  className="group flex items-start gap-3.5 rounded-xl border border-black/[0.08] bg-[#FAFBFD] p-4 transition hover:border-[#C60000]/45 hover:bg-white"
                >
                  <span className="font-mono-tabular mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#090A0E] text-[11px] font-bold text-[#FF6B6B] transition group-hover:bg-[#E00000] group-hover:text-white">
                    {String(bIdx + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0 text-sm leading-relaxed">
                    <span className="font-semibold text-[#090A0E]">
                      {item.lead}
                    </span>{" "}
                    <span className="text-[#454A57]">{item.detail}</span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {!expandedAll && (
            <div className="mt-5 text-center">
              <button
                type="button"
                onClick={() => setExpandedAll(true)}
                className="inline-flex items-center gap-1.5 font-mono-tabular text-xs font-semibold text-[#C60000] transition hover:text-[#090A0E]"
              >
                <span>
                  + Expand remaining {discipline.builds.length - 4}{" "}
                  capabilities for {discipline.badge}
                </span>
              </button>
            </div>
          )}
        </div>

        {/* D. Split Comparison Contrast Matrix: Traditional vs. Next Step Approach */}
        <div>
          <h3 className="mb-5 font-mono-tabular text-xs font-bold uppercase tracking-[0.18em] text-[#090A0E] sm:text-sm">
            {discipline.comparisonHeading}
          </h3>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
            {/* Traditional Agencies */}
            <div className="flex flex-col justify-between rounded-2xl border border-red-600/25 bg-[#FFF8F8] p-6 sm:p-7 lg:col-span-6">
              <div>
                <div className="flex items-center justify-between border-b border-red-600/15 pb-4">
                  <span className="flex items-center gap-2.5 text-base font-semibold text-[#090A0E]">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-red-100 text-red-700">
                      <XCircle className="h-4 w-4" />
                    </span>
                    {discipline.traditionalTitle}
                  </span>
                  <span className="font-mono-tabular text-[10px] font-semibold uppercase tracking-wider text-red-700">
                    Old Playbook
                  </span>
                </div>

                <ul className="mt-5 space-y-3">
                  {discipline.traditionalPoints.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#3B404C]"
                    >
                      <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* The Next Step Approach */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#E00000] bg-[#090A0E] p-6 text-white shadow-[0_24px_54px_-24px_rgba(9,10,14,0.45)] sm:p-7 lg:col-span-6">
              <div>
                <div className="flex items-center justify-between border-b border-white/12 pb-4">
                  <span className="flex items-center gap-2.5 text-base font-semibold text-white">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#E00000] text-white">
                      <CheckCircle2 className="h-4 w-4" />
                    </span>
                    {discipline.nextStepTitle}
                  </span>
                  <span className="rounded bg-[#E00000] px-2.5 py-0.5 font-mono-tabular text-[10px] font-semibold uppercase tracking-wider text-white">
                    Built for Revenue
                  </span>
                </div>

                <ul className="mt-5 space-y-3">
                  {discipline.nextStepPoints.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#E4E7EC]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#25D366]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/12 pt-4">
                <span className="font-mono-tabular text-[11px] text-[#D4D6DA]">
                  {discipline.badge}
                </span>
                <button
                  type="button"
                  onClick={() => onBook(`services_${discipline.id}`)}
                  className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#E00000] px-4 text-xs font-semibold text-white transition hover:bg-white hover:text-[#090A0E]"
                >
                  <span>Build this with NextStep</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServicesCatalog({
  categories: _categories,
  services: _services,
  industriesCount: _industriesCount,
  locationText: _locationText,
}: {
  categories: ServiceCategory[];
  services: ServiceItem[];
  industriesCount: number;
  locationText: string;
}) {
  const { openLeadModal } = useLeadModal();
  const [activeDiscipline, setActiveDiscipline] = useState<string>(
    SERVICES_DISCIPLINES[0].id
  );

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveDiscipline(entry.target.id);
          }
        }
      },
      { rootMargin: "-140px 0px -60% 0px", threshold: 0.05 }
    );

    for (const d of SERVICES_DISCIPLINES) {
      const el = document.getElementById(d.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <div className="overflow-x-clip bg-[var(--ns-bg)]">
      {/* 1. THE REVENUE FORMULA — Hero Header */}
      <section className="relative overflow-hidden border-b border-black/10 bg-white px-4 pt-24 pb-12 sm:px-8 lg:pt-28 lg:pb-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_78%_35%,rgba(224,0,0,0.08),rgba(255,255,255,0.98)_65%)]"
        />
        <SignalGridBackdrop variant="grid" />

        <div className="relative z-10 mx-auto max-w-[1360px]">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E00000]/15 bg-[#FFF0F0] px-4 py-1.5 font-mono-tabular text-xs font-bold uppercase tracking-[0.16em] text-[#C60000]">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#E00000]" />
                <span>{REVENUE_FORMULA_HERO.eyebrow}</span>
              </div>

              <h1 className="mt-5 text-4xl font-semibold leading-[1.03] tracking-[-0.035em] text-[#090A0E] sm:text-6xl lg:text-[4.2rem]">
                {REVENUE_FORMULA_HERO.headlinePrefix}{" "}
                <span className="relative inline-block font-editorial font-normal italic text-[#D40000]">
                  {REVENUE_FORMULA_HERO.headlineAccent}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 260 16"
                    fill="none"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute -bottom-1.5 left-0 h-3 w-full"
                  >
                    <path
                      d="M3 11.5C68 3.5 184 2.5 257 9.5"
                      stroke="#E00000"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>

              <div className="mt-5 max-w-[60ch] space-y-3 text-sm leading-relaxed text-[#454A57] sm:text-base">
                {REVENUE_FORMULA_HERO.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              <p className="mt-4 inline-flex items-center gap-2 border-l-3 border-[#E00000] pl-3.5 text-base font-semibold text-[#090A0E] sm:text-lg">
                {REVENUE_FORMULA_HERO.kicker}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href="#web-ai"
                  className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#E00000] px-6 text-xs font-semibold uppercase tracking-[0.08em] text-white transition hover:bg-[#090A0E]"
                >
                  <span>Explore the 4 systems</span>
                  <ArrowDown className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => openLeadModal("services_revenue_formula")}
                  className="inline-flex h-11 items-center gap-2 rounded-lg border border-black/15 bg-white px-6 text-xs font-semibold uppercase tracking-[0.08em] text-[#090A0E] transition hover:border-[#C60000] hover:text-[#C60000]"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#C60000]" />
                  <span>Request free audit</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-4">
              <HeroIllustrationStage
                src="/images/services-ecosystem-character.webp"
                alt="Connected performance marketing, creative video, and growth systems"
                width={664}
                height={380}
                maxWidthClass="max-w-[290px] sm:max-w-[320px]"
                topBadge={{
                  icon: "sparkles",
                  eyebrow: "4 Core Systems",
                  label: "Attention → Cash Flow",
                }}
                bottomBadge={{ label: "Revenue First" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Sticky Interactive 4-Pillar Command Dock */}
      <nav
        aria-label="Service disciplines"
        className="sticky top-[56px] z-30 border-b border-black/10 bg-white/95 backdrop-blur-md sm:top-[62px]"
      >
        <div className="mx-auto flex max-w-[1360px] items-center gap-2 overflow-x-auto px-4 py-3 sm:px-8">
          {SERVICES_DISCIPLINES.map((d) => {
            const active = activeDiscipline === d.id;
            return (
              <a
                key={d.id}
                href={`#${d.id}`}
                onClick={() => setActiveDiscipline(d.id)}
                className={`relative shrink-0 rounded-lg px-3.5 py-2 text-xs font-semibold transition sm:px-4 ${
                  active
                    ? "text-white"
                    : "border border-black/10 bg-[#F6F7F9] text-[#2E323B] hover:border-[#C60000]/40 hover:text-[#090A0E]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="service-dock-pill"
                    transition={{ duration: 0.25, ease: NS_EASE }}
                    className="absolute inset-0 rounded-lg bg-[#090A0E]"
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  <span
                    className={`font-mono-tabular text-[10px] ${
                      active ? "text-[#FF6B6B]" : "text-[#C60000]"
                    }`}
                  >
                    {d.number}
                  </span>
                  <span>{d.tabLabel}</span>
                </span>
              </a>
            );
          })}
        </div>
      </nav>

      {/* 3. All 4 Complete Interactive Service Chapters */}
      {SERVICES_DISCIPLINES.map((discipline, idx) => (
        <DisciplineChapter
          key={discipline.id}
          discipline={discipline}
          index={idx}
          onBook={(src) => openLeadModal(src)}
        />
      ))}

      {/* 4. Bottom Audit CTA */}
      <CosmicCtaSection
        headline="Turn your attention into consistent enquiries"
        subheadline="Tell us about your website, visuals, social presence, or positioning — we'll map the right growth plan within one business day."
        ctaLabel="Book a strategy call"
        ctaHref="/contact"
      />
    </div>
  );
}
