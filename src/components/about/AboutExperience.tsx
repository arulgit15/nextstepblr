"use client";

import React, { useRef, useState } from "react";
import {
  motion,
  MotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { CheckCircle2, Layers, XCircle } from "lucide-react";
import type { AboutPageData } from "@/types/cms";
import { NS_EASE, Reveal } from "@/components/motion/MotionPrimitives";
import { CosmicCtaSection } from "@/components/home/CosmicCtaSection";

function ScrubWord({
  word,
  index,
  total,
  progress,
  highlight = false,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
  highlight?: boolean;
}) {
  const start = (index / total) * 0.72;
  const end = Math.min(1, start + 0.18);
  const opacity = useTransform(progress, [start, end], [0.22, 1]);

  return (
    <motion.span
      style={{ opacity }}
      className={`inline-block mr-[0.26em] ${
        highlight ? "text-ns-accent" : "text-white"
      }`}
    >
      {word}
    </motion.span>
  );
}

const SPOKE_COORDS = [
  { x: 16, y: 20 },
  { x: 84, y: 20 },
  { x: 12, y: 66 },
  { x: 88, y: 66 },
  { x: 50, y: 88 },
];

export function AboutExperience({ data }: { data: AboutPageData }) {
  const heroRef = useRef<HTMLDivElement>(null);
  const quoteRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [compareMode, setCompareMode] = useState<"five" | "one">("five");
  const [activeCommitment, setActiveCommitment] = useState(0);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end end"],
  });

  const { scrollYProgress: quoteProgress } = useScroll({
    target: quoteRef,
    offset: ["start 80%", "center 40%"],
  });

  const leftWordX = useTransform(scrollYProgress, [0, 0.55], ["0vw", "-30vw"]);
  const rightWordX = useTransform(scrollYProgress, [0, 0.55], ["0vw", "30vw"]);
  const sideOpacity = useTransform(scrollYProgress, [0.2, 0.65], [1, 0.18]);
  const orbOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);
  const cardScale = useTransform(scrollYProgress, [0.08, 0.68], [0.16, 1]);
  const cardOpacity = useTransform(scrollYProgress, [0.12, 0.42], [0, 1]);

  const wordmark = data.hero.wordmark || "ABOUT";
  const midIdx = Math.floor(wordmark.length / 2);
  const leftPart = wordmark.slice(0, midIdx);
  const midChar = wordmark[midIdx] || "O";
  const rightPart = wordmark.slice(midIdx + 1);

  const quoteWords = data.founderStatement.quote.split(/\s+/).filter(Boolean);
  const highlightWords = data.founderStatement.highlightPhrase
    .split(/\s+/)
    .filter(Boolean);
  const allQuoteWords = [
    ...quoteWords.map((w) => ({ w, highlight: false })),
    ...highlightWords.map((w) => ({ w, highlight: true })),
  ];

  return (
    <div className="bg-[var(--ns-bg)]">
      {/* 1. Kinetic Split-Word ABOUT Hero + 3D Orbital Planet + Scroll Expansion */}
      <section ref={heroRef} className="relative h-[200vh] bg-[var(--ns-bg)]">
        <div className="sticky top-0 flex h-screen flex-col items-center justify-center overflow-hidden px-4 sm:px-8">
          <div className="relative flex select-none items-center justify-center text-[18vw] font-semibold leading-none tracking-[-0.04em] text-white sm:text-[13vw]">
            <motion.span
              style={
                prefersReduced
                  ? undefined
                  : { x: leftWordX, opacity: sideOpacity }
              }
              className="inline-block"
            >
              {leftPart}
            </motion.span>

            {/* Center Planet "O" with 3D Tilted Orbital Ring */}
            <motion.span
              style={prefersReduced ? undefined : { opacity: orbOpacity }}
              className="relative mx-1 inline-flex items-center justify-center"
            >
              <span className="relative z-10">{midChar}</span>
              {/* Shaded luminous core */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute h-[74%] w-[74%] rounded-full"
                style={{
                  background:
                    "radial-gradient(circle at 35% 35%, rgba(var(--ns-accent-rgb), ), rgba(10,18,8,0.9) 70%)",
                  boxShadow: "0 0 36px rgba(var(--ns-accent-rgb), )",
                }}
              />
              {/* 3D Tilted Orbital Ring */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute h-[140%] w-[160%]"
                style={{
                  transform: "perspective(500px) rotateX(68deg) rotateZ(-18deg)",
                }}
              >
                <span className="animate-ns-orbit block h-full w-full rounded-full border-2 border-ns-accent/65 shadow-[0_0_24px_rgba(var(--ns-accent-rgb), )]">
                  <span className="absolute -top-2 left-1/2 h-4 w-4 -translate-x-1/2 rounded-full bg-ns-accent-soft shadow-[0_0_18px_var(--ns-accent)]" />
                </span>
              </span>
            </motion.span>

            <motion.span
              style={
                prefersReduced
                  ? undefined
                  : { x: rightWordX, opacity: sideOpacity }
              }
              className="inline-block"
            >
              {rightPart}
            </motion.span>
          </div>

          {/* Expanding Glass Hero Stats Card emerging from center */}
          <motion.div
            style={
              prefersReduced
                ? undefined
                : { scale: cardScale, opacity: cardOpacity }
            }
            className="ns-glass-accent ns-glow-travel absolute z-20 mx-auto w-[92%] max-w-[1160px] rounded-[32px] p-8 sm:p-12"
          >
            <div className="text-center">
              <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl">
                {data.hero.cardTitle}
              </h1>
              <p className="mx-auto mt-3 max-w-[60ch] text-sm text-[#B5BAC2] sm:text-base">
                {data.hero.cardSubtitle}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-6 border-t border-white/10 pt-8 sm:grid-cols-4">
              {data.stats.map((st) => (
                <div key={st.label} className="text-center">
                  <div className="font-mono-tabular text-3xl font-bold text-white sm:text-4xl">
                    {st.value}
                  </div>
                  <div className="mt-1.5 text-xs text-[#8B919A]">{st.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Sticky Stacked Story Chapters */}
      <section className="relative bg-[var(--ns-bg)] px-4 py-24 sm:px-8">
        <div className="mx-auto max-w-[1100px]">
          <Reveal className="mb-14 text-center">
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-[#8B919A]">
              Our story
            </span>
            <h2 className="mt-3 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              {data.storyHeading}
            </h2>
          </Reveal>

          <div className="space-y-12">
            {data.chapters.map((ch, idx) => (
              <div
                key={ch.chapter}
                className="ns-glass sticky rounded-[28px] p-7 shadow-[0_-18px_40px_rgba(0,0,0,0.85)] sm:p-10"
                style={{ top: `${92 + idx * 26}px` }}
              >
                <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
                  <div className="md:col-span-8">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ns-accent">
                      {ch.chapter}
                    </span>
                    <h3 className="mt-2 text-2xl font-semibold text-white sm:text-3xl">
                      {ch.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#B5BAC2] sm:text-base">
                      {ch.description}
                    </p>
                  </div>
                  <div className="ns-glass-accent flex flex-col items-center justify-center rounded-[20px] p-6 text-center md:col-span-4">
                    <span className="font-mono-tabular text-5xl font-bold text-white sm:text-6xl">
                      {ch.metric}
                    </span>
                    <span className="mt-2 text-xs text-[#A3A7AD]">
                      {ch.metricCaption}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Radial Hub-and-Spoke Comparison: Five Agencies vs One NextStep Team */}
      <section className="ns-dot-matrix border-y border-white/8 bg-[var(--ns-bg)] px-4 py-24 sm:px-8">
        <div className="mx-auto max-w-[1180px]">
          <Reveal className="text-center">
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-[#8B919A]">
              The one-team model
            </span>
            <h2 className="mt-3 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              {data.comparison.headline}
            </h2>

            <div className="ns-glass mt-8 inline-flex rounded-full p-1.5">
              <button
                type="button"
                onClick={() => setCompareMode("five")}
                className={`relative h-10 rounded-full px-5 text-xs font-semibold transition ${
                  compareMode === "five"
                    ? "text-black"
                    : "text-[#B5BAC2] hover:text-white"
                }`}
              >
                {compareMode === "five" && (
                  <motion.span
                    layoutId="compare-pill"
                    transition={{ duration: 0.3, ease: NS_EASE }}
                    className="absolute inset-0 rounded-full bg-ns-accent"
                  />
                )}
                <span className="relative z-10">{data.comparison.leftTab}</span>
              </button>
              <button
                type="button"
                onClick={() => setCompareMode("one")}
                className={`relative h-10 rounded-full px-5 text-xs font-semibold transition ${
                  compareMode === "one"
                    ? "text-black"
                    : "text-[#B5BAC2] hover:text-white"
                }`}
              >
                {compareMode === "one" && (
                  <motion.span
                    layoutId="compare-pill"
                    transition={{ duration: 0.3, ease: NS_EASE }}
                    className="absolute inset-0 rounded-full bg-ns-accent"
                  />
                )}
                <span className="relative z-10">{data.comparison.rightTab}</span>
              </button>
            </div>
          </Reveal>

          {compareMode === "five" ? (
            <motion.div
              key="five"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, ease: NS_EASE }}
              className="mt-12"
            >
              {/* Desktop Spatial Hub-and-Spoke Diagram */}
              <div className="relative hidden h-[470px] w-full md:block">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                >
                  {SPOKE_COORDS.map((pt, i) => (
                    <line
                      key={i}
                      x1={pt.x}
                      y1={pt.y}
                      x2={50}
                      y2={48}
                      stroke="rgba(255,255,255,0.16)"
                      strokeWidth="0.25"
                      strokeDasharray="1 1"
                    />
                  ))}
                </svg>

                {/* Center Failure Node */}
                <div className="ns-glass absolute top-[48%] left-1/2 z-10 -translate-x-1/2 -translate-y-1/2 rounded-full border border-red-500/35 bg-red-500/[0.08] px-6 py-3 text-center">
                  <span className="text-xs font-semibold text-red-300">
                    {data.comparison.fragmentedCenterNote}
                  </span>
                </div>

                {data.comparison.fragmentedAgencies
                  .slice(0, 5)
                  .map((item, idx) => {
                    const pos = SPOKE_COORDS[idx] || { x: 50, y: 50 };
                    return (
                      <motion.div
                        key={item.name}
                        initial={prefersReduced ? false : { opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{
                          duration: 0.45,
                          delay: idx * 0.06,
                          ease: NS_EASE,
                        }}
                        style={{
                          left: `${pos.x}%`,
                          top: `${pos.y}%`,
                        }}
                        className="ns-glass absolute z-10 w-[230px] -translate-x-1/2 -translate-y-1/2 rounded-[18px] p-4"
                      >
                        <div className="flex items-center gap-2 text-xs font-semibold text-white">
                          <XCircle className="h-3.5 w-3.5 shrink-0 text-red-400" />
                          <span>{item.name}</span>
                        </div>
                        <p className="mt-1.5 text-[11px] text-[#A3A7AD]">
                          {item.problem}
                        </p>
                      </motion.div>
                    );
                  })}
              </div>

              {/* Mobile Stack (< 768px) */}
              <div className="grid grid-cols-1 gap-4 md:hidden">
                {data.comparison.fragmentedAgencies.map((item) => (
                  <div key={item.name} className="ns-glass rounded-[18px] p-5">
                    <div className="flex items-center gap-2 text-sm font-semibold text-white">
                      <XCircle className="h-4 w-4 text-red-400" />
                      <span>{item.name}</span>
                    </div>
                    <p className="mt-1.5 text-xs text-[#A3A7AD]">{item.problem}</p>
                  </div>
                ))}
                <div className="rounded-[18px] border border-red-500/30 bg-red-500/[0.08] p-4 text-center text-sm font-semibold text-red-200">
                  {data.comparison.fragmentedCenterNote}
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="one"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: NS_EASE }}
              className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3"
            >
              {data.comparison.unifiedPoints.map((pt) => (
                <div
                  key={pt.title}
                  className="ns-glass-accent ns-glow-travel rounded-[20px] p-6"
                >
                  <CheckCircle2 className="h-5 w-5 text-ns-accent" />
                  <h3 className="mt-3 text-lg font-semibold text-white">
                    {pt.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#D4D6DA]">
                    {pt.detail}
                  </p>
                </div>
              ))}
            </motion.div>
          )}
        </div>
      </section>

      {/* 4. Company Milestone Timeline */}
      <section className="bg-[var(--ns-bg)] px-4 py-24 sm:px-8">
        <div className="mx-auto max-w-[1280px]">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
            {data.milestones.map((m, idx) => (
              <Reveal
                key={m.year}
                delay={idx * 0.08}
                className="relative border-t border-ns-accent/35 pt-6"
              >
                <span className="absolute -top-1.5 left-0 h-3 w-3 rounded-full bg-ns-accent shadow-[0_0_12px_var(--ns-accent)]" />
                <div className="font-editorial text-4xl text-white">
                  {m.year}
                </div>
                <div className="mt-3 text-xs font-semibold uppercase tracking-[0.14em] text-ns-accent">
                  {m.title}
                </div>
                <div className="mt-1 text-[11px] font-medium text-[#8B919A]">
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

      {/* 5. Synced Commitments Split Section */}
      <section className="bg-[var(--ns-bg)] px-4 py-24 sm:px-8">
        <div className="mx-auto grid max-w-[1220px] grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-[#8B919A]">
              {data.commitments.eyebrow}
            </span>
            <h2 className="mt-3 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              {data.commitments.headline}
            </h2>
            <div className="mt-8 space-y-4">
              {data.commitments.items.map((item, idx) => {
                const active = activeCommitment === idx;
                return (
                  <button
                    key={item.title}
                    type="button"
                    onMouseEnter={() => setActiveCommitment(idx)}
                    onClick={() => setActiveCommitment(idx)}
                    className={`w-full border-l-2 pl-5 py-2 text-left transition ${
                      active
                        ? "border-ns-accent opacity-100"
                        : "border-white/15 opacity-60 hover:opacity-90"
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

          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="ns-glass rounded-[28px] p-6 sm:p-8">
              <div className="mb-4 flex items-center gap-2 text-xs text-[#8B919A]">
                <Layers className="h-4 w-4 text-ns-accent" />
                <span>Unified Growth Desk</span>
              </div>
              <div className="space-y-3">
                {data.commitments.channels.map((ch, idx) => {
                  const active = activeCommitment % data.commitments.channels.length === idx;
                  return (
                    <div
                      key={ch}
                      className={`flex items-center justify-between rounded-[14px] px-5 py-4 transition duration-300 ${
                        active
                          ? "ns-glass-accent"
                          : "border border-white/8 bg-black/70"
                      }`}
                    >
                      <span className="text-sm font-medium text-white">
                        {ch}
                      </span>
                      <span
                        className={`rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                          active
                            ? "bg-ns-accent text-ns-accent-ink"
                            : "border border-ns-accent/40 bg-ns-accent/15 text-ns-accent"
                        }`}
                      >
                        NextStep
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. Four-Card Impact Bento */}
      <section className="bg-[var(--ns-bg)] px-4 py-24 sm:px-8">
        <div className="mx-auto max-w-[1280px]">
          <Reveal className="text-center">
            <h2 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              {data.impactBento.headline}
            </h2>
            <p className="mx-auto mt-3 max-w-[58ch] text-sm text-[#A3A7AD]">
              {data.impactBento.subheadline}
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {data.impactBento.cards.map((card, idx) => (
              <Reveal key={card.number} delay={idx * 0.07}>
                <div className="ns-glass flex h-full flex-col justify-between rounded-[20px] p-6 transition hover:border-ns-accent/45">
                  <div>
                    <span className="font-mono-tabular text-xs font-semibold text-ns-accent">
                      {card.number}
                    </span>
                    <h3 className="mt-3 text-lg font-semibold text-white">
                      {card.title}
                    </h3>
                  </div>
                  <p className="mt-4 text-xs leading-relaxed text-[#A3A7AD]">
                    {card.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Word-Scrubbed Founder Statement */}
      <section ref={quoteRef} className="bg-[var(--ns-bg)] px-4 py-24 sm:px-8">
        <div className="mx-auto max-w-[920px] text-center">
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-[#8B919A]">
            {data.founderStatement.eyebrow}
          </span>
          <blockquote className="mt-6 text-2xl font-semibold leading-snug tracking-tight sm:text-4xl">
            {prefersReduced ? (
              <>
                <span className="text-white">{data.founderStatement.quote} </span>
                <span className="text-ns-accent">
                  {data.founderStatement.highlightPhrase}
                </span>
              </>
            ) : (
              allQuoteWords.map((entry, idx) => (
                <ScrubWord
                  key={idx}
                  word={entry.w}
                  index={idx}
                  total={allQuoteWords.length}
                  progress={quoteProgress}
                  highlight={entry.highlight}
                />
              ))
            )}
          </blockquote>
          <div className="mt-8 inline-flex rounded-full border border-white/10 bg-white/[0.03] px-5 py-2 text-xs text-[#B5BAC2]">
            {data.founderStatement.attribution}
          </div>
        </div>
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
