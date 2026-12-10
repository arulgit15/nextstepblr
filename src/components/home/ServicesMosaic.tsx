"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { HomepageData } from "@/types/cms";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { TiltSpotlightCard } from "@/components/motion/TiltSpotlightCard";
import { SectionAtmosphere } from "@/components/cosmic/SectionAtmosphere";

function getPreviewImage(category: string): string {
  const lc = category.toLowerCase();
  if (lc.includes("brand") || lc.includes("design")) return "/images/catalogue/scene-graphic-design.webp";
  if (lc.includes("ui") || lc.includes("tech") || lc.includes("ai") || lc.includes("crm"))
    return "/images/catalogue/scene-web-dev.webp";
  if (lc.includes("ugc") || lc.includes("social") || lc.includes("content"))
    return "/images/catalogue/scene-social-couch.webp";
  return "/images/catalogue/scene-content-night.webp";
}

export function ServicesMosaic({
  data,
}: {
  data: HomepageData["servicesMosaic"];
}) {
  const [focusedTile, setFocusedTile] = useState(data.tiles[0] || null);
  const half = Math.ceil(data.tiles.length / 2);
  const topRow = data.tiles.slice(0, half);
  const bottomRow = data.tiles.slice(half);

  return (
    <section
      id="services-mosaic"
      className="relative overflow-hidden border-b border-[var(--ns-border)] bg-[var(--ns-bg-alt)] py-20 sm:py-28"
    >
      <SectionAtmosphere texture="dots" glow="dual" horizonTop intensity="medium" />
      {/* Top Editorial Split Header + Live Hover Spotlight */}
      <div className="relative z-10 mx-auto mb-12 grid max-w-[1360px] grid-cols-1 items-end gap-8 px-4 sm:px-8 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <span className="inline-flex items-center gap-2.5 border border-ns-accent/45 bg-[#090A0E] px-4 py-1.5 font-mono-tabular text-xs font-bold uppercase tracking-[0.18em] text-white shadow-[0_6px_18px_-8px_rgba(var(--ns-accent-rgb),0.45)] sm:text-[13px]">
            <span className="h-2 w-2 bg-ns-accent" />
            <span>Unified Capabilities</span>
          </span>
          <h2 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-[var(--ns-text-primary)] sm:text-5xl lg:text-6xl">
            {data.title}
          </h2>
          <p className="mt-3 max-w-[54ch] text-sm leading-relaxed text-[var(--ns-text-secondary)] sm:text-base">
            {data.subtitle}
          </p>
        </Reveal>

        <div className="lg:col-span-5">
          {focusedTile && (
            <TiltSpotlightCard accentGlow>
              <Link
                href="/services"
                className="ns-panel group flex items-center justify-between gap-4 rounded-xl p-4 transition hover:border-ns-accent"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-lg border border-[var(--ns-border)] bg-[#090A0E]">
                    <img
                      src={getPreviewImage(focusedTile.category)}
                      alt=""
                      width={160}
                      height={100}
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono-tabular text-[10px] font-semibold uppercase tracking-[0.18em] text-ns-accent-soft">
                      Spotlight · {focusedTile.category}
                    </div>
                    <div className="mt-1 truncate text-lg font-semibold text-[var(--ns-text-primary)]">
                      {focusedTile.title}
                    </div>
                  </div>
                </div>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--ns-border-strong)] bg-[var(--ns-surface-elevated)] text-[var(--ns-text-primary)] transition group-hover:border-ns-accent group-hover:bg-ns-accent group-hover:text-white">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>
            </TiltSpotlightCard>
          )}
        </div>
      </div>

      {/* Dual-Track Counter-Scrolling Ribbons */}
      <div className="ns-ticker-pause relative z-10 hidden space-y-4 overflow-hidden py-2 md:block">
        <div className="flex w-max">
          <div className="ns-ticker-left flex shrink-0 gap-4 pr-4">
            {[...topRow, ...topRow].map((tile, idx) => (
              <Link
                key={`top-${tile.title}-${idx}`}
                href="/services"
                onMouseEnter={() => setFocusedTile(tile)}
                className="group flex w-[280px] shrink-0 flex-col justify-between rounded-xl border border-[var(--ns-border)] bg-[var(--ns-surface)] p-5 transition hover:border-ns-accent hover:shadow-[0_14px_32px_-14px_rgba(var(--ns-accent-rgb),0.26)]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-tabular text-[10px] uppercase tracking-[0.16em] text-[var(--ns-text-muted)]">
                    {tile.category}
                  </span>
                  <span className="flex items-end gap-0.5 h-3" aria-hidden="true">
                    <span className="w-[2px] h-1.5 bg-[var(--ns-border-strong)] transition-all duration-300 group-hover:h-3 group-hover:bg-ns-accent" />
                    <span className="w-[2px] h-2.5 bg-[var(--ns-border-strong)] transition-all duration-300 delay-75 group-hover:h-2 group-hover:bg-ns-accent" />
                    <span className="w-[2px] h-1 bg-[var(--ns-border-strong)] transition-all duration-300 delay-150 group-hover:h-3 group-hover:bg-ns-accent" />
                  </span>
                </div>
                <span className="mt-5 text-lg font-semibold leading-snug text-[var(--ns-text-primary)]">
                  {tile.title}
                </span>
              </Link>
            ))}
          </div>
        </div>

        <div className="flex w-max">
          <div className="ns-ticker-right flex shrink-0 gap-4 pr-4">
            {[...bottomRow, ...bottomRow].map((tile, idx) => (
              <Link
                key={`bot-${tile.title}-${idx}`}
                href="/services"
                onMouseEnter={() => setFocusedTile(tile)}
                className="group flex w-[280px] shrink-0 flex-col justify-between rounded-xl border border-[var(--ns-border)] bg-[var(--ns-surface)] p-5 transition hover:border-ns-accent hover:shadow-[0_14px_32px_-14px_rgba(var(--ns-accent-rgb),0.26)]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-tabular text-[10px] font-semibold uppercase tracking-[0.16em] text-ns-accent-soft">
                    {tile.category}
                  </span>
                  <span className="flex items-end gap-0.5 h-3" aria-hidden="true">
                    <span className="w-[2px] h-1.5 bg-[var(--ns-border-strong)] transition-all duration-300 group-hover:h-3 group-hover:bg-ns-accent" />
                    <span className="w-[2px] h-2.5 bg-[var(--ns-border-strong)] transition-all duration-300 delay-75 group-hover:h-2 group-hover:bg-ns-accent" />
                    <span className="w-[2px] h-1 bg-[var(--ns-border-strong)] transition-all duration-300 delay-150 group-hover:h-3 group-hover:bg-ns-accent" />
                  </span>
                </div>
                <span className="mt-5 text-lg font-semibold leading-snug text-[var(--ns-text-primary)]">
                  {tile.title}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Clean Wrapped Directory Grid (< 768px) */}
      <div className="relative z-10 grid grid-cols-2 gap-3 px-4 md:hidden">
        {data.tiles.slice(0, 10).map((tile, idx) => (
          <Link
            key={`mob-${tile.title}-${idx}`}
            href="/services"
            className="flex min-h-[96px] flex-col justify-between rounded-xl border border-[var(--ns-border)] bg-[var(--ns-surface)] p-4 transition active:border-ns-accent"
          >
            <span className="font-mono-tabular text-[10px] font-semibold uppercase tracking-[0.14em] text-ns-accent-soft">
              {tile.category}
            </span>
            <span className="mt-2 text-sm font-semibold text-[var(--ns-text-primary)]">
              {tile.title}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
