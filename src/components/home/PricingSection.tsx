"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import type { HomepageData, PricingPlan } from "@/types/cms";
import { NS_EASE, Reveal } from "@/components/motion/MotionPrimitives";

const TABS: { key: PricingPlan["billingType"]; label: string }[] = [
  { key: "hourly", label: "Hourly retainers" },
  { key: "monthly", label: "Monthly retainers" },
  { key: "bundle", label: "Bundles" },
];

export function PricingSection({
  copy,
  plans,
}: {
  copy: HomepageData["pricingSection"];
  plans: PricingPlan[];
}) {
  const [billing, setBilling] = useState<PricingPlan["billingType"]>("hourly");
  const prefersReduced = useReducedMotion();
  const filtered = plans.filter((p) => p.billingType === billing && p.isVisible);

  return (
    <section className="relative bg-[var(--ns-bg)] py-24 sm:py-32">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <Reveal className="mx-auto max-w-[740px] text-center">
          <h2 className="text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl">
            {copy.headline}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#A3A7AD] sm:text-base">
            {copy.description}
          </p>

          {/* Animated Segmented Switcher */}
          <div className="ns-glass mt-8 inline-flex flex-wrap items-center justify-center gap-1 rounded-full p-1.5">
            {TABS.map((tab) => {
              const active = billing === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setBilling(tab.key)}
                  className={`relative h-10 rounded-full px-5 text-xs font-semibold transition sm:text-sm ${
                    active ? "text-ns-accent-ink" : "text-[#B5BAC2] hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="pricing-tab-pill"
                      transition={{ duration: 0.38, ease: NS_EASE }}
                      className="absolute inset-0 rounded-full bg-ns-accent shadow-[0_0_18px_rgba(var(--ns-accent-rgb), )]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-12">
          {filtered.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: NS_EASE }}
              className="ns-dot-matrix ns-glass mx-auto max-w-3xl rounded-[24px] p-12 text-center"
            >
              <p className="text-sm text-[#D4D6DA]">{copy.bundleNotice}</p>
            </motion.div>
          ) : (
            <div
              className={`grid grid-cols-1 gap-6 ${
                filtered.length === 1
                  ? "mx-auto max-w-md"
                  : filtered.length === 2
                  ? "mx-auto max-w-4xl md:grid-cols-2"
                  : "md:grid-cols-3"
              }`}
            >
              {filtered.map((plan, idx) => (
                <motion.div
                  key={`${plan.name}-${idx}`}
                  initial={prefersReduced ? false : { opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.85,
                    delay: idx * 0.1,
                    ease: NS_EASE,
                  }}
                  className={`flex flex-col justify-between rounded-[24px] p-7 transition ${
                    plan.isHighlighted
                      ? "ns-glass-accent ns-glow-travel"
                      : "ns-glass hover:border-white/15"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-xl font-semibold text-white">
                        {plan.name}
                      </h3>
                      {plan.badge && (
                        <span className="rounded-full bg-ns-accent px-3 py-0.5 text-[11px] font-semibold text-ns-accent-ink">
                          {plan.badge}
                        </span>
                      )}
                    </div>
                    <p className="mt-2 min-h-[40px] text-xs leading-relaxed text-[#A3A7AD]">
                      {plan.subtitle}
                    </p>

                    {/* In-place Price Morphing */}
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={`${plan.id}-${plan.priceLabel}`}
                        initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                        transition={{ duration: 0.22, ease: NS_EASE }}
                      >
                        <div className="mt-6 flex items-baseline gap-2">
                          <span className="font-mono-tabular text-4xl font-bold tracking-tight text-white">
                            {plan.priceLabel}
                          </span>
                          <span className="text-xs text-[#8B919A]">
                            {plan.pricePeriod}
                          </span>
                        </div>
                        <p className="mt-2 min-h-[32px] text-[11px] leading-relaxed text-[#8B919A]">
                          {plan.billingNote}
                        </p>
                      </motion.div>
                    </AnimatePresence>

                    <Link
                      href={plan.ctaHref || "/contact"}
                      className={`mt-6 flex h-11 w-full items-center justify-center gap-2 rounded-full text-xs font-semibold transition ${
                        plan.isHighlighted
                          ? "bg-ns-accent text-ns-accent-ink hover:bg-white hover:text-black"
                          : "border border-white/12 bg-white/[0.04] text-white hover:border-ns-accent/60 hover:bg-white/10"
                      }`}
                    >
                      <span>{plan.ctaLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>

                  <ul className="mt-7 space-y-3 border-t border-white/8 pt-6">
                    {plan.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-xs text-[#D4D6DA]"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ns-accent" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
