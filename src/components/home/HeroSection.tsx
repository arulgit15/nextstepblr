"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Calendar,
  Rocket,
  Target,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import type { HomepageData } from "@/types/cms";
import { useLeadModal } from "@/components/layout/PublicShell";

const HERO_HIGHLIGHTS = [
  { icon: Rocket, title: "Conversion-Focused", subtitle: "Marketing" },
  { icon: Zap, title: "Scroll-Stopping", subtitle: "Creative" },
  { icon: BarChart3, title: "Measurable", subtitle: "Business Growth" },
];

export function HeroSection({ data }: { data: HomepageData["hero"] }) {
  const { openLeadModal } = useLeadModal();

  return (
    <section className="relative flex min-h-[82dvh] items-center overflow-hidden border-b border-black/[0.06] bg-white px-4 pt-28 pb-12 sm:px-8 lg:pt-32 lg:pb-16">
      {/* Soft radial crimson-rose spotlight glow behind right character stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_76%_48%,rgba(224,0,0,0.10),rgba(255,235,235,0.55)_38%,rgba(255,255,255,0.98)_72%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#FFEBEB]/60 blur-3xl"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1360px] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
        {/* Left: Editorial Headline, Underline Accent, CTAs & 3 Highlights */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E00000]/15 bg-[#FFF0F0] px-4 py-1.5 text-xs font-semibold text-[#C60000]">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#E00000]" />
            <span>{data.badge}</span>
          </div>

          <h1 className="mt-6 text-[clamp(2.5rem,5.2vw,4.35rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-[#090A0E]">
            {data.headline}{" "}
            <span className="relative inline-block font-editorial font-normal italic text-[#D40000]">
              {data.headlineAccent}
              <svg
                aria-hidden="true"
                viewBox="0 0 260 16"
                fill="none"
                preserveAspectRatio="none"
                className="pointer-events-none absolute -bottom-1.5 left-0 h-3 w-full"
              >
                <path
                  d="M3 11.5C68 3.5 184 2.5 257 9.5"
                  stroke="#E00000"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="mt-6 max-w-[54ch] text-sm leading-relaxed text-[#454A57] sm:text-base">
            {data.subheadline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              href={data.ctaHref || "/work"}
              className="group inline-flex h-12 items-center gap-2 rounded-lg bg-gradient-to-r from-[#C60000] to-[#E00000] px-7 text-sm font-semibold text-white shadow-[0_14px_30px_-10px_rgba(224,0,0,0.5)] transition hover:from-[#090A0E] hover:to-[#090A0E] active:scale-[0.98]"
            >
              <span>{data.ctaLabel || "See the Results"}</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <button
              type="button"
              onClick={() => openLeadModal("homepage_hero")}
              className="group inline-flex h-12 items-center gap-2.5 rounded-lg border border-black/15 bg-white px-6 text-sm font-semibold text-[#090A0E] shadow-xs transition hover:border-[#E00000] hover:text-[#C60000]"
            >
              <Calendar className="h-4 w-4 text-[#454A57] transition group-hover:text-[#C60000]" />
              <span>Book a Strategy Call</span>
            </button>
          </div>

          {/* 3 Clean Horizontal Capability Highlights */}
          <div className="mt-10 grid grid-cols-1 gap-4 border-t border-black/[0.08] pt-6 sm:grid-cols-3">
            {HERO_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FFF0F0] text-[#C60000]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="leading-tight">
                    <div className="text-xs font-semibold text-[#090A0E]">
                      {item.title}
                    </div>
                    <div className="text-xs text-[#525866]">{item.subtitle}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Seamless Character Stage + Orbital Arcs + Floating Metric Cards */}
        <div className="relative lg:col-span-6">
          <div className="relative mx-auto max-w-[560px]">
            {/* Subtle orbital connector SVG arcs */}
            <svg
              aria-hidden="true"
              viewBox="0 0 560 480"
              fill="none"
              className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-55"
            >
              <path
                d="M140 86 Q 280 28, 430 112"
                stroke="rgba(224,0,0,0.28)"
                strokeWidth="1.2"
                strokeDasharray="4 4"
              />
              <path
                d="M95 250 Q 175 160, 290 175"
                stroke="rgba(224,0,0,0.24)"
                strokeWidth="1.2"
              />
              <path
                d="M365 250 Q 455 215, 475 150"
                stroke="rgba(224,0,0,0.24)"
                strokeWidth="1.2"
              />
            </svg>

            {/* Seamless blended character artwork */}
            <div className="relative z-10 mx-auto max-w-[460px]">
              <img
                src="/images/hero-spotlight-character.webp"
                alt="Editorial illustration of a standout brand rising above the crowd in a crimson spotlight"
                width={1024}
                height={1024}
                decoding="async"
                fetchPriority="high"
                className="block aspect-square w-full object-cover mix-blend-multiply [mask-image:radial-gradient(ellipse_at_50%_46%,black_62%,transparent_98%)]"
              />
            </div>

            {/* Floating Card 1: +312% Conversion Rate */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: [0, -6, 0] }}
              transition={{
                opacity: { duration: 0.45 },
                y: { duration: 4.5, repeat: Infinity, ease: "easeInOut" },
              }}
              className="absolute top-3 left-2 z-20 flex items-center gap-3 rounded-xl border border-black/[0.07] bg-white/95 px-3.5 py-2.5 shadow-[0_14px_34px_-10px_rgba(9,10,14,0.16)] backdrop-blur-sm sm:top-6 sm:left-4"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FFF0F0] text-[#C60000]">
                <TrendingUp className="h-4 w-4" />
              </span>
              <div className="leading-tight">
                <div className="font-mono-tabular text-sm font-bold text-[#090A0E]">
                  +312%
                </div>
                <div className="text-[11px] text-[#525866]">Conversion Rate</div>
              </div>
            </motion.div>

            {/* Floating Card 2: 5.4x ROAS */}
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, y: [0, 5, 0] }}
              transition={{
                opacity: { duration: 0.5, delay: 0.08 },
                y: { duration: 5.2, repeat: Infinity, ease: "easeInOut" },
              }}
              className="absolute top-[42%] left-2 z-20 hidden items-center gap-2.5 rounded-xl border border-black/[0.07] bg-white/95 px-3.5 py-2.5 shadow-[0_14px_34px_-10px_rgba(9,10,14,0.16)] backdrop-blur-sm sm:flex"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FFF0F0] text-[#C60000]">
                <Target className="h-4 w-4" />
              </span>
              <div className="leading-tight">
                <div className="font-mono-tabular text-sm font-bold text-[#090A0E]">
                  5.4x
                </div>
                <div className="text-[11px] text-[#525866]">ROAS</div>
              </div>
            </motion.div>

            {/* Floating Card 3: 10M+ People Reached */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: [0, -5, 0] }}
              transition={{
                opacity: { duration: 0.5, delay: 0.14 },
                y: { duration: 4.8, repeat: Infinity, ease: "easeInOut" },
              }}
              className="absolute top-12 right-2 z-20 flex items-center gap-2.5 rounded-xl border border-black/[0.07] bg-white/95 px-3.5 py-2.5 shadow-[0_14px_34px_-10px_rgba(9,10,14,0.16)] backdrop-blur-sm sm:top-20 sm:right-0"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FFF0F0] text-[#C60000]">
                <Users className="h-4 w-4" />
              </span>
              <div className="leading-tight">
                <div className="font-mono-tabular text-sm font-bold text-[#090A0E]">
                  10M+
                </div>
                <div className="text-[11px] text-[#525866]">People Reached</div>
              </div>
            </motion.div>

            {/* Bottom Dark Glass Bar */}
            <div className="relative z-20 -mt-6 mx-auto flex max-w-[440px] items-center justify-between gap-3 rounded-xl border border-white/15 bg-[#090A0E]/92 px-4 py-3 text-white shadow-[0_22px_48px_-14px_rgba(9,10,14,0.45)] backdrop-blur-md">
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E00000] text-white">
                  <Zap className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold">
                    Launch in days, not quarters.
                  </div>
                  <div className="truncate text-xs text-[#D4D6DA]">
                    Zero fluff · No long contracts
                  </div>
                </div>
              </div>
              <Link
                href="/work"
                aria-label="Explore our work"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#090A0E] transition hover:bg-[#E00000] hover:text-white"
              >
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
