"use client";

import React, { useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Plus } from "lucide-react";
import type { IndustryItem, ServiceItem } from "@/types/cms";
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

export function ServiceDetailExperience({
  service,
  industries,
}: {
  service: ServiceItem;
  industries: IndustryItem[];
}) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [specTab, setSpecTab] = useState<"problem" | "what" | "timeline">("problem");

  return (
    <div className="bg-[var(--ns-bg)]">
      {/* Asymmetric Product-Spec Hero */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[var(--ns-bg)] px-4 pt-32 pb-20 sm:px-8 lg:pt-36">
        <AmbientShaderCanvas className="opacity-35 mix-blend-screen" intensity={0.65} />
        <SignalGridBackdrop variant="grid" />

        <div className="relative z-10 mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex border border-white/15 bg-white/[0.04] px-3.5 py-1 font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.16em] text-ns-accent-soft">
              {service.categoryName || service.heroBadge}
            </span>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.04] tracking-[-0.035em] text-white sm:text-6xl">
              {service.title}
            </h1>
            <p className="mt-4 max-w-[56ch] text-sm leading-relaxed text-[#B5BAC2] sm:text-base">
              {service.tagline}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={`/contact?service=${encodeURIComponent(service.title)}`}
                className="inline-flex h-11 items-center gap-2 border border-ns-accent bg-ns-accent px-6 text-xs font-semibold uppercase tracking-[0.08em] text-ns-accent-ink transition hover:border-white hover:bg-white hover:text-black"
              >
                <span>Start this service</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/services"
                className="inline-flex h-11 items-center border border-white/15 bg-white/[0.03] px-5 text-xs font-semibold text-white transition hover:border-ns-accent"
              >
                All services
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            {service.imageUrl ? (
              <TiltSpotlightCard accentGlow className="ns-panel group relative overflow-hidden p-2">
                <img
                  src={service.imageUrl}
                  alt={service.title}
                  className="aspect-[16/10] w-full object-cover transition duration-700 group-hover:scale-[1.03]"
                />
              </TiltSpotlightCard>
            ) : (
              <TiltSpotlightCard accentGlow className="ns-panel-accent p-7">
                <div className="font-mono-tabular text-[10px] uppercase tracking-[0.2em] text-ns-accent-soft">
                  Scope Overview
                </div>
                <div className="mt-4 grid grid-cols-2 divide-x divide-white/10 border border-white/10 bg-black/70">
                  <div className="p-4">
                    <div className="font-mono-tabular text-2xl font-semibold text-white">
                      {service.deliverables.length}
                    </div>
                    <div className="mt-1 text-[11px] text-[#9CA3AF]">
                      Core deliverables
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="font-mono-tabular text-2xl font-semibold text-ns-accent-soft">
                      {service.processSteps.length} steps
                    </div>
                    <div className="mt-1 text-[11px] text-[#9CA3AF]">
                      Execution cadence
                    </div>
                  </div>
                </div>
                <p className="mt-4 text-xs leading-relaxed text-[#D4D6DA]">
                  {service.shortDescription}
                </p>
              </TiltSpotlightCard>
            )}
          </div>
        </div>
      </section>

      {/* Strategic Breakdown: Interactive Spec Switcher + Manifesto Columns */}
      <section className="relative overflow-hidden border-b border-white/[0.08] bg-[#040406] px-4 py-20 sm:px-8">
        <SectionAtmosphere texture="carbon" glow="top-right" horizonTop intensity="subtle" />
        <div className="relative z-10 mx-auto max-w-[1280px]">
          <Reveal className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.2em] text-ns-accent-soft">
                {service.heroBadge || "Why it matters"}
              </span>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                What {service.title.split("(")[0].trim()} solves for your growth
              </h2>
            </div>

            <div className="inline-flex w-fit border border-white/15 bg-black p-1 sm:hidden">
              {(["problem", "what", "timeline"] as const).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setSpecTab(k)}
                  className={`px-3 py-1.5 text-[11px] font-semibold uppercase ${
                    specTab === k
                      ? "bg-ns-accent text-ns-accent-ink"
                      : "text-[#A3A7AD]"
                  }`}
                >
                  {k === "problem" ? "Problem" : k === "what" ? "Approach" : "Timeline"}
                </button>
              ))}
            </div>
          </Reveal>

          <div className="grid grid-cols-1 divide-y divide-white/10 border border-white/12 bg-[#08090C] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div
              className={`p-7 ${specTab !== "problem" ? "hidden sm:block" : ""}`}
            >
              <span className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.16em] text-ns-accent-soft">
                01 · {service.problemTitle || "The Problem"}
              </span>
              <p className="mt-4 text-sm leading-relaxed text-white sm:text-base">
                {service.problemDescription}
              </p>
            </div>
            <div className={`p-7 ${specTab !== "what" ? "hidden sm:block" : ""}`}>
              <span className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9CA3AF]">
                02 · What It Is
              </span>
              <p className="mt-4 text-sm leading-relaxed text-[#D4D6DA]">
                {service.whatItIs}
              </p>
            </div>
            <div
              className={`p-7 ${specTab !== "timeline" ? "hidden sm:block" : ""}`}
            >
              <span className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9CA3AF]">
                03 · How Long It Takes
              </span>
              <p className="mt-4 text-sm leading-relaxed text-[#D4D6DA]">
                {service.timelineExpectation}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Deliverables Tabular Ledger Rows */}
      <section className="relative overflow-hidden border-b border-white/[0.08] bg-[var(--ns-bg)] px-4 py-20 sm:px-8">
        <SectionAtmosphere texture="grid" glow="bottom-left" horizonTop intensity="subtle" />
        <div className="relative z-10 mx-auto max-w-[1220px]">
          <Reveal className="mb-10">
            <span className="font-mono-tabular text-[11px] uppercase tracking-[0.2em] text-ns-accent-soft">
              What you get
            </span>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              Done properly, end to end
            </h2>
          </Reveal>

          <div className="divide-y divide-white/10 border-y border-white/10">
            {service.deliverables.map((d) => (
              <div
                key={d.number + d.title}
                className="group grid grid-cols-1 gap-3 border-l-2 border-transparent py-6 pl-4 transition hover:border-ns-accent hover:bg-white/[0.02] md:grid-cols-12 md:items-center md:gap-8"
              >
                <span className="font-mono-tabular text-xs font-semibold text-ns-accent-soft md:col-span-1">
                  {d.number}
                </span>
                <h3 className="text-lg font-semibold text-white md:col-span-4">
                  {d.title}
                </h3>
                <p className="text-xs leading-relaxed text-[#A3A7AD] sm:text-sm md:col-span-7">
                  {d.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Four-Step Execution Sprint Track */}
      <section className="relative overflow-hidden border-b border-white/[0.08] bg-[#040406] px-4 py-20 sm:px-8">
        <SectionAtmosphere texture="diagonal" glow="center" horizonTop intensity="subtle" />
        <div className="relative z-10 mx-auto max-w-[1280px]">
          <Reveal>
            <span className="font-mono-tabular text-[11px] font-medium uppercase tracking-[0.18em] text-[#9CA3AF]">
              How we run it
            </span>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              Four-step execution sprint
            </h2>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-4">
            {service.processSteps.map((st, idx) => (
              <Reveal
                key={st.step + st.title}
                delay={idx * 0.07}
                className="border border-white/12 bg-[#08090C] p-6"
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <span className="font-mono-tabular text-xs font-semibold text-ns-accent-soft">
                    STEP {st.step}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-white/25" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-white">{st.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#A3A7AD]">
                  {st.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Monthly Telemetry Dashboard */}
      <section className="relative overflow-hidden border-b border-white/[0.08] bg-[var(--ns-bg)] px-4 py-20 sm:px-8">
        <SectionAtmosphere texture="scanlines" glow="center" horizonTop intensity="medium" />
        <div className="relative z-10 mx-auto max-w-[1280px]">
          <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono-tabular text-[11px] font-medium uppercase tracking-[0.18em] text-[#9CA3AF]">
                Reporting
              </span>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
                What you&apos;ll see every month
              </h2>
            </div>
            <span className="font-mono-tabular text-xs text-ns-accent-soft">
              {String(service.monthlyMetrics.length).padStart(2, "0")} Live Metrics
            </span>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {service.monthlyMetrics.map((m) => (
              <TiltSpotlightCard
                key={m.number}
                className="border border-white/12 bg-[#07080B] p-5"
              >
                <span className="font-mono-tabular text-[11px] text-[#9CA3AF]">
                  {m.number}
                </span>
                <h3 className="mt-2 min-h-[40px] text-sm font-semibold text-white">
                  {m.label}
                </h3>
                <div className="mt-6 flex h-16 items-end gap-1.5">
                  {m.bars.map((height, bIdx) => (
                    <motion.div
                      key={bIdx}
                      initial={{ scaleY: 0.15 }}
                      whileInView={{ scaleY: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.55,
                        delay: bIdx * 0.04,
                        ease: NS_EASE,
                      }}
                      style={{
                        height: `${Math.max(18, height)}%`,
                        transformOrigin: "bottom",
                      }}
                      className={`flex-1 ${
                        bIdx >= m.bars.length - 3
                          ? "bg-ns-accent"
                          : "bg-white/20"
                      }`}
                    />
                  ))}
                </div>
              </TiltSpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* Industries & Compact FAQ Accordion Split */}
      <section className="relative overflow-hidden bg-[#040406] px-4 py-20 sm:px-8">
        <SectionAtmosphere texture="dots" glow="bottom-left" horizonTop intensity="subtle" />
        <div className="relative z-10 mx-auto max-w-[1280px]">
          <div className="mb-16">
            <span className="font-mono-tabular text-[11px] font-medium uppercase tracking-[0.18em] text-[#9CA3AF]">
              Industries Served
            </span>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {industries.slice(0, 6).map((ind) => (
                <Link
                  key={ind.id}
                  href={`/industries/${ind.slug}`}
                  className="inline-flex items-center gap-2 border border-white/12 bg-[#0A0B0E] px-4 py-2 text-xs font-medium text-white transition hover:border-ns-accent hover:text-ns-accent-soft"
                >
                  <span>{ind.name}</span>
                  <ArrowRight className="h-3 w-3" />
                </Link>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="font-mono-tabular text-[11px] uppercase tracking-[0.18em] text-ns-accent-soft">
                FAQ
              </span>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Questions people ask
              </h2>
            </div>

            <div className="divide-y divide-white/10 border-y border-white/10 lg:col-span-8">
              {service.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left"
                    >
                      <span className="text-sm font-semibold text-white sm:text-base">
                        {faq.question}
                      </span>
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center border border-white/15 text-ns-accent-soft">
                        {isOpen ? (
                          <ChevronDown className="h-4 w-4 rotate-180 transition-transform" />
                        ) : (
                          <Plus className="h-4 w-4" />
                        )}
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: NS_EASE }}
                          className="overflow-hidden"
                        >
                          <p className="pb-5 text-xs leading-relaxed text-[#B5BAC2] sm:text-sm">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <CosmicCtaSection
        headline="Get a free audit"
        subheadline={`Tell us about your ${service.title} goals — we'll reply with a clear action plan within one business day.`}
        ctaLabel="Request free audit"
        ctaHref="/contact"
      />
    </div>
  );
}
