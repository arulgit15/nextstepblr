"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Check,
  ExternalLink,
  Layers,
  Quote,
  Target,
  Wrench,
} from "lucide-react";
import type { PortfolioCategory, PortfolioProject } from "@/types/cms";
import { SignalGridBackdrop } from "@/components/cosmic/SignalGridBackdrop";
import { SectionAtmosphere } from "@/components/cosmic/SectionAtmosphere";
import { CornerDiagonalHatch } from "@/components/cosmic/CatalogueDecorators";
import { NS_EASE, Reveal } from "@/components/motion/MotionPrimitives";
import { TiltSpotlightCard } from "@/components/motion/TiltSpotlightCard";
import { CosmicCtaSection } from "@/components/home/CosmicCtaSection";

interface CaseStudyNarrative {
  sector: string;
  challenge: string;
  solution: string;
  fallbackImpact: string;
}

const PROJECT_CASE_DETAILS: Record<string, CaseStudyNarrative> = {
  "velaash-ecommerce": {
    sector: "D2C E-Commerce",
    challenge:
      "Unify two distinct product lines — contemporary men's & women's apparel alongside traditional pooja and brass essentials — in one fast, trustworthy mobile storefront.",
    solution:
      "Engineered a clean e-commerce storefront with structured collection navigation, scannable product cards, and SEO-ready category architecture.",
    fallbackImpact:
      "Mobile-first D2C storefront uniting apparel & traditional pooja essentials",
  },
  "your-choice-properties": {
    sector: "Real Estate",
    challenge:
      "Present multiple DTCP-approved residential plots, gated communities, and custom villas across Namakkal and Paramathi Velur so buyers can compare options quickly.",
    solution:
      "Designed a high-trust real estate portal with clear project cards, local SEO foundations, and friction-free buyer enquiry flows.",
    fallbackImpact:
      "DTCP layout showcase & direct buyer enquiry funnel across Namakkal",
  },
  "vizhitn-civic-platform": {
    sector: "Civic Technology",
    challenge:
      "Give Tamil Nadu citizens an accessible, dependable web platform to report local civic issues, follow alerts, and track updates across languages.",
    solution:
      "Built a full-stack bilingual Tamil and English platform with structured complaint flows, live local alert feeds, and responsive citizen dashboards.",
    fallbackImpact:
      "Bilingual Tamil & English civic reporting & live alert platform",
  },
};

const DELIVERY_STEPS = [
  {
    step: "01",
    title: "Discovery & Architecture",
    desc: "We audit your audience, user journey, and conversion bottlenecks before writing a line of code.",
  },
  {
    step: "02",
    title: "Custom Design & Build",
    desc: "Bespoke UI, fast full-stack engineering, and mobile-first responsiveness tailored to your brand.",
  },
  {
    step: "03",
    title: "Launch & Growth Support",
    desc: "Technical SEO, analytics tracking, and ongoing creative or performance retainers to scale results.",
  },
];

