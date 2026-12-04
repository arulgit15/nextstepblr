"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import type { HomepageData, PricingPlan } from "@/types/cms";
import { NS_EASE, Reveal } from "@/components/motion/MotionPrimitives";
import { TiltSpotlightCard } from "@/components/motion/TiltSpotlightCard";
import { SectionAtmosphere } from "@/components/cosmic/SectionAtmosphere";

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
  const filtered = plans.filter((p) => p.billingType === billing && p.isVisible);

  return (
    <section className="relative overflow-hidden border-b border-black/[0.08] bg-[var(--ns-bg)] py-20 sm:py-28">
      <SectionAtmosphere texture="carbon" glow="center" horizonTop intensity="medium" />
      <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-8">
        {/* Asymmetric Header: Title Left + Architectural Billing Toggle Right */}
        <Reveal className="flex flex-col justify-between gap-8 border-b border-black/10 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-[600px]">
            <span className="inline-flex items-center gap-2.5 border border-ns-accent/35 bg-[#090A0E] px-4 py-1.5 font-mono-tabular text-xs font-bold uppercase tracking-[0.18em] text-white shadow-[0_6px_18px_-8px_rgba(224,0,0,0.4)] sm:text-[13px]">
              <span className="h-2 w-2 bg-ns-accent" />
              <span>Transparent Retainers</span>
            </span>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-[#090A0E] sm:text-5xl">
              {copy.headline}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#454A57] sm:text-base">
              {copy.description}
            </p>
          </div>

          <div className="inline-flex w-fit flex-wrap border border-black/15 bg-[#F6F7F9] p-1">
            {TABS.map((tab) => {
              const active = billing === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setBilling(tab.key)}
                  className={`relative h-10 px-4 text-xs font-semibold transition sm:px-5 ${
                    active ? "text-ns-accent-ink" : "text-[#3B404C] hover:text-[#090A0E]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="pricing-tab-pill"
                      transition={{ duration: 0.34, ease: NS_EASE }}
                      className="absolute inset-0 bg-ns-accent"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-10">
          {filtered.length === 0 ? (
            <div className="ns-dot-matrix border border-black/12 bg-white p-12 text-center">
              <p className="text-sm text-[#2E323B]">{copy.bundleNotice}</p>
            </div>
          ) : (
            <div
              className={`grid grid-cols-1 divide-y divide-black/12 border border-black/12 bg-white shadow-[0_24px_60px_-28px_rgba(9,10,14,0.16)] md:divide-x md:divide-y-0 ${
                filtered.length === 1
                  ? "mx-auto max-w-lg"
                  : filtered.length === 2
                  ? "md:grid-cols-2"
                  : "md:grid-cols-3"
              }`}
            >
              {filtered.map((plan) => (
                <TiltSpotlightCard
                  key={plan.id}
                  accentGlow={plan.isHighlighted}
                  className={`relative flex flex-col justify-between p-7 sm:p-8 ${
                    plan.isHighlighted
                      ? "bg-[#090A0E] text-white"
                      : "bg-white text-[#090A0E]"
                  }`}
                >
                  {plan.isHighlighted && (
                    <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-ns-accent via-white to-ns-accent" />
                  )}

                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3
                        className={`text-xl font-semibold ${
                          plan.isHighlighted ? "text-white" : "text-[#090A0E]"
                        }`}
                      >
                        {plan.name}
                      </h3>
                      {plan.badge && (
                        <span className="bg-ns-accent px-2.5 py-0.5 font-mono-tabular text-[10px] font-semibold uppercase tracking-wider text-ns-accent-ink">
                          {plan.badge}
                        </span>
                      )}
                    </div>
                    <p
                      className={`mt-2 min-h-[40px] text-xs leading-relaxed ${
                        plan.isHighlighted ? "text-[#B5BAC2]" : "text-[#525866]"
                      }`}
                    >
                      {plan.subtitle}
                    </p>

                    <div
                      className={`mt-6 border-y py-5 ${
                        plan.isHighlighted ? "border-white/12" : "border-black/10"
                      }`}
                    >
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={`${plan.id}-${plan.priceLabel}`}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.25, ease: NS_EASE }}
                          className="flex items-baseline gap-1.5"
                        >
                          <span
                            className={`font-mono-tabular text-4xl font-semibold tracking-tight ${
                              plan.isHighlighted ? "text-white" : "text-[#090A0E]"
                            }`}
                          >
                            {plan.priceLabel}
                          </span>
                          {plan.pricePeriod && (
                            <span
                              className={`text-xs ${
                                plan.isHighlighted ? "text-[#9CA3AF]" : "text-[#525866]"
                              }`}
                            >
                              {plan.pricePeriod}
                            </span>
                          )}
                        </motion.div>
                      </AnimatePresence>
                      {plan.billingNote && (
                        <p
                          className={`mt-1 font-mono-tabular text-[11px] ${
                            plan.isHighlighted ? "text-[#9CA3AF]" : "text-[#525866]"
                          }`}
                        >
                          {plan.billingNote}
                        </p>
                      )}
                    </div>

                    <ul className="mt-6 space-y-3">
                      {plan.features.map((feat) => (
                        <li
                          key={feat}
                          className={`flex items-start gap-2.5 text-xs ${
                            plan.isHighlighted ? "text-[#E4E7EC]" : "text-[#2E323B]"
                          }`}
                        >
                          <Check
                            className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                              plan.isHighlighted ? "text-[#FF6B6B]" : "text-ns-accent-soft"
                            }`}
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={plan.ctaHref || "/contact"}
                    className={`group mt-8 flex h-12 w-full items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] transition ${
                      plan.isHighlighted
                        ? "bg-ns-accent text-ns-accent-ink hover:bg-white hover:text-[#090A0E]"
                        : "border border-[#090A0E]/15 bg-[#090A0E] text-white hover:border-ns-accent hover:bg-ns-accent hover:text-ns-accent-ink"
                    }`}
                  >
                    <span>{plan.ctaLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </TiltSpotlightCard>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
