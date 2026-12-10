"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Bot,
  CheckCircle2,
  Compass,
  Layers,
  MessageCircle,
  Palette,
  Play,
  Share2,
  Sparkles,
  Zap,
} from "lucide-react";
import type { DisciplineId } from "@/lib/services-formula-data";

export function DisciplineMotionVisual({ id }: { id: DisciplineId }) {
  const prefersReduced = useReducedMotion();

  if (id === "web-ai") {
    return (
      <div className="relative overflow-hidden rounded-2xl border border-black/15 bg-[#090A0E] p-5 text-white shadow-[0_24px_56px_-24px_rgba(9,10,14,0.45)] sm:p-6">
        <div className="flex items-center justify-between border-b border-white/12 pb-3.5">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#E00000]" />
            <span className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FF6B6B]">
              Web &amp; AI Conversion Engine
            </span>
          </div>
          <span className="rounded bg-white/10 px-2 py-0.5 font-mono-tabular text-[10px] font-semibold text-white">
            0.8s LCP
          </span>
        </div>

        {/* Animated Speed-to-Lead Pipeline */}
        <div className="mt-5 space-y-3">
          {[
            {
              icon: Zap,
              step: "Fast First Load",
              metric: "Mobile-First UI",
              progress: "96%",
            },
            {
              icon: Bot,
              step: "AI Lead Qualification",
              metric: "Auto-Routed",
              progress: "88%",
            },
            {
              icon: MessageCircle,
              step: "WhatsApp + CRM Sync",
              metric: "24/7 Active",
              progress: "100%",
            },
          ].map((row, idx) => {
            const Icon = row.icon;
            return (
              <div
                key={row.step}
                className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-2.5 font-medium text-white">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#E00000] text-white">
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    {row.step}
                  </span>
                  <span className="font-mono-tabular text-[11px] font-semibold text-[#FF6B6B]">
                    {row.metric}
                  </span>
                </div>
                <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    initial={{ scaleX: prefersReduced ? 1 : 0.2 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.9,
                      delay: idx * 0.14,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    style={{ width: row.progress, transformOrigin: "left" }}
                    className="h-full rounded-full bg-gradient-to-r from-[#C60000] to-[#FF6B6B]"
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3.5 text-[11px] text-[#D4D6DA]">
          <span>Always-on enquiry pipeline</span>
          <span className="inline-flex items-center gap-1 font-semibold text-white">
            <CheckCircle2 className="h-3.5 w-3.5 text-[#25D366]" />
            Built around goals
          </span>
        </div>
      </div>
    );
  }

  if (id === "graphic-design") {
    return (
      <div className="relative overflow-hidden rounded-2xl border border-[var(--ns-border-strong)] bg-[var(--ns-surface)] p-5 shadow-[0_24px_56px_-24px_rgba(0,0,0,0.45)] sm:p-6">
        <div className="flex items-center justify-between border-b border-[var(--ns-border)] pb-3.5">
          <span className="flex items-center gap-2 font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.16em] text-ns-accent-soft">
            <Palette className="h-3.5 w-3.5" />
            Brand Visual System
          </span>
          <span className="rounded bg-[#BD1622] px-2.5 py-0.5 font-mono-tabular text-[10px] font-semibold text-white">
            Thumb-Stopper
          </span>
        </div>

        {/* Interactive Swatches & Creative Hierarchy Cards */}
        <div className="mt-5 grid grid-cols-3 gap-2.5">
          <motion.div
            animate={prefersReduced ? undefined : { y: [0, -4, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="rounded-xl border border-white/12 bg-[#090A0E] p-3 text-white"
          >
            <div className="h-8 w-8 rounded-lg bg-[#BD1622]" />
            <div className="mt-3 font-mono-tabular text-[10px] text-[#FF858D]">
              #BD1622
            </div>
            <div className="text-xs font-semibold">Primary Crimson</div>
          </motion.div>

          <motion.div
            animate={prefersReduced ? undefined : { y: [0, 4, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            className="rounded-xl border border-[var(--ns-border)] bg-[var(--ns-surface-elevated)] p-3 text-[var(--ns-text-primary)]"
          >
            <div className="flex h-8 items-center font-editorial text-2xl italic text-[var(--ns-text-primary)]">
              Aa
            </div>
            <div className="mt-3 font-mono-tabular text-[10px] text-[var(--ns-text-muted)]">
              Typography
            </div>
            <div className="text-xs font-semibold">Display + Serif</div>
          </motion.div>

          <motion.div
            animate={prefersReduced ? undefined : { y: [0, -3, 0] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
            className="rounded-xl border border-ns-accent/35 bg-ns-accent/10 p-3 text-[var(--ns-text-primary)]"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-ns-accent text-white shadow-xs">
              <Layers className="h-4 w-4" />
            </div>
            <div className="mt-3 font-mono-tabular text-[10px] text-ns-accent-soft">
              Grid System
            </div>
            <div className="text-xs font-semibold">Unified Ads</div>
          </motion.div>
        </div>

        <div className="mt-4 rounded-xl border border-[var(--ns-border)] bg-[var(--ns-bg-alt)] p-3.5">
          <div className="flex items-center justify-between text-xs font-semibold text-[var(--ns-text-primary)]">
            <span>Scroll-Stopping Visual Hierarchy</span>
            <span className="font-mono-tabular text-[11px] text-ns-accent-soft">
              Zero Templates
            </span>
          </div>
          <p className="mt-1 text-[11px] text-[var(--ns-text-secondary)]">
            Built from customer psychology, product value &amp; clear messaging.
          </p>
        </div>
      </div>
    );
  }

  if (id === "social-media") {
    return (
      <div className="relative overflow-hidden rounded-2xl border border-black/15 bg-[#090A0E] p-5 text-white shadow-[0_24px_56px_-24px_rgba(9,10,14,0.45)] sm:p-6">
        <div className="flex items-center justify-between border-b border-white/12 pb-3.5">
          <span className="flex items-center gap-2 font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FF6B6B]">
            <Share2 className="h-3.5 w-3.5" />
            Scroll-to-Enquiry Funnel
          </span>
          <span className="rounded bg-[#E00000] px-2.5 py-0.5 font-mono-tabular text-[10px] font-semibold text-white">
            Strategy-First
          </span>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-2.5">
          {[
            { icon: Play, title: "Stop Scroll", sub: "Reels & Hooks" },
            { icon: Sparkles, title: "Build Trust", sub: "Brand Stories" },
            { icon: MessageCircle, title: "Drive Leads", sub: "CTAs & DMs" },
          ].map((stage, idx) => {
            const Icon = stage.icon;
            return (
              <motion.div
                key={stage.title}
                animate={
                  prefersReduced
                    ? undefined
                    : { y: idx % 2 === 0 ? [0, -4, 0] : [0, 4, 0] }
                }
                transition={{
                  duration: 4 + idx * 0.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="rounded-xl border border-white/12 bg-white/[0.04] p-3 text-center"
              >
                <span className="mx-auto flex h-8 w-8 items-center justify-center rounded-lg bg-[#E00000]/20 text-[#FF6B6B]">
                  <Icon className="h-4 w-4" />
                </span>
                <div className="mt-2.5 text-xs font-semibold text-white">
                  {stage.title}
                </div>
                <div className="mt-0.5 text-[10px] text-[#D4D6DA]">
                  {stage.sub}
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-4 flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-3 text-xs">
          <span className="text-[#D4D6DA]">
            Every reel &amp; carousel ties to business objectives
          </span>
          <span className="font-mono-tabular shrink-0 font-semibold text-[#25D366]">
            Enquiries ↑
          </span>
        </div>
      </div>
    );
  }

  // brand-strategy
  return (
    <div className="relative overflow-hidden rounded-2xl border border-[var(--ns-border-strong)] bg-[var(--ns-surface)] p-5 shadow-[0_24px_56px_-24px_rgba(0,0,0,0.45)] sm:p-6">
      <div className="flex items-center justify-between border-b border-[var(--ns-border)] pb-3.5">
        <span className="flex items-center gap-2 font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.16em] text-ns-accent-soft">
          <Compass className="h-3.5 w-3.5" />
          Positioning Advantage
        </span>
        <span className="rounded bg-[#BD1622] px-2.5 py-0.5 font-mono-tabular text-[10px] font-semibold text-white">
          Category Leader
        </span>
      </div>

      {/* Animated Positioning Space Card */}
      <div className="relative mt-5 flex h-40 items-center justify-center overflow-hidden rounded-xl border border-[var(--ns-border)] bg-[var(--ns-bg-alt)]">
        <motion.div
          animate={prefersReduced ? undefined : { scale: [1, 1.08, 1] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          className="h-28 w-28 rounded-full border border-dashed border-ns-accent/45"
        />
        <div className="absolute flex items-center gap-3">
          <div className="rounded-lg border border-[var(--ns-border)] bg-[var(--ns-surface)] px-2.5 py-1.5 text-[11px] font-medium text-[var(--ns-text-muted)] line-through opacity-75">
            Lookalike Competitors
          </div>
          <div className="rounded-lg bg-[#090A0E] px-3 py-2 text-xs font-semibold text-white shadow-lg ring-2 ring-ns-accent">
            Your Brand Space
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2 text-center text-[11px]">
        {["Clear Voice", "Market Fit", "Brand Recall"].map((tag) => (
          <div
            key={tag}
            className="rounded-lg border border-[var(--ns-border)] bg-[var(--ns-surface-elevated)] py-2 font-semibold text-[var(--ns-text-primary)]"
          >
            {tag}
          </div>
        ))}
      </div>
    </div>
  );
}