export function WorkShowcase({
  categories,
  projects,
}: {
  categories: PortfolioCategory[];
  projects: PortfolioProject[];
}) {
  const clientLogos = useMemo(
    () => Array.from(new Set(projects.map((p) => p.clientName).filter(Boolean))),
    [projects]
  );
  const visibleCategories = useMemo(
    () =>
      categories.filter((c) => projects.some((p) => p.categoryId === c.id)),
    [categories, projects]
  );
  const [selectedCat, setSelectedCat] = useState<string>("all");
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [slideIndex, setSlideIndex] = useState(0);

  const filtered = useMemo(() => {
    if (selectedCat === "all") return projects;
    return projects.filter((p) => p.categoryId === selectedCat);
  }, [projects, selectedCat]);

  const safeIndex = activeIndex >= filtered.length ? 0 : activeIndex;
  const activeProject = filtered[safeIndex];
  const activeNarrative = activeProject
    ? PROJECT_CASE_DETAILS[activeProject.slug]
    : undefined;

  function selectCategory(catId: string) {
    setSelectedCat(catId);
    setDirection(1);
    setActiveIndex(0);
    setSlideIndex(0);
  }

  function stepProject(delta: number) {
    if (filtered.length === 0) return;
    setDirection(delta >= 0 ? 1 : -1);
    setSlideIndex(0);
    setActiveIndex((prev) => (prev + delta + filtered.length) % filtered.length);
  }

  return (
    <div className="bg-[var(--ns-bg)]">
      {/* PDF Page 14 Portfolio Showcase Hero + Mascot Squad */}
      <section className="relative overflow-hidden border-b border-[var(--ns-border)] bg-[var(--ns-bg)] px-4 pt-24 pb-10 sm:px-8 lg:pt-28 lg:pb-12">
        <SignalGridBackdrop variant="grid" perspectiveFloor cornerHatch />
        <CornerDiagonalHatch position="bottom-left" className="opacity-55" />

        <div className="relative z-10 mx-auto max-w-[1360px]">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 border border-ns-accent/45 bg-[#090A0E] px-3.5 py-1 font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.24em] text-[#FF858D]">
                <span className="h-2 w-2 bg-ns-accent" />
                <span>Our Portfolio · Recent Client Work</span>
              </span>
              <h1 className="mt-4 text-5xl font-semibold leading-[1.02] tracking-[-0.035em] text-[var(--ns-text-primary)] sm:text-6xl lg:text-[4.35rem]">
                Live websites and platforms{" "}
                <span className="font-editorial font-normal italic text-ns-accent-soft">
                  built for real businesses
                </span>
              </h1>
              <p className="mt-5 max-w-[58ch] text-sm leading-relaxed text-[var(--ns-text-secondary)] sm:text-base">
                Explore live client launches across e-commerce, real estate, and
                civic technology engineered by NextStep.
              </p>
              <a
                href="#case-studies"
                className="mt-7 inline-flex h-11 items-center gap-2 rounded-lg border border-ns-accent bg-ns-accent px-6 text-xs font-semibold uppercase tracking-[0.08em] text-ns-accent-ink transition hover:border-white hover:bg-white hover:text-[#090A0E]"
              >
                <span>Browse client launches</span>
                <ArrowDown className="h-3.5 w-3.5" />
              </a>
            </div>
            <div className="relative lg:col-span-5">
              <div className="relative mx-auto flex max-w-[440px] flex-col items-center justify-end">
                <div
                  aria-hidden="true"
                  className="font-display-pdf pointer-events-none select-none text-center text-[4.5rem] leading-none tracking-[0.16em] text-[var(--ns-text-primary)]/16 sm:text-[6.25rem]"
                >
                  PORTFOLIO
                </div>
                <img
                  src="/images/catalogue/mascots-device-heads.webp"
                  alt="NextStep four-discipline creative, engineering, cinema camera, and analytics squad"
                  width={934}
                  height={1078}
                  decoding="async"
                  fetchPriority="high"
                  className="relative z-10 -mt-10 h-auto w-[78%] max-w-[330px] object-contain drop-shadow-[0_24px_40px_rgba(189,22,34,0.34)] sm:-mt-14"
                />
              </div>
            </div>
          </div>

          {clientLogos.length > 0 && (
            <div className="mt-9 border-t border-[var(--ns-border)] pt-5">
              <div className="flex flex-wrap items-center gap-x-10 gap-y-3">
                <span className="font-mono-tabular text-[10px] uppercase tracking-[0.2em] text-[var(--ns-text-muted)]">
                  Partner brands:
                </span>
                {clientLogos.map((logo) => (
                  <span
                    key={logo}
                    className="text-xs font-semibold uppercase tracking-wider text-[var(--ns-text-secondary)] transition hover:text-ns-accent-soft"
                  >
                    {logo}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* All Launches Overview + Deep-Dive Case Study Stage */}
      <section
        id="case-studies"
        className="relative overflow-hidden border-b border-[var(--ns-border)] bg-[var(--ns-bg-alt)] px-4 py-16 sm:px-8 sm:py-24"
      >
        <SectionAtmosphere texture="carbon" glow="top-right" horizonTop intensity="medium" />
        <div className="relative z-10 mx-auto max-w-[1360px]">
          <Reveal className="flex flex-col justify-between gap-6 border-b border-[var(--ns-border)] pb-8 lg:flex-row lg:items-end">
            <div>
              <div className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.22em] text-ns-accent-soft">
                Selected Client Launches
              </div>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--ns-text-primary)] sm:text-5xl">
                Live launches built by our studio.
              </h2>
              <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-[var(--ns-text-secondary)]">
                Click any client launch below to inspect the problem we solved, what we engineered, and the live website.
              </p>
            </div>

            {/* Category Filters (only show categories with published projects) */}
            {visibleCategories.length > 1 && (
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => selectCategory("all")}
                  className={`h-9 rounded-lg border px-4 text-xs font-semibold transition ${
                    selectedCat === "all"
                      ? "border-ns-accent bg-ns-accent text-ns-accent-ink"
                      : "border-[var(--ns-border)] bg-[var(--ns-surface)] text-[var(--ns-text-secondary)] hover:border-ns-accent/55 hover:text-[var(--ns-text-primary)]"
                  }`}
                >
                  All work ({projects.length})
                </button>
                {visibleCategories.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => selectCategory(c.id)}
                    className={`h-9 rounded-lg border px-4 text-xs font-semibold transition ${
                      selectedCat === c.id
                        ? "border-ns-accent bg-ns-accent text-ns-accent-ink"
                        : "border-[var(--ns-border)] bg-[var(--ns-surface)] text-[var(--ns-text-secondary)] hover:border-ns-accent/55 hover:text-[var(--ns-text-primary)]"
                    }`}
                  >
                    {c.name}
                  </button>
                ))}
              </div>
            )}
          </Reveal>

          {/* 3-Column Scannable Client Grid */}
          {filtered.length > 0 && (
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              {filtered.map((p, idx) => {
                const narrative = PROJECT_CASE_DETAILS[p.slug];
                const isSelected = idx === safeIndex;
                return (
                  <div
                    key={p.id}
                    className={`group flex flex-col justify-between overflow-hidden rounded-2xl border transition ${
                      isSelected
                        ? "border-ns-accent bg-[var(--ns-surface)] shadow-[0_18px_40px_-20px_rgba(189,22,34,0.65)]"
                        : "border-[var(--ns-border)] bg-[var(--ns-surface)]/80 hover:border-ns-accent/55"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setDirection(idx >= safeIndex ? 1 : -1);
                        setActiveIndex(idx);
                        setSlideIndex(0);
                      }}
                      className="block w-full text-left"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--ns-border)] bg-[#090A0E]">
                        <img
                          src={p.images[0] || "/images/client-velaash.webp"}
                          alt={`${p.title} website preview`}
                          className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                        />
                        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/90 via-black/45 to-transparent px-4 py-2.5">
                          <span className="font-mono-tabular text-[10px] font-semibold uppercase tracking-wider text-[#FF858D]">
                            0{idx + 1} · {narrative?.sector || p.categoryName || "Web Launch"}
                          </span>
                          <span
                            className={`rounded-full px-2 py-0.5 font-mono-tabular text-[9px] font-semibold uppercase tracking-wider ${
                              isSelected
                                ? "bg-ns-accent text-white"
                                : "bg-black/75 text-[#D4D6DA]"
                            }`}
                          >
                            {isSelected ? "Inspecting" : "View brief"}
                          </span>
                        </div>
                      </div>

                      <div className="p-5">
                        <h3 className="text-lg font-semibold text-[var(--ns-text-primary)]">
                          {p.title}
                        </h3>
                        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[var(--ns-text-secondary)]">
                          {p.metricsHighlight || narrative?.fallbackImpact || p.summary}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {p.deliverables.slice(0, 3).map((del) => (
                            <span
                              key={del}
                              className="rounded border border-[var(--ns-border)] bg-[var(--ns-bg-alt)] px-2 py-0.5 text-[10px] font-medium text-[var(--ns-text-muted)]"
                            >
                              {del}
                            </span>
                          ))}
                        </div>
                      </div>
                    </button>

                    <div className="flex items-center justify-between border-t border-[var(--ns-border)] px-5 py-3 text-xs">
                      <button
                        type="button"
                        onClick={() => {
                          setDirection(idx >= safeIndex ? 1 : -1);
                          setActiveIndex(idx);
                          setSlideIndex(0);
                          document
                            .getElementById("project-deep-dive")
                            ?.scrollIntoView({ behavior: "smooth", block: "nearest" });
                        }}
                        className="inline-flex items-center gap-1.5 font-semibold text-ns-accent-soft transition hover:text-white"
                      >
                        <span>Read case brief</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                      {p.liveUrl && (
                        <a
                          href={p.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono-tabular text-[11px] text-[var(--ns-text-muted)] transition hover:text-white"
                        >
                          <span>Live site</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {activeProject ? (
            <div id="project-deep-dive" className="mt-10 scroll-mt-28">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProject.id}
                  initial={{ opacity: 0, x: direction * 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -direction * 24 }}
                  transition={{ duration: 0.34, ease: NS_EASE }}
                >
                  <TiltSpotlightCard accentGlow className="ns-panel grid grid-cols-1 rounded-2xl lg:grid-cols-12">
                  {/* Left: Crisp Dark Gallery Browser Viewport */}
                  <div className="border-b border-[var(--ns-border)] bg-[#090A0E] p-4 sm:p-6 lg:col-span-7 lg:border-r lg:border-b-0">
                    <div className="mb-3 flex items-center justify-between font-mono-tabular text-[11px] text-[#9CA3AF]">
                      <span>CLIENT · {activeProject.clientName}</span>
                      <span>
                        {String(safeIndex + 1).padStart(2, "0")} /{" "}
                        {String(filtered.length).padStart(2, "0")}
                      </span>
                    </div>

                    <div className="overflow-hidden border border-white/12 bg-[#0A0C0E]">
                      <div className="flex items-center justify-between border-b border-white/10 bg-[#111319] px-3 py-2">
                        <div className="flex items-center gap-1.5" aria-hidden="true">
                          <span className="h-2 w-2 rounded-full bg-white/25" />
                          <span className="h-2 w-2 rounded-full bg-white/25" />
                          <span className="h-2 w-2 rounded-full bg-ns-accent" />
                        </div>
                        <span className="truncate font-mono-tabular text-[10px] text-[#D4D6DA]">
                          {activeProject.liveUrl
                            ? activeProject.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
                            : activeProject.slug}
                        </span>
                        <span className="font-mono-tabular text-[9px] uppercase tracking-wider text-[#FF6B6B]">
                          LIVE
                        </span>
                      </div>

                      {activeProject.videoUrl ? (
                        <video
                          src={activeProject.videoUrl}
                          poster={activeProject.images[0] || "/images/client-velaash.webp"}
                          autoPlay
                          muted
                          loop
                          playsInline
                          controls
                          preload="metadata"
                          className="aspect-[16/10] w-full object-cover object-top"
                        />
                      ) : (
                        <img
                          src={
                            activeProject.images[slideIndex] ||
                            activeProject.images[0] ||
                            "/images/client-velaash.webp"
                          }
                          alt={`${activeProject.title} website preview`}
                          className="aspect-[16/10] w-full object-cover object-top transition duration-700 hover:scale-[1.02]"
                        />
                      )}
                    </div>

                    {activeProject.images.length > 1 && (
                      <div className="mt-3 flex items-center gap-2">
                        {activeProject.images.map((imgUrl, sIdx) => (
                          <button
                            key={imgUrl + sIdx}
                            type="button"
                            onClick={() => setSlideIndex(sIdx)}
                            aria-label={`View slide ${sIdx + 1}`}
                            className={`h-9 w-14 overflow-hidden border transition ${
                              slideIndex === sIdx
                                ? "border-ns-accent opacity-100"
                                : "border-white/15 opacity-60 hover:opacity-90"
                            }`}
                          >
                            <img
                              src={imgUrl}
                              alt=""
                              className="h-full w-full object-cover"
                            />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Right: Structured Case Study Brief & Testimonial */}
                  <div className="flex flex-col justify-between bg-[var(--ns-surface)] p-6 sm:p-8 lg:col-span-5">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="border border-ns-accent/35 bg-ns-accent/10 px-3 py-0.5 font-mono-tabular text-[10px] font-semibold uppercase tracking-wider text-ns-accent-soft">
                          {activeNarrative?.sector || activeProject.categoryName || "Case Study"}
                        </span>
                        <span className="font-mono-tabular text-[10px] uppercase tracking-wider text-[var(--ns-text-muted)]">
                          Case Brief 0{safeIndex + 1}
                        </span>
                      </div>

                      <h3 className="mt-3 text-2xl font-semibold text-[var(--ns-text-primary)] sm:text-3xl">
                        {activeProject.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[var(--ns-text-secondary)] sm:text-sm">
                        {activeProject.summary}
                      </p>

                      {activeNarrative && (
                        <div className="mt-5 space-y-3">
                          <div className="rounded-xl border border-[var(--ns-border)] bg-[var(--ns-bg-alt)] p-3.5">
                            <div className="flex items-center gap-1.5 font-mono-tabular text-[10px] font-semibold uppercase tracking-wider text-ns-accent-soft">
                              <Target className="h-3 w-3" />
                              <span>01 · The Challenge</span>
                            </div>
                            <p className="mt-1.5 text-xs leading-relaxed text-[var(--ns-text-secondary)]">
                              {activeNarrative.challenge}
                            </p>
                          </div>

                          <div className="rounded-xl border border-[var(--ns-border)] bg-[var(--ns-bg-alt)] p-3.5">
                            <div className="flex items-center gap-1.5 font-mono-tabular text-[10px] font-semibold uppercase tracking-wider text-ns-accent-soft">
                              <Wrench className="h-3 w-3" />
                              <span>02 · What We Engineered</span>
                            </div>
                            <p className="mt-1.5 text-xs leading-relaxed text-[var(--ns-text-secondary)]">
                              {activeNarrative.solution}
                            </p>
                          </div>
                        </div>
                      )}

                      {(activeProject.metricsHighlight || activeNarrative?.fallbackImpact) && (
                        <div className="mt-4 border-l-2 border-ns-accent bg-ns-accent/[0.08] px-4 py-3 text-xs font-semibold text-ns-accent-soft">
                          <span className="mr-1.5 font-mono-tabular uppercase tracking-wider text-white">
                            Outcome:
                          </span>
                          {activeProject.metricsHighlight || activeNarrative?.fallbackImpact}
                        </div>
                      )}

                      {activeProject.testimonialQuote && (
                        <div className="mt-4 rounded-xl border border-[var(--ns-border)] bg-[var(--ns-bg-alt)] p-4">
                          <Quote className="h-3.5 w-3.5 text-ns-accent-soft" />
                          <p className="mt-2 text-xs italic leading-relaxed text-[var(--ns-text-primary)] sm:text-sm">
                            &ldquo;{activeProject.testimonialQuote}&rdquo;
                          </p>
                          <div className="mt-2.5 text-[11px]">
                            <span className="font-semibold text-[var(--ns-text-primary)]">
                              {activeProject.testimonialAuthor}
                            </span>
                            <span className="text-[var(--ns-text-muted)]">
                              {" "}
                              · {activeProject.testimonialRole}
                            </span>
                          </div>
                        </div>
                      )}

                      <div className="mt-5">
                        <div className="mb-2 flex items-center gap-1.5 font-mono-tabular text-[10px] font-semibold uppercase tracking-wider text-[var(--ns-text-muted)]">
                          <Layers className="h-3 w-3 text-ns-accent-soft" />
                          <span>Deliverables shipped</span>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {activeProject.deliverables.map((del) => (
                            <span
                              key={del}
                              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--ns-border)] bg-[var(--ns-surface-elevated)] px-2.5 py-1 text-[11px] font-medium text-[var(--ns-text-secondary)]"
                            >
                              <Check className="h-3 w-3 text-ns-accent-soft" />
                              <span>{del}</span>
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--ns-border)] pt-5">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => stepProject(-1)}
                          aria-label="Previous project"
                          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--ns-border-strong)] bg-[var(--ns-surface-elevated)] text-[var(--ns-text-primary)] hover:border-ns-accent"
                        >
                          <ArrowLeft className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => stepProject(1)}
                          aria-label="Next project"
                          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--ns-border-strong)] bg-[var(--ns-surface-elevated)] text-[var(--ns-text-primary)] hover:border-ns-accent"
                        >
                          <ArrowRight className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="flex items-center gap-2">
                        {activeProject.liveUrl && (
                          <a
                            href={activeProject.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[var(--ns-border-strong)] bg-[var(--ns-surface-elevated)] px-3.5 text-xs font-medium text-[var(--ns-text-primary)] hover:border-ns-accent"
                          >
                            <span>Live site</span>
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        )}
                        <Link
                          href={`/contact?project=${encodeURIComponent(
                            activeProject.title
                          )}`}
                          className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-ns-accent px-4 text-xs font-semibold text-ns-accent-ink transition hover:bg-white hover:text-[#090A0E]"
                        >
                          <span>Build similar</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                  </TiltSpotlightCard>
                </motion.div>
              </AnimatePresence>

              {/* Project Directory Index Strip */}
              {filtered.length > 1 && (
                <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {filtered.map((p, idx) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        setDirection(idx >= safeIndex ? 1 : -1);
                        setActiveIndex(idx);
                        setSlideIndex(0);
                      }}
                      className={`rounded-xl border p-3 text-left transition ${
                        idx === safeIndex
                          ? "ns-crimson-glass text-white"
                          : "border-[var(--ns-border)] bg-[var(--ns-surface)] text-[var(--ns-text-secondary)] hover:border-ns-accent/55 hover:text-[var(--ns-text-primary)]"
                      }`}
                    >
                      <div
                        className={`font-mono-tabular text-[10px] font-semibold ${
                          idx === safeIndex ? "text-[#FFD1D1]" : "text-ns-accent-soft"
                        }`}
                      >
                        0{idx + 1} · {p.clientName}
                      </div>
                      <div className="mt-1 truncate text-xs font-semibold">
                        {p.title}
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="mt-10 rounded-2xl border border-[var(--ns-border)] bg-[var(--ns-surface)] p-12 text-center text-sm text-[var(--ns-text-secondary)]">
              No projects published in this category yet.
            </div>
          )}
        </div>
      </section>

      {/* How We Deliver Client Launches */}
      <section className="relative overflow-hidden border-b border-[var(--ns-border)] bg-[var(--ns-bg)] px-4 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-[1360px]">
          <div className="flex flex-col justify-between gap-4 border-b border-[var(--ns-border)] pb-6 sm:flex-row sm:items-end">
            <div>
              <div className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.22em] text-ns-accent-soft">
                How We Work With Clients
              </div>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--ns-text-primary)] sm:text-4xl">
                From first brief to a live, revenue-ready platform.
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-xs font-semibold text-ns-accent-soft transition hover:text-white"
            >
              <span>Explore all 4 service disciplines</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {DELIVERY_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-[var(--ns-border)] bg-[var(--ns-surface)] p-6 transition hover:border-ns-accent/55"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-8 items-center border border-ns-accent/45 bg-ns-accent/10 px-3 font-mono-tabular text-xs font-bold text-ns-accent-soft">
                    STEP {item.step}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-ns-accent" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-[var(--ns-text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--ns-text-secondary)] sm:text-sm">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CosmicCtaSection
        headline="Want results like these for your brand?"
        subheadline="Book a 20-minute strategy session with our founders and engineering leads."
        ctaLabel="Start a project"
        ctaHref="/contact"
      />
    </div>
  );
}
