"use client";

import React from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight, Sparkles } from "lucide-react";
import type { HomepageData } from "@/types/cms";
import { PlanetaryHorizon } from "@/components/cosmic/PlanetaryHorizon";
import { useLeadModal } from "@/components/layout/PublicShell";

export function HeroSection({ data }: { data: HomepageData["hero"] }) {
  const { openLeadModal } = useLeadModal();

  return (
    <section className="relative flex min-h-[92dvh] flex-col items-center justify-center overflow-hidden bg-[var(--ns-bg)] px-4 pt-28 pb-32 sm:px-8">
      {data.backgroundVideoUrl ? (
        <video
          src={data.backgroundVideoUrl}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-25"
        />
      ) : data.backgroundImageUrl ? (
        <img
          src={data.backgroundImageUrl}
          alt=""
          width={1920}
          height={1080}
          decoding="async"
          fetchPriority="high"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
        />
      ) : null}

      <PlanetaryHorizon intensity="strong" />

      <div className="relative z-10 mx-auto flex max-w-[960px] flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-[#D4D6DA]">
          <Sparkles className="h-3.5 w-3.5 text-ns-accent" />
          <span>{data.badge}</span>
        </div>

        <h1 className="mt-7 text-[clamp(2.6rem,6.4vw,4.9rem)] font-semibold leading-[1.03] tracking-[-0.035em] text-white">
          {data.headline}{" "}
          <span className="font-editorial font-normal italic text-ns-accent">
            {data.headlineAccent}
          </span>
        </h1>

        <p className="mt-6 max-w-[64ch] text-sm leading-relaxed text-[#B5BAC2] sm:text-base">
          {data.subheadline}
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href={data.ctaHref || "#services-mosaic"}
            className="ns-glass-accent ns-glow-travel group inline-flex h-12 items-center gap-2.5 rounded-full px-7 text-sm font-semibold text-white transition hover:border-ns-accent hover:bg-ns-accent/20"
          >
            <span>{data.ctaLabel}</span>
            <ArrowDown className="h-4 w-4 text-ns-accent transition-transform group-hover:translate-y-0.5" />
          </Link>

          <button
            type="button"
            onClick={() => openLeadModal("homepage_hero")}
            className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-7 text-sm font-semibold text-black transition hover:bg-ns-accent hover:text-ns-accent-ink active:scale-[0.97]"
          >
            <span>Book a strategy call</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
