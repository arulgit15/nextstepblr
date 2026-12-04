"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SignalGridBackdrop } from "@/components/cosmic/SignalGridBackdrop";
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
    <section className="relative overflow-hidden bg-[var(--ns-bg)] px-4 py-24 sm:px-8 sm:py-28">
      <SignalGridBackdrop variant="diagonal" />

      <Reveal className="ns-panel-accent relative z-10 mx-auto max-w-[1160px] p-8 sm:p-14 lg:p-16">
        <div className="pointer-events-none absolute top-0 left-0 h-4 w-4 border-t-2 border-l-2 border-ns-accent" />
        <div className="pointer-events-none absolute top-0 right-0 h-4 w-4 border-t-2 border-r-2 border-ns-accent" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-4 w-4 border-b-2 border-l-2 border-ns-accent" />
        <div className="pointer-events-none absolute right-0 bottom-0 h-4 w-4 border-r-2 border-b-2 border-ns-accent" />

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
      </Reveal>
    </section>
  );
}
