"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SignalGridBackdrop } from "@/components/cosmic/SignalGridBackdrop";
import { CrimsonWaveDivider } from "@/components/cosmic/CatalogueDecorators";
import { AmbientShaderCanvas } from "@/components/motion/AmbientShaderCanvas";
import {
  KineticHeadline,
  MagneticButton,
  Reveal,
} from "@/components/motion/MotionPrimitives";
import { TiltSpotlightCard } from "@/components/motion/TiltSpotlightCard";
import { useLeadModal } from "@/components/layout/PublicShell";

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
    <section className="relative overflow-hidden bg-[var(--ns-bg-alt)] px-4 py-24 sm:px-8 sm:py-28">
      <AmbientShaderCanvas intensity={0.22} />
      <SignalGridBackdrop variant="diagonal" perspectiveFloor />
      <CrimsonWaveDivider placement="bottom" className="opacity-45" />

      <Reveal className="relative z-10 mx-auto max-w-[1160px]">
        <TiltSpotlightCard accentGlow className="ns-crimson-glass relative rounded-[24px] p-8 sm:p-14 lg:p-16">
          <div className="pointer-events-none absolute top-0 left-0 h-4 w-4 border-t-2 border-l-2 border-ns-accent" />
          <div className="pointer-events-none absolute top-0 right-0 h-4 w-4 border-t-2 border-r-2 border-ns-accent" />
          <div className="pointer-events-none absolute bottom-0 left-0 h-4 w-4 border-b-2 border-l-2 border-ns-accent" />
          <div className="pointer-events-none absolute right-0 bottom-0 h-4 w-4 border-r-2 border-b-2 border-ns-accent" />

          {/* Slowly rotating precision orbital reticle SVG */}
          <svg
            viewBox="0 0 120 120"
            aria-hidden="true"
            className="pointer-events-none absolute -top-6 -right-6 hidden h-28 w-28 opacity-35 lg:block"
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
            <circle cx="60" cy="60" r="22" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
          </svg>

        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <span className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FF858D]">
              Next Step · Start Here
            </span>
            <KineticHeadline
              text={headline}
              as="h2"
              className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-5xl"
            />
            <p className="mt-4 max-w-[56ch] text-sm leading-relaxed text-[#E8DCDF] sm:text-base">
              {subheadline}
            </p>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
            <MagneticButton
              onClick={() => openLeadModal("bottom_cosmic_cta")}
              className="inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-lg bg-white px-7 text-xs font-semibold uppercase tracking-[0.08em] text-[#090A0E] transition hover:bg-ns-accent hover:text-white lg:w-auto"
            >
              <span>{ctaLabel}</span>
              <ArrowRight className="h-4 w-4" />
            </MagneticButton>
            <Link
              href={ctaHref || "/contact"}
              className="inline-flex h-12 w-full items-center justify-center rounded-lg border border-white/25 bg-black/45 px-6 text-xs font-semibold text-white transition hover:border-white lg:w-auto"
            >
              Open full contact brief
            </Link>
          </div>
        </div>
        </TiltSpotlightCard>
      </Reveal>
    </section>
  );
}
