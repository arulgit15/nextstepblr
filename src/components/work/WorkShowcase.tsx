"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Check,
  ExternalLink,
  Quote,
} from "lucide-react";
import type { PortfolioCategory, PortfolioProject } from "@/types/cms";
import { SignalGridBackdrop } from "@/components/cosmic/SignalGridBackdrop";
import { SectionAtmosphere } from "@/components/cosmic/SectionAtmosphere";
import { CornerDiagonalHatch } from "@/components/cosmic/CatalogueDecorators";
import { NS_EASE, Reveal } from "@/components/motion/MotionPrimitives";
import { TiltSpotlightCard } from "@/components/motion/TiltSpotlightCard";
import { CosmicCtaSection } from "@/components/home/CosmicCtaSection";

const AmbientShaderCanvas = dynamic(
  () =>
    import("@/components/motion/AmbientShaderCanvas").then(
      (m) => m.AmbientShaderCanvas
    ),
  { ssr: false }
);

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
  const [selectedCat, setSelectedCat] = useState<string>("all");
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [slideIndex, setSlideIndex] = useState(0);
  const [mountReel, setMountReel] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(min-width: 768px)").matches) return;
    const t = window.setTimeout(() => setMountReel(true), 350);
    return () => window.clearTimeout(t);
  }, []);

  const filtered = useMemo(() => {
    if (selectedCat === "all") return projects;
    return projects.filter((p) => p.categoryId === selectedCat);
  }, [projects, selectedCat]);

  const safeIndex = activeIndex >= filtered.length ? 0 : activeIndex;
  const activeProject = filtered[safeIndex];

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

      {/* Split-Stage Interactive Case Study Stage */}
      <section
        id="case-studies"
        className="relative overflow-hidden border-b border-[var(--ns-border)] bg-[var(--ns-bg-alt)] px-4 py-16 sm:px-8 sm:py-24"
      >
        <SectionAtmosphere texture="carbon" glow="top-right" horizonTop intensity="medium" />
        <div className="relative z-10 mx-auto max-w-[1360px]">
          <Reveal className="flex flex-col justify-between gap-6 border-b border-[var(--ns-border)] pb-8 lg:flex-row lg:items-end">
            <h2 className="text-3xl font-semibold tracking-tight text-[var(--ns-text-primary)] sm:text-5xl">
              Live launches built by our studio.
            </h2>

            {/* Segmented Filter Underline Bar */}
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
                All work
              </button>
              {categories.map((c) => (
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
          </Reveal>

          {activeProject ? (
            <div className="mt-8">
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

                  {/* Right: Case Study Brief & Testimonial */}
                  <div className="flex flex-col justify-between bg-[var(--ns-surface)] p-6 sm:p-8 lg:col-span-5">
                    <div>
                      <span className="border border-ns-accent/35 bg-ns-accent/10 px-3 py-0.5 font-mono-tabular text-[10px] font-semibold uppercase tracking-wider text-ns-accent-soft">
                        {activeProject.categoryName || "Case Study"}
                      </span>
                      <h3 className="mt-3 text-2xl font-semibold text-[var(--ns-text-primary)]">
                        {activeProject.title}
                      </h3>
                      <p className="mt-2.5 text-xs leading-relaxed text-[var(--ns-text-secondary)] sm:text-sm">
                        {activeProject.summary}
                      </p>

                      {activeProject.metricsHighlight && (
                        <div className="mt-5 border-l-2 border-ns-accent bg-ns-accent/[0.08] px-4 py-3 text-xs font-semibold text-ns-accent-soft">
                          Impact: {activeProject.metricsHighlight}
                        </div>
                      )}

                      {activeProject.testimonialQuote && (
                        <div className="mt-5 rounded-xl border border-[var(--ns-border)] bg-[var(--ns-bg-alt)] p-4">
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

                      <div className="mt-4 flex flex-wrap gap-1.5">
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

      <CosmicCtaSection
        headline="Want results like these for your brand?"
        subheadline="Book a 20-minute strategy session with our founders and engineering leads."
        ctaLabel="Start a project"
        ctaHref="/contact"
      />
    </div>
  );
}
