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
import {
  CornerDiagonalHatch,
  PerspectiveFloorGrid,
} from "@/components/cosmic/CatalogueDecorators";
import { AmbientShaderCanvas } from "@/components/motion/AmbientShaderCanvas";
import {
  KineticHeadline,
  MagneticButton,
  NS_EASE,
  ParallaxLayer,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";

const HERO_HIGHLIGHTS = [
  { icon: Rocket, title: "Conversion-Focused", subtitle: "Marketing" },
  { icon: Zap, title: "Scroll-Stopping", subtitle: "Creative" },
  { icon: BarChart3, title: "Measurable", subtitle: "Business Growth" },
];

export function HeroSection({ data }: { data: HomepageData["hero"] }) {
  const { openLeadModal } = useLeadModal();

  return (
    <section className="relative flex items-center overflow-hidden border-b border-[var(--ns-border)] bg-[var(--ns-bg)] px-4 pt-24 pb-10 sm:px-8 lg:pt-24 lg:pb-12">
      {/* PDF Cover Backdrop: Living shader + crimson radial glow + corner diagonal hatch + perspective grid */}
      <AmbientShaderCanvas intensity={0.24} />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_76%_46%,rgba(var(--ns-accent-rgb),0.26),rgba(var(--ns-accent-rgb),0.06)_40%,transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-[18%] hidden w-72 bg-gradient-to-b from-ns-accent/22 via-ns-accent/8 to-transparent blur-xl lg:block"
      />
      <CornerDiagonalHatch position="top-right" className="opacity-80" />
      <CornerDiagonalHatch position="bottom-left" className="opacity-45" />
      <PerspectiveFloorGrid heightClass="h-48 sm:h-60" />

      <div className="relative z-10 mx-auto grid w-full max-w-[1360px] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
        {/* Left: Headline, Editorial Underline, CTAs & 3 Highlights */}
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex items-center gap-2 rounded-full border border-ns-accent/35 bg-[var(--ns-badge-bg)] px-4 py-1.5 text-xs font-semibold text-[var(--ns-badge-text)]">
              <span className="h-2 w-2 animate-pulse rounded-full bg-ns-accent" />
              <span>{data.badge}</span>
            </div>
            <span className="hidden font-mono-tabular text-[11px] uppercase tracking-[0.18em] text-[var(--ns-text-muted)] sm:inline-block">
              Grow Naturally · Lead Digitally
            </span>
          </div>

          <h1 className="mt-6 text-[clamp(2.5rem,5.2vw,4.35rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-[var(--ns-text-primary)]">
            <KineticHeadline
              text={data.headline}
              as="p"
              immediate
              stagger={0.045}
              className="inline"
            />{" "}
            <span className="relative inline-block font-editorial font-normal italic text-ns-accent-soft">
              {data.headlineAccent}
              <svg
                aria-hidden="true"
                viewBox="0 0 260 16"
                fill="none"
                preserveAspectRatio="none"
                className="pointer-events-none absolute -bottom-1.5 left-0 h-3 w-full"
              >
                <motion.path
                  d="M3 11.5C68 3.5 184 2.5 257 9.5"
                  stroke="rgb(var(--ns-accent-rgb))"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.75, delay: 0.35, ease: NS_EASE }}
                />
              </svg>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22, ease: NS_EASE }}
            className="mt-6 max-w-[54ch] text-sm leading-relaxed text-[var(--ns-text-secondary)] sm:text-base"
          >
            {data.subheadline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3, ease: NS_EASE }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <Link
              href={data.ctaHref || "/work"}
              className="group inline-flex h-12 items-center gap-2 rounded-lg bg-gradient-to-r from-[#981D24] to-ns-accent px-7 text-sm font-semibold text-white shadow-[0_14px_34px_-10px_rgba(var(--ns-accent-rgb),0.55)] transition hover:from-white hover:to-white hover:text-[#090A0E] active:scale-[0.98]"
            >
              <span>{data.ctaLabel || "See the Results"}</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <MagneticButton
              type="button"
              onClick={() => openLeadModal("homepage_hero")}
              className="group inline-flex h-12 items-center gap-2.5 rounded-lg border border-[var(--ns-border-strong)] bg-[var(--ns-surface)] px-6 text-sm font-semibold text-[var(--ns-text-primary)] shadow-xs transition hover:border-ns-accent hover:text-ns-accent-soft"
            >
              <Calendar className="h-4 w-4 text-[var(--ns-text-muted)] transition group-hover:text-ns-accent-soft" />
              <span>Book a Strategy Call</span>
            </MagneticButton>
          </motion.div>

          {/* 3 Clean Horizontal Capability Highlights */}
          <StaggerGroup
            delay={0.36}
            stagger={0.07}
            className="mt-10 grid grid-cols-1 gap-4 border-t border-[var(--ns-border)] pt-6 sm:grid-cols-3"
          >
            {HERO_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.title} className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--ns-badge-bg)] text-ns-accent-soft">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="leading-tight">
                    <div className="text-xs font-semibold text-[var(--ns-text-primary)]">
                      {item.title}
                    </div>
                    <div className="text-xs text-[var(--ns-text-muted)]">
                      {item.subtitle}
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>

        {/* Right: PDF Cover VR Strategist + Crimson Beams + Floating Metric Cards */}
        <div className="relative lg:col-span-5">
          <div className="relative mx-auto max-w-[490px]">
            {/* PDF Horizontal Speed Lines + Orbital Connector Arcs */}
            <svg
              aria-hidden="true"
              viewBox="0 0 560 480"
              fill="none"
              className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-65"
            >
              <path
                d="M140 86 Q 280 28, 430 112"
                stroke="rgba(var(--ns-accent-rgb), 0.35)"
                strokeWidth="1.2"
                strokeDasharray="4 4"
              />
              <line x1="400" y1="74" x2="545" y2="74" stroke="rgba(var(--ns-accent-rgb),0.4)" strokeWidth="1" />
              <line x1="425" y1="104" x2="555" y2="104" stroke="rgba(var(--ns-accent-rgb),0.25)" strokeWidth="1" />
              <line x1="410" y1="138" x2="540" y2="138" stroke="rgba(var(--ns-accent-rgb),0.3)" strokeWidth="1" />
            </svg>

            {/* Transparent VR Visor Strategist from PDF Cover Page 1 with subtle parallax depth */}
            <ParallaxLayer offset={18} className="relative z-10 mx-auto max-w-[300px] sm:max-w-[350px]">
              <img
                src="/images/catalogue/hero-vr-strategist.webp"
                alt="NextStep strategist wearing red futuristic visor inscribed Strategy Creativity Results with crimson vertical beams"
                width={717}
                height={1063}
                decoding="async"
                fetchPriority="high"
                className="block h-auto w-full object-contain drop-shadow-[0_26px_48px_rgba(189,22,34,0.42)]"
              />
            </ParallaxLayer>

            {/* Floating Card 1: +312% Conversion Rate */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: [0, -6, 0] }}
              transition={{
                opacity: { duration: 0.45 },
                y: { duration: 4.5, repeat: Infinity, ease: "easeInOut" },
              }}
              className="ns-glass absolute top-3 left-2 z-20 flex items-center gap-3 rounded-xl px-3.5 py-2.5 sm:top-6 sm:left-4"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-ns-accent/18 text-ns-accent-soft">
                <TrendingUp className="h-4 w-4" />
              </span>
              <div className="leading-tight">
                <div className="font-mono-tabular text-sm font-bold text-[var(--ns-text-primary)]">
                  +312%
                </div>
                <div className="text-[11px] text-[var(--ns-text-muted)]">
                  Conversion Rate
                </div>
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
              className="ns-glass absolute top-[42%] left-2 z-20 hidden items-center gap-2.5 rounded-xl px-3.5 py-2.5 sm:flex"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-ns-accent/18 text-ns-accent-soft">
                <Target className="h-4 w-4" />
              </span>
              <div className="leading-tight">
                <div className="font-mono-tabular text-sm font-bold text-[var(--ns-text-primary)]">
                  5.4x
                </div>
                <div className="text-[11px] text-[var(--ns-text-muted)]">ROAS</div>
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
              className="ns-glass absolute top-12 right-2 z-20 flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 sm:top-20 sm:right-0"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-ns-accent/18 text-ns-accent-soft">
                <Users className="h-4 w-4" />
              </span>
              <div className="leading-tight">
                <div className="font-mono-tabular text-sm font-bold text-[var(--ns-text-primary)]">
                  10M+
                </div>
                <div className="text-[11px] text-[var(--ns-text-muted)]">
                  People Reached
                </div>
              </div>
            </motion.div>

            {/* Bottom Crimson Glass Action Bar */}
            <div className="ns-crimson-glass relative z-20 -mt-8 mx-auto flex max-w-[440px] items-center justify-between gap-3 rounded-xl px-4 py-3 text-white shadow-[0_22px_48px_-14px_rgba(189,22,34,0.45)]">
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-ns-accent text-white">
                  <Zap className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold">
                    Strategy → Creativity → Results
                  </div>
                  <div className="truncate text-xs text-[#E5B8BC]">
                    Zero fluff · Built by one team
                  </div>
                </div>
              </div>
              <Link
                href="/work"
                aria-label="Explore our work"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#090A0E] transition hover:bg-ns-accent hover:text-white"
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
