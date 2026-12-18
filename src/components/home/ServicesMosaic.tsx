"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { HomepageData } from "@/types/cms";
import {
  KineticHeadline,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { TiltSpotlightCard } from "@/components/motion/TiltSpotlightCard";
import { SectionAtmosphere } from "@/components/cosmic/SectionAtmosphere";

function getPreviewImage(category: string, title: string): string {
  const key = `${category} ${title}`.toLowerCase();
  if (key.includes("brand") || key.includes("identity") || key.includes("design")) {
    return "/images/catalogue/scene-graphic-design.webp";
  }
  if (key.includes("web") || key.includes("ui") || key.includes("app") || key.includes("ai") || key.includes("crm")) {
    return "/images/catalogue/scene-web-dev.webp";
  }
  if (key.includes("video") || key.includes("photo") || key.includes("production") || key.includes("reel")) {
    return "/images/catalogue/scene-video-studio.webp";
  }
  if (key.includes("meta") || key.includes("social") || key.includes("ugc") || key.includes("personal")) {
    return "/images/catalogue/scene-social-couch.webp";
  }
  if (key.includes("google") || key.includes("ads") || key.includes("performance")) {
    return "/images/services/hero-revenue-engine.webp";
  }
  return "/images/catalogue/scene-content-night.webp";
}

function pickDiverseBentoTiles<T extends { category: string; title: string }>(
  tiles: T[]
): T[] {
  const picked: T[] = [];
  const seenCats = new Set<string>();
  for (const tile of tiles) {
    const cat = tile.category.trim().toLowerCase();
    if (!seenCats.has(cat)) {
      seenCats.add(cat);
      picked.push(tile);
      if (picked.length === 4) return picked;
    }
  }
  for (const tile of tiles) {
    if (!picked.includes(tile)) {
      picked.push(tile);
      if (picked.length === 4) break;
    }
  }
  return picked;
}

export function ServicesMosaic({
  data,
}: {
  data: HomepageData["servicesMosaic"];
}) {
  const bentoTiles = pickDiverseBentoTiles(data.tiles);
  const half = Math.ceil(data.tiles.length / 2);
  const topRow = data.tiles.slice(0, half);
  const bottomRow = data.tiles.slice(half);

  return (
    <section
      id="services-mosaic"
      className="relative overflow-hidden border-b border-[var(--ns-border)] bg-[var(--ns-bg-alt)] py-20 sm:py-28"
    >
      <SectionAtmosphere texture="dots" glow="dual" horizonTop intensity="medium" />
      {/* Top Editorial Split Header */}
      <div className="relative z-10 mx-auto mb-12 flex max-w-[1360px] flex-col justify-between gap-6 px-4 sm:px-8 lg:flex-row lg:items-end">
        <Reveal className="max-w-[700px]">
          <span className="inline-flex items-center gap-2.5 border border-ns-accent/45 bg-[#090A0E] px-4 py-1.5 font-mono-tabular text-xs font-bold uppercase tracking-[0.18em] text-white shadow-[0_6px_18px_-8px_rgba(var(--ns-accent-rgb),0.45)] sm:text-[13px]">
            <span className="h-2 w-2 bg-ns-accent" />
            <span>Unified Capabilities</span>
          </span>
          <KineticHeadline
            text={data.title}
            as="h2"
            className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-[var(--ns-text-primary)] sm:text-5xl lg:text-6xl"
          />
          <p className="mt-3 max-w-[54ch] text-sm leading-relaxed text-[var(--ns-text-secondary)] sm:text-base">
            {data.subtitle}
          </p>
        </Reveal>

        <Link
          href="/services"
          className="inline-flex h-11 w-fit shrink-0 items-center gap-2 border border-ns-accent bg-ns-accent px-6 text-xs font-semibold uppercase tracking-[0.08em] text-ns-accent-ink transition hover:border-white hover:bg-white hover:text-[#090A0E]"
        >
          <span>Explore All Services</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Interactive Asymmetric Bento Grid (Featured Disciplines) */}
      <StaggerGroup className="relative z-10 mx-auto mb-10 grid max-w-[1360px] grid-cols-1 gap-4 px-4 sm:px-8 md:grid-cols-12">
        {bentoTiles.map((tile, idx) => {
          const spanClass =
            idx === 0
              ? "md:col-span-7"
              : idx === 1
                ? "md:col-span-5"
                : idx === 2
                  ? "md:col-span-5"
                  : "md:col-span-7";
          return (
            <StaggerItem key={`bento-${tile.title}`} className={spanClass}>
              <TiltSpotlightCard
                accentGlow
                className="h-full rounded-2xl border border-[var(--ns-border)] bg-[var(--ns-surface)] transition-colors duration-300 hover:border-ns-accent/60"
              >
                <Link
                  href="/services"
                  className="group flex h-full min-h-[144px] items-center justify-between gap-5 p-6"
                >
                  <div className="min-w-0">
                    <div className="inline-flex items-center gap-2 font-mono-tabular text-[10px] font-semibold uppercase tracking-[0.18em] text-ns-accent-soft">
                      <span className="h-1.5 w-1.5 rounded-full bg-ns-accent" />
                      <span>{tile.category}</span>
                    </div>
                    <h3 className="mt-2.5 text-xl font-semibold tracking-tight text-[var(--ns-text-primary)] sm:text-2xl">
                      {tile.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-[var(--ns-text-muted)]">
                      Explore deliverables, creative direction &amp; execution →
                    </p>
                  </div>
                  <div className="relative hidden h-20 w-28 shrink-0 overflow-hidden rounded-xl border border-[var(--ns-border)] bg-[#090A0E] sm:block">
                    <img
                      src={getPreviewImage(tile.category, tile.title)}
                      alt={tile.title}
                      width={220}
                      height={140}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover opacity-85 transition duration-500 group-hover:scale-105 group-hover:opacity-100"
                    />
                  </div>
                </Link>
              </TiltSpotlightCard>
            </StaggerItem>
          );
        })}
      </StaggerGroup>

      {/* Dual-Track Counter-Scrolling Ribbons */}
      <div className="ns-ticker-pause relative z-10 hidden space-y-4 overflow-hidden py-2 md:block">
        <div className="flex w-max">
          <div className="ns-ticker-left flex shrink-0 gap-4 pr-4">
            {[...topRow, ...topRow].map((tile, idx) => (
              <Link
                key={`top-${tile.title}-${idx}`}
                href="/services"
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
