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
      {/* Editorial Showcase Hero + Client Ticker */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[var(--ns-bg)] px-4 pt-32 pb-16 sm:px-8 lg:pt-36">
        <img
          src="/images/process-bg.webp"
          alt=""
          width={1280}
          height={800}
          fetchPriority="high"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.15]"
        />
        {mountReel && (
          <video
            src="/videos/work-reel-loop.mp4"
            poster="/images/process-bg.webp"
            autoPlay
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30"
          />
        )}
        <AmbientShaderCanvas className="opacity-35 mix-blend-screen" intensity={0.65} />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_25%_35%,rgba(5,5,7,0.3),rgba(5,5,7,0.92)_76%)]"
        />
        <SignalGridBackdrop variant="grid" />

        <div className="relative z-10 mx-auto max-w-[1360px]">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <span className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.2em] text-ns-accent-soft">
                Recent Client Work
              </span>
              <h1 className="mt-4 text-5xl font-semibold leading-[1.02] tracking-[-0.035em] text-white sm:text-7xl">
                Live websites and platforms{" "}
                <span className="font-editorial font-normal italic text-ns-accent">
                  built for real businesses
                </span>
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm leading-relaxed text-[#B5BAC2] sm:text-base">
                Explore live client launches across e-commerce, real estate, and
                civic technology engineered by NextStep.
              </p>
              <a
                href="#case-studies"
                className="mt-6 inline-flex h-11 items-center gap-2 border border-ns-accent bg-ns-accent px-6 text-xs font-semibold uppercase tracking-[0.08em] text-ns-accent-ink transition hover:border-white hover:bg-white hover:text-black"
              >
                <span>Browse client launches</span>
                <ArrowDown className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {clientLogos.length > 0 && (
            <div className="mt-14 border-t border-white/10 pt-6">
              <div className="flex flex-wrap items-center gap-x-10 gap-y-3">
                <span className="font-mono-tabular text-[10px] uppercase tracking-[0.2em] text-[#9CA3AF]">
                  Partner brands:
                </span>
                {clientLogos.map((logo) => (
                  <span
                    key={logo}
                    className="text-xs font-semibold uppercase tracking-wider text-white/60 transition hover:text-white"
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
        className="relative overflow-hidden border-b border-white/[0.08] bg-[#040406] px-4 py-16 sm:px-8 sm:py-24"
      >
        <SectionAtmosphere texture="carbon" glow="top-right" horizonTop intensity="medium" />
        <div className="relative z-10 mx-auto max-w-[1360px]">
          <Reveal className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              Live launches built by our studio.
            </h2>

            {/* Segmented Filter Underline Bar */}
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => selectCategory("all")}
                className={`h-9 border px-4 text-xs font-semibold transition ${
                  selectedCat === "all"
                    ? "border-ns-accent bg-ns-accent text-ns-accent-ink"
                    : "border-white/12 bg-black text-[#B5BAC2] hover:text-white"
                }`}
              >
                All work
              </button>
              {categories.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => selectCategory(c.id)}
                  className={`h-9 border px-4 text-xs font-semibold transition ${
                    selectedCat === c.id
                      ? "border-ns-accent bg-ns-accent text-ns-accent-ink"
                      : "border-white/12 bg-black text-[#B5BAC2] hover:text-white"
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
                  <TiltSpotlightCard accentGlow className="ns-panel grid grid-cols-1 lg:grid-cols-12">
                  {/* Left: Media Frame */}
                  <div className="border-b border-white/10 bg-black p-4 sm:p-6 lg:col-span-7 lg:border-r lg:border-b-0">
                    <div className="mb-3 flex items-center justify-between font-mono-tabular text-[11px] text-[#9CA3AF]">
                      <span>CLIENT · {activeProject.clientName}</span>
                      <span>
                        {String(safeIndex + 1).padStart(2, "0")} /{" "}
                        {String(filtered.length).padStart(2, "0")}
                      </span>
                    </div>

                    <div className="overflow-hidden border border-white/10 bg-[#0A0C0E]">
                      {/* Clean Browser Chrome Bar for Live Client Websites */}
                      <div className="flex items-center justify-between border-b border-white/10 bg-[#090A0D] px-3 py-2">
                        <div className="flex items-center gap-1.5" aria-hidden="true">
                          <span className="h-2 w-2 rounded-full bg-white/20" />
                          <span className="h-2 w-2 rounded-full bg-white/20" />
                          <span className="h-2 w-2 rounded-full bg-ns-accent" />
                        </div>
                        <span className="truncate font-mono-tabular text-[10px] text-[#B5BAC2]">
                          {activeProject.liveUrl
                            ? activeProject.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
                            : activeProject.slug}
                        </span>
                        <span className="font-mono-tabular text-[9px] uppercase tracking-wider text-ns-accent-soft">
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
                                : "border-white/10 opacity-50 hover:opacity-85"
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
                  <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
                    <div>
                      <span className="border border-ns-accent/40 bg-ns-accent/15 px-3 py-0.5 font-mono-tabular text-[10px] font-semibold uppercase tracking-wider text-ns-accent-soft">
                        {activeProject.categoryName || "Case Study"}
                      </span>
                      <h3 className="mt-3 text-2xl font-semibold text-white">
                        {activeProject.title}
                      </h3>
                      <p className="mt-2.5 text-xs leading-relaxed text-[#B5BAC2] sm:text-sm">
                        {activeProject.summary}
                      </p>

                      {activeProject.metricsHighlight && (
                        <div className="mt-5 border-l-2 border-ns-accent bg-ns-accent/[0.08] px-4 py-3 text-xs font-semibold text-ns-accent-soft">
                          Impact: {activeProject.metricsHighlight}
                        </div>
                      )}

                      {activeProject.testimonialQuote && (
                        <div className="mt-5 border border-white/10 bg-black/70 p-4">
                          <Quote className="h-3.5 w-3.5 text-ns-accent-soft" />
                          <p className="mt-2 text-xs italic leading-relaxed text-[#F5F3EE] sm:text-sm">
                            &ldquo;{activeProject.testimonialQuote}&rdquo;
                          </p>
                          <div className="mt-2.5 text-[11px]">
                            <span className="font-semibold text-white">
                              {activeProject.testimonialAuthor}
                            </span>
                            <span className="text-[#9CA3AF]">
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
                            className="inline-flex items-center gap-1.5 border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] text-[#D4D6DA]"
                          >
                            <Check className="h-3 w-3 text-ns-accent-soft" />
                            <span>{del}</span>
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => stepProject(-1)}
                          aria-label="Previous project"
                          className="inline-flex h-10 w-10 items-center justify-center border border-white/15 bg-black text-white hover:border-ns-accent"
                        >
                          <ArrowLeft className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => stepProject(1)}
                          aria-label="Next project"
                          className="inline-flex h-10 w-10 items-center justify-center border border-white/15 bg-black text-white hover:border-ns-accent"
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
                            className="inline-flex h-10 items-center gap-1.5 border border-white/15 px-3.5 text-xs font-medium text-white hover:border-ns-accent"
                          >
                            <span>Live site</span>
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        )}
                        <Link
                          href={`/contact?project=${encodeURIComponent(
                            activeProject.title
                          )}`}
                          className="inline-flex h-10 items-center gap-1.5 bg-ns-accent px-4 text-xs font-semibold text-ns-accent-ink transition hover:bg-white hover:text-black"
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
                      className={`border p-3 text-left transition ${
                        idx === safeIndex
                          ? "border-ns-accent bg-ns-accent/15 text-white"
                          : "border-white/10 bg-black text-[#9CA3AF] hover:border-white/25 hover:text-white"
                      }`}
                    >
                      <div className="font-mono-tabular text-[10px] text-ns-accent-soft">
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
            <div className="mt-10 border border-white/12 bg-black p-12 text-center text-sm text-[#A3A7AD]">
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
