"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import {
  ArrowDownRight,
  ArrowRight,
  Bot,
  Code2,
  Megaphone,
  Palette,
  Radio,
  SearchCheck,
} from "lucide-react";
import type { HomepageData } from "@/types/cms";
import { SignalGridBackdrop } from "@/components/cosmic/SignalGridBackdrop";
import { TiltSpotlightCard } from "@/components/motion/TiltSpotlightCard";
import { useLeadModal } from "@/components/layout/PublicShell";

const AmbientShaderCanvas = dynamic(
  () =>
    import("@/components/motion/AmbientShaderCanvas").then(
      (m) => m.AmbientShaderCanvas
    ),
  { ssr: false }
);

export function HeroSection({ data }: { data: HomepageData["hero"] }) {
  const { openLeadModal } = useLeadModal();
  const [mountMotionVideo, setMountMotionVideo] = useState(false);

  const posterSrc = data.backgroundImageUrl || "/images/hero-poster.webp";
  const videoSrc = data.backgroundVideoUrl || "/videos/hero-signal-loop.mp4";

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const isDesktop = window.matchMedia("(min-width: 768px)").matches;
    if (!isDesktop) return;
    const id = window.setTimeout(() => setMountMotionVideo(true), 320);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <section className="relative flex min-h-[90dvh] items-center overflow-hidden border-b border-white/[0.08] bg-[var(--ns-bg)]/80 px-4 pt-28 pb-20 sm:px-8 lg:pt-32 lg:pb-24">
      {/* Immediate-paint hero poster for crisp fast LCP */}
      <img
        src={posterSrc}
        alt=""
        width={960}
        height={540}
        decoding="async"
        fetchPriority="high"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.28]"
      />

      {/* Deferred seamless obsidian + crimson background loop on desktop */}
      {mountMotionVideo && videoSrc && (
        <video
          src={videoSrc}
          poster={posterSrc}
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-45 transition-opacity duration-700"
        />
      )}

      {/* Interactive WebGL fluid signal plasma shader */}
      <AmbientShaderCanvas className="opacity-65 mix-blend-screen" intensity={0.88} />

      {/* Vignette legibility veil over media */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_28%_45%,rgba(5,5,7,0.35),rgba(5,5,7,0.82)_74%,rgba(5,5,7,0.86)_100%)]"
      />

      {/* Top Neural Conduit Signal Intake Seam (receives upward pulses at Hero base) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-24 overflow-hidden"
      >
        <div
          className="absolute inset-x-0 bottom-0 h-16 opacity-60"
          style={{
            background:
              "radial-gradient(ellipse 46% 100% at 50% 100%, rgba(var(--ns-accent-rgb), 0.2), transparent 76%)",
          }}
        />
        <svg
          viewBox="0 0 1440 96"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <defs>
            <linearGradient id="ns-hero-intake" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="rgba(var(--ns-accent-rgb), 0.65)" />
              <stop offset="55%" stopColor="rgba(var(--ns-accent-rgb), 0.2)" />
              <stop offset="100%" stopColor="rgba(var(--ns-accent-rgb), 0)" />
            </linearGradient>
          </defs>
          <g
            fill="none"
            stroke="url(#ns-hero-intake)"
            strokeWidth="1.2"
            vectorEffect="non-scaling-stroke"
          >
            <path d="M 420 96 C 420 56, 390 28, 360 0" />
            <path d="M 520 96 C 520 58, 495 30, 470 0" />
            <path d="M 720 96 L 720 0" />
            <path d="M 920 96 C 920 58, 945 30, 970 0" />
            <path d="M 1020 96 C 1020 56, 1050 28, 1080 0" />
          </g>
          <g fill="rgb(var(--ns-accent-rgb))" opacity="0.65">
            <circle cx="420" cy="93" r="2.2" />
            <circle cx="520" cy="93" r="1.8" />
            <circle cx="720" cy="92" r="2.8" />
            <circle cx="920" cy="93" r="1.8" />
            <circle cx="1020" cy="93" r="2.2" />
          </g>
          <circle cx="720" cy="92" r="1.2" fill="#FFFFFF" opacity="0.85" />
        </svg>
      </div>

      <SignalGridBackdrop variant="grid" />

      <div className="relative z-10 mx-auto grid w-full max-w-[1360px] grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left: Immediate-Paint Asymmetric Editorial Headline */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2.5 border border-white/15 bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-[#E4E7EC]">
            <Radio className="h-3.5 w-3.5 text-ns-accent-soft" />
            <span className="font-mono-tabular uppercase tracking-[0.14em] text-[11px]">
              {data.badge}
            </span>
          </div>

          <h1 className="mt-7 text-[clamp(2.5rem,5.8vw,4.85rem)] font-semibold leading-[1.01] tracking-[-0.035em] text-white">
            {data.headline}{" "}
            <span className="font-editorial font-normal italic text-ns-accent">
              {data.headlineAccent}
            </span>
          </h1>

          <p className="mt-6 max-w-[58ch] text-sm leading-relaxed text-[#B5BAC2] sm:text-base">
            {data.subheadline}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => openLeadModal("homepage_hero")}
              className="group inline-flex h-12 items-center gap-2.5 border border-ns-accent bg-ns-accent px-7 text-xs font-semibold uppercase tracking-[0.08em] text-ns-accent-ink transition hover:border-white hover:bg-white hover:text-black active:scale-[0.98]"
            >
              <span>Book a strategy call</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>

            <Link
              href={data.ctaHref || "#services-mosaic"}
              className="group inline-flex h-12 items-center gap-2 border border-white/15 bg-white/[0.03] px-6 text-xs font-semibold uppercase tracking-[0.08em] text-white transition hover:border-ns-accent hover:text-ns-accent-soft"
            >
              <span>{data.ctaLabel}</span>
              <ArrowDownRight className="h-4 w-4 text-ns-accent-soft transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </Link>
          </div>
        </div>

        {/* Right: Interactive 3D Signal Telemetry Frame */}
        <div className="lg:col-span-5">
          <TiltSpotlightCard accentGlow className="ns-panel-accent relative p-6 sm:p-7">
            <div className="pointer-events-none absolute top-0 left-0 h-3.5 w-3.5 border-t-2 border-l-2 border-ns-accent" />
            <div className="pointer-events-none absolute top-0 right-0 h-3.5 w-3.5 border-t-2 border-r-2 border-ns-accent" />
            <div className="pointer-events-none absolute bottom-0 left-0 h-3.5 w-3.5 border-b-2 border-l-2 border-ns-accent" />
            <div className="pointer-events-none absolute right-0 bottom-0 h-3.5 w-3.5 border-r-2 border-b-2 border-ns-accent" />

            <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
              <span className="flex items-center gap-2 font-mono-tabular text-[10px] uppercase tracking-[0.2em] text-ns-accent-soft">
                <span className="h-2 w-2 animate-pulse rounded-full bg-ns-accent" />
                One Connected Studio
              </span>
              <span className="font-mono-tabular text-[10px] text-[#9CA3AF]">
                India · Global
              </span>
            </div>

            {/* Live Oscilloscope Telemetry SVG */}
            <div className="mt-4 overflow-hidden border border-white/[0.08] bg-black/75 px-3 py-2">
              <svg
                viewBox="0 0 320 34"
                aria-hidden="true"
                className="h-8 w-full overflow-visible"
              >
                <defs>
                  <linearGradient id="ns-wave-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="rgba(var(--ns-accent-rgb), 0.15)" />
                    <stop offset="55%" stopColor="rgb(var(--ns-accent-rgb))" />
                    <stop offset="100%" stopColor="rgba(255,255,255,0.85)" />
                  </linearGradient>
                </defs>
                <line x1="0" y1="17" x2="320" y2="17" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
                <path
                  d="M0 17 Q 20 5, 40 17 T 80 17 T 120 17 Q 138 3, 156 17 T 196 17 Q 214 31, 234 17 T 274 17 T 320 17"
                  fill="none"
                  stroke="rgba(var(--ns-accent-rgb), 0.25)"
                  strokeWidth="1.5"
                />
                <path
                  d="M0 17 Q 20 5, 40 17 T 80 17 T 120 17 Q 138 3, 156 17 T 196 17 Q 214 31, 234 17 T 274 17 T 320 17"
                  fill="none"
                  stroke="url(#ns-wave-grad)"
                  strokeWidth="2"
                  strokeDasharray="110 210"
                  strokeLinecap="round"
                >
                  <animate
                    attributeName="stroke-dashoffset"
                    values="320;0"
                    dur="3.4s"
                    repeatCount="indefinite"
                  />
                </path>
              </svg>
            </div>

            {/* Real Core Capabilities Icons (No fake percentages) */}
            <div className="mt-4 space-y-2.5">
              {[
                {
                  idx: "01",
                  title: "Brand Identity & UI/UX",
                  note: "Logos, guidelines & interfaces",
                  Icon: Palette,
                  href: "/services/brand-identity",
                },
                {
                  idx: "02",
                  title: "Websites & Web Platforms",
                  note: "Fast mobile & e-commerce builds",
                  Icon: Code2,
                  href: "/services/website-development",
                },
                {
                  idx: "03",
                  title: "Google SEO & Local Maps",
                  note: "On-page, technical & city search",
                  Icon: SearchCheck,
                  href: "/services/seo",
                },
                {
                  idx: "04",
                  title: "Paid Ads, Content & CRM",
                  note: "Google Ads, Meta Ads & lead tracking",
                  Icon: Megaphone,
                  href: "/services/google-ads",
                },
              ].map(({ idx, title, note, Icon, href }) => (
                <Link
                  key={idx}
                  href={href}
                  className="group flex items-center justify-between gap-3 border border-white/[0.08] bg-black/55 px-3.5 py-2.5 transition hover:border-ns-accent/60 hover:bg-black/85"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-ns-accent/35 bg-ns-accent/15 text-ns-accent-soft transition group-hover:bg-ns-accent group-hover:text-ns-accent-ink">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="truncate text-xs font-semibold text-white">
                        {title}
                      </div>
                      <div className="truncate text-[11px] text-[#9CA3AF]">
                        {note}
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#8B919A] transition group-hover:translate-x-0.5 group-hover:text-ns-accent-soft" />
                </Link>
              ))}
            </div>

            <div className="mt-4 flex items-center justify-between border border-white/10 bg-black/65 px-4 py-3 text-xs">
              <span className="flex items-center gap-2 text-[#D4D6DA]">
                <Bot className="h-4 w-4 text-ns-accent-soft" />
                <span>Websites, SEO, Ads & CRM in one studio</span>
              </span>
              <Link
                href="/work"
                className="font-mono-tabular text-[11px] font-semibold text-ns-accent-soft hover:text-white"
              >
                Client work →
              </Link>
            </div>
          </TiltSpotlightCard>
        </div>
      </div>
    </section>
  );
}
