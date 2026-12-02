"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Check,
  ExternalLink,
  Quote,
} from "lucide-react";
import type { PortfolioCategory, PortfolioProject } from "@/types/cms";
import { PlanetaryHorizon } from "@/components/cosmic/PlanetaryHorizon";
import { NS_EASE, Reveal } from "@/components/motion/MotionPrimitives";
import { CosmicCtaSection } from "@/components/home/CosmicCtaSection";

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

  const filtered = useMemo(() => {
    if (selectedCat === "all") return projects;
    return projects.filter((p) => p.categoryId === selectedCat);
  }, [projects, selectedCat]);

  const safeIndex = activeIndex >= filtered.length ? 0 : activeIndex;
  const activeProject = filtered[safeIndex];
  const adjacentProjects = filtered
    .map((p, i) => ({ project: p, idx: i }))
    .filter((entry) => entry.idx !== safeIndex)
    .slice(0, 2);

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
      {/* Hero */}
      <section className="relative flex min-h-[78dvh] flex-col items-center justify-center overflow-hidden bg-[var(--ns-bg)] px-4 pt-28 pb-24 text-center sm:px-8">
        <PlanetaryHorizon intensity="strong" />
        <Reveal className="relative z-10 mx-auto max-w-[860px]">
          <h1 className="text-5xl font-semibold leading-[1.04] tracking-[-0.035em] text-white sm:text-7xl">
            Work that helps brands <br />
            <span className="font-editorial font-normal italic text-ns-accent">
              get found, chosen and remembered
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-[54ch] text-sm text-[#B5BAC2] sm:text-base">
            Websites, brand identities, UI/UX cockpits, and performance engines
            engineered to bring our clients measurable pipeline.
          </p>
          <a
            href="#case-studies"
            className="ns-glass-accent ns-glow-travel mt-8 inline-flex h-11 items-center gap-2 rounded-full px-6 text-xs font-semibold text-white transition hover:bg-ns-accent hover:text-ns-accent-ink"
          >
            <span>See the work</span>
            <ArrowDown className="h-3.5 w-3.5" />
          </a>
        </Reveal>
      </section>

      {/* Client Strip */}
      <section className="border-y border-white/8 bg-[var(--ns-bg)] px-4 py-7 sm:px-8">
        <div className="mx-auto max-w-[1280px] text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#8B919A]">
            Trusted by ambitious teams across India &amp; globally
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {clientLogos.map((logo) => (
              <span
                key={logo}
                className="text-sm font-semibold tracking-wider text-white/45 transition hover:text-white/85"
              >
                {logo}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Stacked Interactive Case Study Deck */}
      <section id="case-studies" className="bg-[var(--ns-bg)] px-4 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-[1260px]">
          <Reveal className="text-center">
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              See the work. Hear it from the client.
            </h2>

            {/* Category Filters */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => selectCategory("all")}
                className={`h-9 rounded-full px-4 text-xs font-semibold transition ${
                  selectedCat === "all"
                    ? "bg-ns-accent text-ns-accent-ink"
                    : "border border-white/10 bg-white/[0.03] text-[#B5BAC2] hover:text-white"
                }`}
              >
                All work
              </button>
              {categories.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => selectCategory(c.id)}
                  className={`h-9 rounded-full px-4 text-xs font-semibold transition ${
                    selectedCat === c.id
                      ? "bg-ns-accent text-ns-accent-ink"
                      : "border border-white/10 bg-white/[0.03] text-[#B5BAC2] hover:text-white"
                  }`}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </Reveal>

          {activeProject ? (
            <div className="mt-8 flex items-stretch gap-3">
              {/* Active Project Deck */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProject.id}
                  initial={{ opacity: 0, x: direction * 36 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -direction * 36 }}
                  transition={{ duration: 0.38, ease: NS_EASE }}
                  className="ns-glass-accent ns-glow-travel flex-1 rounded-[26px] p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                    <div className="flex items-center gap-3">
                      <span className="h-2.5 w-2.5 rounded-full bg-ns-accent" />
                      <span className="text-xs font-semibold text-[#D4D6DA]">
                        Project · {activeProject.clientName}
                      </span>
                    </div>
                    <span className="font-mono-tabular text-xs text-[#8B919A]">
                      {String(safeIndex + 1).padStart(2, "0")} /{" "}
                      {String(filtered.length).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="mt-4 grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
                    {/* Left: Image / Mockup Slider */}
                    <div className="lg:col-span-6">
                      <div className="relative overflow-hidden rounded-[18px] border border-white/10 bg-[#0A0C0A]">
                        {activeProject.videoUrl ? (
                          <video
                            src={activeProject.videoUrl}
                            controls
                            className="aspect-[16/10] max-h-[330px] w-full object-cover"
                          />
                        ) : (
                          <img
                            src={
                              activeProject.images[slideIndex] ||
                              activeProject.images[0] ||
                              "/images/work-saas.svg"
                            }
                            alt={activeProject.title}
                            className="aspect-[16/10] max-h-[330px] w-full object-cover"
                          />
                        )}
                      </div>

                      {activeProject.images.length > 1 && (
                        <div className="mt-2.5 flex items-center justify-center gap-2">
                          {activeProject.images.map((imgUrl, sIdx) => (
                            <button
                              key={imgUrl + sIdx}
                              type="button"
                              onClick={() => setSlideIndex(sIdx)}
                              aria-label={`View slide ${sIdx + 1}`}
                              className={`h-8 w-12 overflow-hidden rounded-lg border transition ${
                                slideIndex === sIdx
                                  ? "border-ns-accent opacity-100"
                                  : "border-white/10 opacity-50 hover:opacity-80"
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

                    {/* Right: Details + Testimonial */}
                    <div className="flex flex-col justify-between lg:col-span-6">
                      <div>
                        <span className="inline-flex rounded-full border border-ns-accent/35 bg-ns-accent/10 px-3 py-0.5 text-[11px] font-semibold text-ns-accent">
                          {activeProject.categoryName || "Case Study"}
                        </span>
                        <h3 className="mt-2 text-xl font-semibold text-white sm:text-2xl">
                          {activeProject.title}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-[#B5BAC2] sm:text-sm">
                          {activeProject.summary}
                        </p>

                        {activeProject.metricsHighlight && (
                          <div className="mt-3 rounded-[12px] border border-ns-accent/30 bg-ns-accent/[0.08] px-3.5 py-2 text-xs font-semibold text-ns-accent">
                            Impact: {activeProject.metricsHighlight}
                          </div>
                        )}

                        {activeProject.testimonialQuote && (
                          <div className="mt-3.5 rounded-[16px] border border-white/10 bg-black/60 p-4">
                            <Quote className="h-3.5 w-3.5 text-ns-accent" />
                            <p className="mt-1.5 text-xs italic leading-relaxed text-[#F5F3EE] sm:text-sm">
                              &ldquo;{activeProject.testimonialQuote}&rdquo;
                            </p>
                            <div className="mt-2 text-[11px]">
                              <span className="font-semibold text-white">
                                {activeProject.testimonialAuthor}
                              </span>
                              <span className="text-[#8B919A]">
                                {" "}
                                · {activeProject.testimonialRole}
                              </span>
                            </div>
                          </div>
                        )}

                        <div className="mt-3.5 flex flex-wrap gap-1.5">
                          {activeProject.deliverables.map((del) => (
                            <span
                              key={del}
                              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] text-[#D4D6DA]"
                            >
                              <Check className="h-3 w-3 text-ns-accent" />
                              <span>{del}</span>
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => stepProject(-1)}
                            className="inline-flex h-10 items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.03] px-4 text-xs font-medium text-white hover:border-ns-accent/50"
                          >
                            <ArrowLeft className="h-3.5 w-3.5" />
                            <span>Previous</span>
                          </button>
                          <span className="font-mono-tabular px-2 text-xs text-[#8B919A]">
                            {safeIndex + 1} / {filtered.length}
                          </span>
                          <button
                            type="button"
                            onClick={() => stepProject(1)}
                            className="inline-flex h-10 items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.03] px-4 text-xs font-medium text-white hover:border-ns-accent/50"
                          >
                            <span>Next</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <div className="flex items-center gap-2">
                          {activeProject.liveUrl && (
                            <a
                              href={activeProject.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-white/15 px-4 text-xs font-medium text-white transition hover:border-ns-accent hover:text-ns-accent"
                            >
                              <span>Live site</span>
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                          )}
                          <Link
                            href={`/contact?project=${encodeURIComponent(
                              activeProject.title
                            )}`}
                            className="inline-flex h-10 items-center gap-1.5 rounded-full bg-white px-5 text-xs font-semibold text-black transition hover:bg-ns-accent"
                          >
                            <span>Build something similar</span>
                            <ExternalLink className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Vertical Peeking Adjacent Tabs (Desktop) */}
              {adjacentProjects.map(({ project, idx }) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => {
                    setDirection(idx > safeIndex ? 1 : -1);
                    setActiveIndex(idx);
                    setSlideIndex(0);
                  }}
                  title={`Switch to ${project.title}`}
                  className="ns-glass hidden w-12 shrink-0 flex-col items-center justify-between rounded-[20px] py-6 transition hover:border-ns-accent/50 xl:flex"
                >
                  <span className="font-mono-tabular text-[11px] text-[#8B919A]">
                    0{idx + 1}
                  </span>
                  <span
                    className="whitespace-nowrap text-xs font-medium text-[#D4D6DA]"
                    style={{
                      writingMode: "vertical-rl",
                      transform: "rotate(180deg)",
                    }}
                  >
                    {project.title}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-ns-accent/40" />
                </button>
              ))}
            </div>
          ) : (
            <div className="ns-glass mt-12 rounded-[24px] p-12 text-center text-sm text-[#A3A7AD]">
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
