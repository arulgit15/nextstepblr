"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PlanetaryHorizon } from "@/components/cosmic/PlanetaryHorizon";
import { MagneticButton, Reveal } from "@/components/motion/MotionPrimitives";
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
    <section className="relative flex min-h-[460px] flex-col items-center justify-center overflow-hidden bg-[var(--ns-bg)] px-4 py-28 text-center sm:px-8">
      <PlanetaryHorizon intensity="normal" />

      <Reveal className="relative z-10 mx-auto max-w-[780px]">
        <h2 className="text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl">
          {headline}
        </h2>
        <p className="mx-auto mt-4 max-w-[52ch] text-sm text-[#A3A7AD] sm:text-base">
          {subheadline}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <MagneticButton
            onClick={() => openLeadModal("bottom_cosmic_cta")}
            className="ns-glass-accent ns-glow-travel inline-flex h-12 items-center gap-2.5 rounded-full px-7 text-sm font-semibold text-white transition hover:bg-ns-accent hover:text-ns-accent-ink"
          >
            <span>{ctaLabel}</span>
            <ArrowRight className="h-4 w-4" />
          </MagneticButton>
          <Link
            href={ctaHref || "/contact"}
            className="inline-flex h-12 items-center rounded-full border border-white/12 px-6 text-xs font-medium text-[#D4D6DA] transition hover:border-white/30 hover:text-white"
          >
            Open full contact brief
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
