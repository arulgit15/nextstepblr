"use client";

import React from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { ArrowRight } from "lucide-react";
import { SignalGridBackdrop } from "@/components/cosmic/SignalGridBackdrop";
import { MagneticButton, Reveal } from "@/components/motion/MotionPrimitives";
import { TiltSpotlightCard } from "@/components/motion/TiltSpotlightCard";
import { useLeadModal } from "@/components/layout/PublicShell";

const AmbientShaderCanvas = dynamic(
  () =>
    import("@/components/motion/AmbientShaderCanvas").then(
      (m) => m.AmbientShaderCanvas
    ),
  { ssr: false }
);

export function CosmicCtaSection({
  headline,
  subheadline,
  ctaLabel,
  ctaHref,
}: {
  headline: string;
  subheadline: string;
  ctaLabel: string;
  ctaHref: string;
}) {
  const { openLeadModal } = useLeadModal();

  return (
    <section className="relative overflow-hidden bg-[var(--ns-bg)]/80 px-4 py-24 sm:px-8 sm:py-28">
      <img
        src="/images/studio-craft.webp"
        alt=""
        width={1280}
        height={800}
        decoding="async"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.18]"
      />
      <AmbientShaderCanvas className="opacity-45 mix-blend-screen" intensity={0.7} />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(5,5,7,0.35),rgba(5,5,7,0.9)_80%)]"
      />
      <SignalGridBackdrop variant="diagonal" />

      <Reveal className="relative z-10 mx-auto max-w-[1160px]">
        <TiltSpotlightCard accentGlow className="ns-panel-accent relative p-8 sm:p-14 lg:p-16">
          <div className="pointer-events-none absolute top-0 left-0 h-4 w-4 border-t-2 border-l-2 border-ns-accent" />
          <div className="pointer-events-none absolute top-0 right-0 h-4 w-4 border-t-2 border-r-2 border-ns-accent" />
          <div className="pointer-events-none absolute bottom-0 left-0 h-4 w-4 border-b-2 border-l-2 border-ns-accent" />
          <div className="pointer-events-none absolute right-0 bottom-0 h-4 w-4 border-r-2 border-b-2 border-ns-accent" />

          {/* Slowly rotating precision orbital reticle SVG */}
          <svg
            viewBox="0 0 120 120"
            aria-hidden="true"
            className="pointer-events-none absolute -top-6 -right-6 hidden h-28 w-28 opacity-20 lg:block"
          >
            <circle
              cx="60"
              cy="60"
              r="46"
              fill="none"
              stroke="rgb(var(--ns-accent-rgb))"
              strokeWidth="1"
              strokeDasharray="6 6"
            >
              <animateTransform
                attributeName="transform"
                type="rotate"
                from="0 60 60"
                to="360 60 60"
                dur="24s"
                repeatCount="indefinite"
              />
            </circle>
            <circle cx="60" cy="60" r="22" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
          </svg>

        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <span className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.2em] text-ns-accent-soft">
              Next Step · Start Here
            </span>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
              {headline}
            </h2>
            <p className="mt-4 max-w-[56ch] text-sm leading-relaxed text-[#B5BAC2] sm:text-base">
              {subheadline}
            </p>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
            <MagneticButton
              onClick={() => openLeadModal("bottom_cosmic_cta")}
              className="inline-flex h-12 w-full items-center justify-center gap-2.5 bg-ns-accent px-7 text-xs font-semibold uppercase tracking-[0.08em] text-ns-accent-ink transition hover:bg-white hover:text-black lg:w-auto"
            >
              <span>{ctaLabel}</span>
              <ArrowRight className="h-4 w-4" />
            </MagneticButton>
            <Link
              href={ctaHref || "/contact"}
              className="inline-flex h-12 w-full items-center justify-center border border-white/15 bg-black/60 px-6 text-xs font-semibold text-[#E4E7EC] transition hover:border-ns-accent hover:text-white lg:w-auto"
            >
              Open full contact brief
            </Link>
          </div>
        </div>
        </TiltSpotlightCard>
      </Reveal>

      {/* Bottom Synaptic Neural Root Convergence Emitter */}
      <svg
        viewBox="0 0 1200 110"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] mx-auto h-24 w-full max-w-[1200px] opacity-85"
      >
        <defs>
          <linearGradient id="ns-root-pulse" x1="0%" y1="100%" x2="50%" y2="0%">
            <stop offset="0%" stopColor="rgba(var(--ns-accent-rgb), 0.1)" />
            <stop offset="65%" stopColor="rgb(var(--ns-accent-rgb))" />
            <stop offset="100%" stopColor="#FFFFFF" />
          </linearGradient>
        </defs>
        <g fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1">
          <path d="M 120 110 C 320 96, 460 40, 600 0" />
          <path d="M 360 110 C 460 80, 540 36, 600 0" />
          <path d="M 600 110 L 600 0" />
          <path d="M 840 110 C 740 80, 660 36, 600 0" />
          <path d="M 1080 110 C 880 96, 740 40, 600 0" />
        </g>
        <g fill="none" stroke="url(#ns-root-pulse)" strokeWidth="1.6" strokeLinecap="round" opacity="0.72">
          <path d="M 120 110 C 320 96, 460 40, 600 0" />
          <path d="M 600 110 L 600 0" />
          <path d="M 1080 110 C 880 96, 740 40, 600 0" />
        </g>
        <circle cx="600" cy="4" r="3" fill="#FFFFFF" />
      </svg>
    </section>
  );
}
