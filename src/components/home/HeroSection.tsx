"use client";

import React from "react";
import Link from "next/link";
import { ArrowDownRight, ArrowRight, Radio } from "lucide-react";
import type { HomepageData } from "@/types/cms";
import { SignalGridBackdrop } from "@/components/cosmic/SignalGridBackdrop";
import { useLeadModal } from "@/components/layout/PublicShell";

export function HeroSection({ data }: { data: HomepageData["hero"] }) {
  const { openLeadModal } = useLeadModal();

  return (
    <section className="relative flex min-h-[90dvh] items-center overflow-hidden border-b border-white/[0.08] bg-[var(--ns-bg)] px-4 pt-28 pb-20 sm:px-8 lg:pt-32 lg:pb-24">
      {data.backgroundVideoUrl ? (
        <video
          src={data.backgroundVideoUrl}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
        />
      ) : data.backgroundImageUrl ? (
        <img
          src={data.backgroundImageUrl}
          alt=""
          width={1920}
          height={1080}
          decoding="async"
          fetchPriority="high"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-15"
        />
      ) : null}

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

        {/* Right: Architectural Signal Blueprint Frame */}
        <div className="lg:col-span-5">
          <div className="ns-panel-accent relative p-6 sm:p-7">
            <div className="pointer-events-none absolute top-0 left-0 h-3.5 w-3.5 border-t-2 border-l-2 border-ns-accent" />
            <div className="pointer-events-none absolute top-0 right-0 h-3.5 w-3.5 border-t-2 border-r-2 border-ns-accent" />
            <div className="pointer-events-none absolute bottom-0 left-0 h-3.5 w-3.5 border-b-2 border-l-2 border-ns-accent" />
            <div className="pointer-events-none absolute right-0 bottom-0 h-3.5 w-3.5 border-r-2 border-b-2 border-ns-accent" />

            <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
              <span className="font-mono-tabular text-[10px] uppercase tracking-[0.2em] text-ns-accent-soft">
                Signal Matrix · Full Stack
              </span>
              <span className="font-mono-tabular text-[10px] text-[#9CA3AF]">
                BLR / IN
              </span>
            </div>

            {/* Interactive Precision Bars (CSS-only, zero main-thread loop) */}
            <div className="mt-5 space-y-3.5">
              {[
                { idx: "01", label: "Brand & Visual Identity", pct: "94%" },
                { idx: "02", label: "High-Speed Web Engineering", pct: "99%" },
                { idx: "03", label: "Technical SEO & AI Search", pct: "92%" },
                { idx: "04", label: "Paid Acquisition & CRM", pct: "96%" },
              ].map((track) => (
                <div key={track.idx} className="group">
                  <div className="flex items-center justify-between text-xs">
                    <span className="flex items-center gap-2.5 text-[#D4D6DA]">
                      <span className="font-mono-tabular text-[10px] text-ns-accent-soft">
                        {track.idx}
                      </span>
                      <span className="font-medium text-white">
                        {track.label}
                      </span>
                    </span>
                    <span className="font-mono-tabular text-[11px] text-[#9CA3AF]">
                      {track.pct}
                    </span>
                  </div>
                  <div className="mt-1.5 h-1 w-full bg-white/[0.08]">
                    <div
                      className="h-full bg-ns-accent transition-all duration-500 group-hover:brightness-125"
                      style={{ width: track.pct }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-3 divide-x divide-white/10 border border-white/10 bg-black/60 text-center">
              <div className="p-3">
                <div className="font-mono-tabular text-base font-semibold text-white">
                  1 Team
                </div>
                <div className="mt-0.5 text-[10px] uppercase tracking-wider text-[#9CA3AF]">
                  Zero handoffs
                </div>
              </div>
              <div className="p-3">
                <div className="font-mono-tabular text-base font-semibold text-ns-accent-soft">
                  100/100
                </div>
                <div className="mt-0.5 text-[10px] uppercase tracking-wider text-[#9CA3AF]">
                  Core Vitals
                </div>
              </div>
              <div className="p-3">
                <div className="font-mono-tabular text-base font-semibold text-white">
                  48h
                </div>
                <div className="mt-0.5 text-[10px] uppercase tracking-wider text-[#9CA3AF]">
                  Audit sprint
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
