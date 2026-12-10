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
    <section className="relative overflow-hidden border-b border-[var(--ns-border)] bg-[var(--ns-bg)] py-20 sm:py-24">
      <SectionAtmosphere texture="carbon" glow="center" horizonTop intensity="medium" />
      <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-8">
        {/* Asymmetric Header: Title Left + Architectural Billing Toggle Right */}
        <Reveal className="flex flex-col justify-between gap-8 border-b border-[var(--ns-border)] pb-10 lg:flex-row lg:items-end">
          <div className="max-w-[600px]">
            <span className="inline-flex items-center gap-2.5 border border-ns-accent/35 bg-[#090A0E] px-4 py-1.5 font-mono-tabular text-xs font-bold uppercase tracking-[0.18em] text-white shadow-[0_6px_18px_-8px_rgba(var(--ns-accent-rgb),0.45)] sm:text-[13px]">
              <span className="h-2 w-2 bg-ns-accent" />
              <span>Transparent Retainers</span>
            </span>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-[var(--ns-text-primary)] sm:text-5xl">
              {copy.headline}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--ns-text-secondary)] sm:text-base">
              {copy.description}
            </p>
          </div>

          <div className="inline-flex w-fit flex-wrap border border-[var(--ns-border-strong)] bg-[var(--ns-surface-elevated)] p-1">
            {TABS.map((tab) => {
              const active = billing === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setBilling(tab.key)}
                  className={`relative h-10 px-4 text-xs font-semibold transition sm:px-5 ${
                    active ? "text-ns-accent-ink" : "text-[var(--ns-text-secondary)] hover:text-[var(--ns-text-primary)]"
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
            <div className="ns-dot-matrix border border-[var(--ns-border)] bg-[var(--ns-surface)] p-12 text-center">
              <p className="text-sm text-[var(--ns-text-secondary)]">{copy.bundleNotice}</p>
            </div>
          ) : (
            <div
              className={`grid grid-cols-1 gap-5 ${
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
                  className={`relative flex flex-col justify-between rounded-2xl p-7 transition sm:p-8 ${
                    plan.isHighlighted
                      ? "ns-crimson-glass shadow-[0_24px_56px_-22px_rgba(var(--ns-accent-rgb),0.5)]"
                      : "ns-panel text-[var(--ns-text-primary)]"
                  }`}
                >
                  {plan.isHighlighted && (
                    <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-ns-accent via-white to-ns-accent" />
                  )}

                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3
                        className={`text-xl font-semibold ${
                          plan.isHighlighted ? "text-white" : "text-[var(--ns-text-primary)]"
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
                        plan.isHighlighted ? "text-[#E5B8BC]" : "text-[var(--ns-text-muted)]"
                      }`}
                    >
                      {plan.subtitle}
                    </p>

                    <div
                      className={`mt-6 border-y py-5 ${
                        plan.isHighlighted ? "border-white/15" : "border-[var(--ns-border)]"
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
                              plan.isHighlighted ? "text-white" : "text-[var(--ns-text-primary)]"
                            }`}
                          >
                            {plan.priceLabel}
                          </span>
                          {plan.pricePeriod && (
                            <span
                              className={`text-xs ${
                                plan.isHighlighted ? "text-[#D4D6DA]" : "text-[var(--ns-text-muted)]"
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
                            plan.isHighlighted ? "text-[#E5B8BC]" : "text-[var(--ns-text-muted)]"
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
                            plan.isHighlighted ? "text-[#F5F5F5]" : "text-[var(--ns-text-secondary)]"
                          }`}
                        >
                          <Check
                            className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                              plan.isHighlighted ? "text-[#FF858D]" : "text-ns-accent-soft"
                            }`}
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={plan.ctaHref || "/contact"}
                    className={`group mt-8 flex h-12 w-full items-center justify-center gap-2 rounded-lg text-xs font-semibold uppercase tracking-[0.08em] transition ${
                      plan.isHighlighted
                        ? "bg-white text-[#090A0E] hover:bg-ns-accent hover:text-white"
                        : "border border-[var(--ns-border-strong)] bg-[var(--ns-surface-elevated)] text-[var(--ns-text-primary)] hover:border-ns-accent hover:bg-ns-accent hover:text-ns-accent-ink"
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
