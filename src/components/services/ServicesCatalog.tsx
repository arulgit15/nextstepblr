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
  type DisciplineId,
} from "@/lib/services-formula-data";
import { SignalGridBackdrop } from "@/components/cosmic/SignalGridBackdrop";
import { SectionAtmosphere } from "@/components/cosmic/SectionAtmosphere";
import {
  ApertureRadarGauge,
  CircuitCornerTraces,
  NotchedSceneFrame,
} from "@/components/cosmic/CatalogueDecorators";
import { NS_EASE, Reveal } from "@/components/motion/MotionPrimitives";
import { HeroIllustrationStage } from "@/components/motion/HeroIllustrationStage";
import { DisciplineMotionVisual } from "@/components/services/DisciplineMotionVisual";
import { CosmicCtaSection } from "@/components/home/CosmicCtaSection";
import { useLeadModal } from "@/components/layout/PublicShell";

const DISCIPLINE_SCENES: Record<
  DisciplineId,
  { src: string; alt: string; eyebrow: string; title: string }
> = {
  "web-ai": {
    src: "/images/catalogue/scene-web-dev.webp",
    alt: "Web developer in red-lit studio monitoring live traffic and conversion curve",
    eyebrow: "01 · Web & AI Engineering",
    title: "Conversion-engineered websites & live search growth",
  },
  "graphic-design": {
    src: "/images/catalogue/scene-graphic-design.webp",
    alt: "Graphic designer illustrating brand campaign visuals on pen display tablet under crimson light",
    eyebrow: "02 · Visual Identity & Creative Design",
    title: "Custom brand identity & scroll-stopping ad systems",
  },
  "social-media": {
    src: "/images/catalogue/scene-social-couch.webp",
    alt: "Social strategist in crimson studio pointing toward live search & reel content",
    eyebrow: "03 · Social Media Strategy & Growth",
    title: "Reels, shoots & managed multi-channel pipelines",
  },
  "content-writing": {
    src: "/images/catalogue/scene-content-night.webp",
    alt: "Content strategist writing persuasive brand copy and SEO narratives under studio lighting",
    eyebrow: "04 · Content Strategy & Copywriting",
    title: "Persuasive website copy, SEO blogs & campaign storytelling",
  },
  "videography-photography": {
    src: "/images/catalogue/scene-video-studio.webp",
    alt: "Production team capturing commercial photography and brand reels in crimson lighting",
    eyebrow: "05 · Visual Production & Storytelling",
    title: "Commercial product shoots, brand films & retention reels",
  },
  "personal-branding": {
    src: "/images/services/scene-personal-branding.webp",
    alt: "Founder in crimson studio key lighting with broadcast microphone and cinema camera optics",
    eyebrow: "06 · Personal Brand Strategy & Growth",
    title: "Founder positioning, thought leadership & inbound trust",
  },
  "brand-strategy": {
    src: "/images/services/scene-brand-strategy.webp",
    alt: "Brand strategist minimalist obsidian desk with glowing crimson positioning prism and texture swatches",
    eyebrow: "07 · Brand Strategy & Positioning",
    title: "Positioning, editorial messaging & market launch systems",
  },
};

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
  const scene = DISCIPLINE_SCENES[discipline.id];

  return (
    <section
      id={discipline.id}
      className={`relative scroll-mt-32 overflow-hidden border-b border-[var(--ns-border)] px-4 py-16 sm:px-8 sm:py-24 ${
        isAltBg ? "bg-[var(--ns-bg-alt)]" : "bg-[var(--ns-bg)]"
      }`}
    >
      <SectionAtmosphere
        texture={isAltBg ? "hatch" : "grid"}
        glow={isAltBg ? "top-right" : "bottom-left"}
        horizonTop
        intensity="medium"
      />
      <CircuitCornerTraces position={isAltBg ? "bottom-right" : "top-right"} />

      <div className="relative z-10 mx-auto max-w-[1360px] space-y-12">
        {/* A. Discipline Hook + Crimson L-Notched Studio Scene from PDF */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <Reveal className="relative lg:col-span-7">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-10 -left-8 opacity-45 text-[var(--ns-text-primary)]"
            >
              <ApertureRadarGauge className="h-32 w-32" />
            </div>

            <div className="relative flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 border border-ns-accent/45 bg-[#090A0E] px-3.5 py-1.5 font-mono-tabular text-xs font-bold uppercase tracking-[0.18em] text-white">
                <span className="h-2 w-2 bg-ns-accent" />
                <span>{discipline.number}</span>
              </span>
              <span className="rounded-full border border-ns-accent/35 bg-[var(--ns-badge-bg)] px-3.5 py-1 font-mono-tabular text-xs font-semibold text-[var(--ns-badge-text)]">
                {discipline.badge}
              </span>
            </div>

            <h2 className="relative mt-5 text-3xl font-semibold tracking-[-0.03em] text-[var(--ns-text-primary)] sm:text-5xl">
              {discipline.title}
            </h2>

            <p className="mt-4 text-lg font-semibold leading-snug text-[var(--ns-text-primary)] sm:text-xl">
              {discipline.hook}
            </p>

            <p className="mt-3.5 max-w-[60ch] text-sm leading-relaxed text-[var(--ns-text-secondary)] sm:text-base">
              {discipline.intro}
            </p>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5">
            <NotchedSceneFrame
              src={scene.src}
              alt={scene.alt}
              eyebrow={scene.eyebrow}
              title={scene.title}
            />
          </Reveal>
        </div>

        {/* B. Interactive 3-Stage Stepper: What [Discipline] Solves For Your Growth */}
        <div>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-xl font-semibold tracking-tight text-[var(--ns-text-primary)] sm:text-2xl">
              {discipline.solvesHeading}
            </h3>
            <span className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.16em] text-ns-accent-soft">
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
                      ? "ns-crimson-glass shadow-[0_22px_48px_-24px_rgba(var(--ns-accent-rgb),0.45)]"
                      : "border-[var(--ns-border)] bg-[var(--ns-surface)] text-[var(--ns-text-primary)] hover:border-ns-accent/55"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-current/12 pb-3.5">
                      <span
                        className={`font-mono-tabular text-xs font-bold uppercase tracking-[0.16em] ${
                          active ? "text-[#FFD1D1]" : "text-ns-accent-soft"
                        }`}
                      >
                        {stage.number} · {stage.label}
                      </span>
                      <span
                        className={`h-2 w-2 rounded-full ${
                          active ? "bg-white" : "bg-[var(--ns-border-strong)]"
                        }`}
                      />
                    </div>
                    <p
                      className={`mt-4 text-sm leading-relaxed ${
                        active ? "text-[#F5F5F5]" : "text-[var(--ns-text-secondary)]"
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

        {/* C. Expandable Scope + Interactive Live Telemetry Card */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-[var(--ns-border)] bg-[var(--ns-surface)] p-6 shadow-[0_18px_42px_-26px_rgba(0,0,0,0.45)] sm:p-8 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--ns-border)] pb-5">
              <div>
                <span className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.18em] text-ns-accent-soft">
                  Included Scope · {discipline.builds.length} Capabilities
                </span>
                <h3 className="mt-1.5 text-xl font-semibold text-[var(--ns-text-primary)] sm:text-2xl">
                  {discipline.buildsHeading}
                </h3>
              </div>

              <button
                type="button"
                aria-expanded={expandedAll}
                onClick={() => setExpandedAll((prev) => !prev)}
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-ns-accent/40 bg-[#090A0E] px-4 text-xs font-semibold text-white transition hover:border-ns-accent hover:bg-ns-accent"
              >
                <span>
                  {expandedAll
                    ? "Show fewer"
                    : `View all ${discipline.builds.length}`}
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
                    className="group flex items-start gap-3.5 rounded-xl border border-[var(--ns-border)] bg-[var(--ns-bg-alt)] p-4 transition hover:border-ns-accent/55"
                  >
                    <span className="font-mono-tabular mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#090A0E] text-[11px] font-bold text-[#FF858D] transition group-hover:bg-ns-accent group-hover:text-white">
                      {String(bIdx + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0 text-sm leading-relaxed">
                      <span className="font-semibold text-[var(--ns-text-primary)]">
                        {item.lead}
                      </span>{" "}
                      <span className="text-[var(--ns-text-secondary)]">{item.detail}</span>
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
                  className="inline-flex items-center gap-1.5 font-mono-tabular text-xs font-semibold text-ns-accent-soft transition hover:text-[var(--ns-text-primary)]"
                >
                  <span>
                    + Expand remaining {discipline.builds.length - 4} capabilities
                  </span>
                </button>
              </div>
            )}
          </div>

          <div className="lg:col-span-4">
            <DisciplineMotionVisual id={discipline.id} />
          </div>
        </div>

        {/* D. Split Comparison Contrast Matrix: Traditional vs. Next Step Approach */}
        <div>
          <h3 className="mb-5 font-mono-tabular text-xs font-bold uppercase tracking-[0.18em] text-[var(--ns-text-primary)] sm:text-sm">
            {discipline.comparisonHeading}
          </h3>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
            {/* Traditional Agencies */}
            <div className="flex flex-col justify-between rounded-2xl border border-red-500/25 bg-red-950/15 p-6 sm:p-7 lg:col-span-6">
              <div>
                <div className="flex items-center justify-between border-b border-red-500/20 pb-4">
                  <span className="flex items-center gap-2.5 text-base font-semibold text-[var(--ns-text-primary)]">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-red-500/20 text-red-400">
                      <XCircle className="h-4 w-4" />
                    </span>
                    {discipline.traditionalTitle}
                  </span>
                  <span className="font-mono-tabular text-[10px] font-semibold uppercase tracking-wider text-red-400">
                    Old Playbook
                  </span>
                </div>

                <ul className="mt-5 space-y-3">
                  {discipline.traditionalPoints.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[var(--ns-text-secondary)]"
                    >
                      <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-500" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* The Next Step Approach */}
            <div className="ns-crimson-glass flex flex-col justify-between rounded-2xl p-6 shadow-[0_24px_54px_-24px_rgba(var(--ns-accent-rgb),0.45)] sm:p-7 lg:col-span-6">
              <div>
                <div className="flex items-center justify-between border-b border-white/15 pb-4">
                  <span className="flex items-center gap-2.5 text-base font-semibold text-white">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-ns-accent text-white">
                      <CheckCircle2 className="h-4 w-4" />
                    </span>
                    {discipline.nextStepTitle}
                  </span>
                  <span className="rounded bg-ns-accent px-2.5 py-0.5 font-mono-tabular text-[10px] font-semibold uppercase tracking-wider text-white">
                    Built for Revenue
                  </span>
                </div>

                <ul className="mt-5 space-y-3">
                  {discipline.nextStepPoints.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#F5F5F5]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#25D366]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4">
                <span className="font-mono-tabular text-[11px] text-[#E5B8BC]">
                  {discipline.badge}
                </span>
                <button
                  type="button"
                  onClick={() => onBook(`services_${discipline.id}`)}
                  className="inline-flex h-10 items-center gap-2 rounded-lg bg-white px-4 text-xs font-semibold text-[#090A0E] transition hover:bg-ns-accent hover:text-white"
                >
                  <span>Build this with NextStep</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          {discipline.belief && (
            <div className="mt-6 rounded-2xl border border-ns-accent/45 bg-[#090A0E] px-6 py-4 text-center shadow-[0_14px_34px_-18px_rgba(189,22,34,0.45)]">
              <p className="font-mono-tabular text-xs font-bold uppercase tracking-[0.16em] text-[#FF858D] sm:text-sm">
                {discipline.belief}
              </p>
            </div>
          )}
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
      {/* 1. THE REVENUE FORMULA — PDF Obsidian Crimson Hero + Production Crew */}
      <section className="relative overflow-hidden border-b border-[var(--ns-border)] bg-[var(--ns-bg)] px-4 pt-24 pb-12 sm:px-8 lg:pt-28 lg:pb-14">
        <SignalGridBackdrop variant="grid" perspectiveFloor cornerHatch />

        <div className="relative z-10 mx-auto max-w-[1360px]">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-ns-accent/35 bg-[var(--ns-badge-bg)] px-4 py-1.5 font-mono-tabular text-xs font-bold uppercase tracking-[0.16em] text-[var(--ns-badge-text)]">
                <span className="h-2 w-2 animate-pulse rounded-full bg-ns-accent" />
                <span>{REVENUE_FORMULA_HERO.eyebrow}</span>
              </div>

              <h1 className="mt-5 text-4xl font-semibold leading-[1.03] tracking-[-0.035em] text-[var(--ns-text-primary)] sm:text-6xl lg:text-[4.2rem]">
                {REVENUE_FORMULA_HERO.headlinePrefix}{" "}
                <span className="relative inline-block font-editorial font-normal italic text-ns-accent-soft">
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
                      stroke="rgb(var(--ns-accent-rgb))"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>

              <div className="mt-5 max-w-[60ch] space-y-3 text-sm leading-relaxed text-[var(--ns-text-secondary)] sm:text-base">
                {REVENUE_FORMULA_HERO.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              <p className="mt-4 inline-flex items-center gap-2 border-l-3 border-ns-accent pl-3.5 text-base font-semibold text-[var(--ns-text-primary)] sm:text-lg">
                {REVENUE_FORMULA_HERO.kicker}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href="#web-ai"
                  className="inline-flex h-11 items-center gap-2 rounded-lg bg-ns-accent px-6 text-xs font-semibold uppercase tracking-[0.08em] text-white transition hover:bg-white hover:text-[#090A0E]"
                >
                  <span>Explore all 7 systems</span>
                  <ArrowDown className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => openLeadModal("services_revenue_formula")}
                  className="inline-flex h-11 items-center gap-2 rounded-lg border border-[var(--ns-border-strong)] bg-[var(--ns-surface)] px-6 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--ns-text-primary)] transition hover:border-ns-accent hover:text-ns-accent-soft"
                >
                  <Sparkles className="h-3.5 w-3.5 text-ns-accent-soft" />
                  <span>Request free audit</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <HeroIllustrationStage
                src="/images/services/hero-revenue-engine.webp"
                alt="NextStep strategist at an obsidian command desk with glowing crimson growth curves and UI panels"
                width={1152}
                height={864}
                maxWidthClass="max-w-[380px] sm:max-w-[440px]"
                topBadge={{
                  icon: "sparkles",
                  eyebrow: "7 Core Systems",
                  label: "Attention → Cash Flow",
                }}
                bottomBadge={{ label: "Strategy · Creative · Web & Media" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Sticky Interactive 4-Pillar Command Dock */}
      <nav
        aria-label="Service disciplines"
        className="sticky top-[56px] z-30 border-b border-[var(--ns-border)] bg-[var(--ns-bg)]/95 backdrop-blur-md sm:top-[62px]"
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
                    : "border border-[var(--ns-border)] bg-[var(--ns-surface-elevated)] text-[var(--ns-text-secondary)] hover:border-ns-accent/55 hover:text-[var(--ns-text-primary)]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="service-dock-pill"
                    transition={{ duration: 0.25, ease: NS_EASE }}
                    className="absolute inset-0 rounded-lg bg-ns-accent"
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  <span
                    className={`font-mono-tabular text-[10px] ${
                      active ? "text-[#FFD1D1]" : "text-ns-accent-soft"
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

      {/* 3. All 4 Complete Interactive Service Chapters + Section Pricing */}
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
