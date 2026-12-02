"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronDown, Plus } from "lucide-react";
import type { IndustryItem, ServiceItem } from "@/types/cms";
import { PlanetaryHorizon } from "@/components/cosmic/PlanetaryHorizon";
import { NS_EASE, Reveal } from "@/components/motion/MotionPrimitives";
import { CosmicCtaSection } from "@/components/home/CosmicCtaSection";

export function ServiceDetailExperience({
  service,
  industries,
}: {
  service: ServiceItem;
  industries: IndustryItem[];
}) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-[var(--ns-bg)]">
      {/* Hero */}
      <section className="relative flex min-h-[70dvh] flex-col items-center justify-center overflow-hidden bg-[var(--ns-bg)] px-4 pt-28 pb-24 text-center sm:px-8">
        <PlanetaryHorizon intensity="normal" />
        <Reveal className="relative z-10 mx-auto max-w-[840px]">
          <span className="inline-flex rounded-full border border-white/10 bg-white/[0.04] px-4 py-1 text-xs font-medium text-ns-accent">
            {service.categoryName || service.heroBadge}
          </span>
          <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-[-0.03em] text-white sm:text-6xl">
            {service.title}
          </h1>
          <p className="mx-auto mt-4 max-w-[58ch] text-sm text-[#B5BAC2] sm:text-base">
            {service.tagline}
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <Link
              href={`/contact?service=${encodeURIComponent(service.title)}`}
              className="ns-glass-accent inline-flex h-11 items-center gap-2 rounded-full px-6 text-xs font-semibold text-white transition hover:bg-ns-accent hover:text-ns-accent-ink"
            >
              <span>Start this service</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </Reveal>
      </section>

      {/* 1-3: Problem, Explanation, Expected Timeline */}
      <section className="mx-auto max-w-[1220px] px-4 py-20 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <span className="inline-flex rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1 text-[11px] font-medium text-ns-accent">
              {service.heroBadge || "Why it matters"}
            </span>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              What {service.title.split("(")[0].trim()} solves for your growth
            </h2>
            {service.imageUrl && (
              <div className="ns-glass mt-6 overflow-hidden rounded-[20px] p-2">
                <img
                  src={service.imageUrl}
                  alt={service.title}
                  className="aspect-[16/10] w-full rounded-[14px] object-cover"
                />
              </div>
            )}
          </div>

          <div className="space-y-6 lg:col-span-7">
            <Reveal className="ns-glass rounded-[22px] p-7">
              <span className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.16em] text-ns-accent">
                01 · {service.problemTitle || "The Problem"}
              </span>
              <p className="mt-3 text-base leading-relaxed text-white sm:text-lg">
                {service.problemDescription}
              </p>
            </Reveal>

            <Reveal delay={0.08} className="ns-glass rounded-[22px] p-7">
              <span className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8B919A]">
                02 · What It Is
              </span>
              <p className="mt-3 text-sm leading-relaxed text-[#D4D6DA]">
                {service.whatItIs}
              </p>
            </Reveal>

            <Reveal delay={0.14} className="ns-glass rounded-[22px] p-7">
              <span className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8B919A]">
                03 · How Long It Takes
              </span>
              <p className="mt-3 text-sm leading-relaxed text-[#D4D6DA]">
                {service.timelineExpectation}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4: Six Deliverables */}
      <section className="mx-auto max-w-[1220px] px-4 py-20 sm:px-8">
        <Reveal className="text-center">
          <span className="inline-flex rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1 text-[11px] text-[#D4D6DA]">
            What you get
          </span>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            Done properly, end to end
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {service.deliverables.map((d, idx) => (
            <Reveal key={d.number + d.title} delay={idx * 0.05}>
              <div className="ns-glass flex h-full flex-col justify-between rounded-[20px] p-6">
                <div>
                  <span className="font-mono-tabular text-xs font-semibold text-ns-accent">
                    {d.number}
                  </span>
                  <h3 className="mt-3 text-lg font-semibold text-white">
                    {d.title}
                  </h3>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#A3A7AD]">
                  {d.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 5: Four-Step Execution Process */}
      <section className="border-y border-white/8 bg-[var(--ns-bg)] px-4 py-20 sm:px-8">
        <div className="mx-auto max-w-[1220px]">
          <Reveal className="text-center">
            <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#8B919A]">
              How we run it
            </span>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              Four-step execution sprint
            </h2>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-4">
            {service.processSteps.map((st, idx) => (
              <Reveal
                key={st.step + st.title}
                delay={idx * 0.08}
                className="relative border-t border-white/15 pt-8"
              >
                <span className="font-mono-tabular absolute -top-4 left-0 flex h-8 w-8 items-center justify-center rounded-full border border-ns-accent/60 bg-[var(--ns-bg)] text-xs font-semibold text-ns-accent">
                  {st.step}
                </span>
                <h3 className="text-lg font-semibold text-white">{st.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#A3A7AD]">
                  {st.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6: Animated Monthly Reporting Dashboard */}
      <section className="mx-auto max-w-[1220px] px-4 py-20 sm:px-8">
        <Reveal className="text-center">
          <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#8B919A]">
            Reporting
          </span>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            What you&apos;ll see every month
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="ns-glass mt-10 rounded-[24px] p-6 sm:p-8">
          <div className="mb-6 flex items-center justify-between border-b border-white/8 pb-4 text-[11px] uppercase tracking-[0.18em] text-[#8B919A]">
            <span>Monthly Report</span>
            <span className="font-mono-tabular text-ns-accent">
              {String(service.monthlyMetrics.length).padStart(2, "0")} Measures
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {service.monthlyMetrics.map((m) => (
              <div
                key={m.number}
                className="rounded-[16px] border border-white/8 bg-black/70 p-5"
              >
                <span className="font-mono-tabular text-[11px] text-[#8B919A]">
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
                        duration: 0.6,
                        delay: bIdx * 0.05,
                        ease: NS_EASE,
                      }}
                      style={{
                        height: `${Math.max(18, height)}%`,
                        transformOrigin: "bottom",
                      }}
                      className={`flex-1 rounded-sm ${
                        bIdx >= m.bars.length - 3
                          ? "bg-ns-accent"
                          : "bg-white/20"
                      }`}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* 7: Industries Served */}
      <section className="mx-auto max-w-[1220px] px-4 py-16 sm:px-8">
        <Reveal className="text-center">
          <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#8B919A]">
            By industry
          </span>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Built for high-growth categories
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {industries.slice(0, 6).map((ind, idx) => (
            <Link
              key={ind.id}
              href={`/industries/${ind.slug}`}
              className="ns-glass group rounded-[18px] p-5 transition hover:border-ns-accent/45"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-tabular text-[11px] text-[#8B919A]">
                  0{idx + 1}
                </span>
                <ArrowRight className="h-3.5 w-3.5 text-[#8B919A] group-hover:text-ns-accent" />
              </div>
              <h3 className="mt-2 text-base font-semibold text-white">
                {ind.name}
              </h3>
              <p className="mt-1.5 line-clamp-2 text-xs text-[#A3A7AD]">
                {ind.description}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* 8: Interactive FAQs */}
      <section className="mx-auto max-w-[900px] px-4 py-20 sm:px-8">
        <Reveal className="text-center">
          <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#8B919A]">
            FAQ
          </span>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            Questions people ask
          </h2>
        </Reveal>

        <div className="mt-10 space-y-3">
          {service.faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={faq.question}
                className="ns-glass overflow-hidden rounded-[18px]"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="text-sm font-semibold text-white sm:text-base">
                    {faq.question}
                  </span>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/10 text-ns-accent">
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
                      <p className="border-t border-white/8 px-6 py-4 text-xs leading-relaxed text-[#B5BAC2] sm:text-sm">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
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
