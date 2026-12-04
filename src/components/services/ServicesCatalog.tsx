"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import type { ServiceCategory, ServiceItem } from "@/types/cms";
import { SignalGridBackdrop } from "@/components/cosmic/SignalGridBackdrop";
import { SectionAtmosphere } from "@/components/cosmic/SectionAtmosphere";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { TiltSpotlightCard } from "@/components/motion/TiltSpotlightCard";
import { KineticCounter } from "@/components/motion/KineticCounter";
import { CosmicCtaSection } from "@/components/home/CosmicCtaSection";

export function ServicesCatalog({
  categories,
  services,
  industriesCount,
  locationText,
}: {
  categories: ServiceCategory[];
  services: ServiceItem[];
  industriesCount: number;
  locationText: string;
}) {
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>(
    {}
  );

  return (
    <div className="bg-[var(--ns-bg)]">
      {/* Asymmetric Editorial Split Hero + Quick Category Index */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[var(--ns-bg)] px-4 pt-32 pb-20 sm:px-8 lg:pt-36">
        <img
          src="/images/process-bg.webp"
          alt=""
          width={1280}
          height={800}
          fetchPriority="high"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.16]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(5,5,7,0.35),rgba(5,5,7,0.92)_76%)]"
        />
        <SignalGridBackdrop variant="diagonal" />

        <div className="relative z-10 mx-auto grid max-w-[1360px] grid-cols-1 items-end gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.2em] text-ns-accent-soft">
              Service Directory
            </span>
            <h1 className="mt-4 text-5xl font-semibold leading-[1.01] tracking-[-0.035em] text-white sm:text-7xl">
              Every service{" "}
              <span className="font-editorial font-normal italic text-ns-accent">
                from one team.
              </span>
            </h1>
            <p className="mt-5 max-w-[54ch] text-sm leading-relaxed text-[#B5BAC2] sm:text-base">
              Strategy, search, ads, social, design, engineering, production, and
              CRM — run by one unified studio so every channel executes the same
              plan.
            </p>
            <a
              href="#service-groups"
              className="mt-8 inline-flex h-11 items-center gap-2 border border-ns-accent bg-ns-accent px-6 text-xs font-semibold uppercase tracking-[0.08em] text-ns-accent-ink transition hover:border-white hover:bg-white hover:text-black"
            >
              <span>Browse discipline index</span>
              <ArrowDown className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="lg:col-span-5">
            <TiltSpotlightCard accentGlow className="ns-panel divide-y divide-white/[0.08]">
              {categories.slice(0, 6).map((c, idx) => {
                const count = services.filter((s) => s.categoryId === c.id).length;
                return (
                  <a
                    key={c.id}
                    href={`#${c.slug}`}
                    className="group flex items-center justify-between px-5 py-3.5 text-xs transition hover:bg-white/[0.04]"
                  >
                    <span className="flex items-center gap-3 font-medium text-white">
                      <span className="font-mono-tabular text-[10px] text-ns-accent-soft">
                        0{idx + 1}
                      </span>
                      <span>{c.name}</span>
                    </span>
                    <span className="font-mono-tabular text-[11px] text-[#9CA3AF] group-hover:text-ns-accent-soft">
                      {count} services →
                    </span>
                  </a>
                );
              })}
            </TiltSpotlightCard>
          </div>
        </div>
      </section>

      {/* 4-Column Monospace Ledger Strip */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#040406] px-4 py-8 sm:px-8">
        <SectionAtmosphere texture="scanlines" glow="center" horizonTop intensity="subtle" />
        <div className="relative z-10 mx-auto grid max-w-[1360px] grid-cols-2 gap-6 divide-white/10 sm:grid-cols-4 sm:divide-x">
          <div className="sm:pr-6">
            <div className="font-mono-tabular text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9CA3AF]">
              Services
            </div>
            <div className="font-mono-tabular mt-1 text-2xl font-semibold text-white sm:text-3xl">
              <KineticCounter value={`${services.length}`} />
            </div>
          </div>
          <div className="sm:px-6">
            <div className="font-mono-tabular text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9CA3AF]">
              Service Groups
            </div>
            <div className="font-mono-tabular mt-1 text-2xl font-semibold text-white sm:text-3xl">
              <KineticCounter value={`${categories.length}`} />
            </div>
          </div>
          <div className="sm:px-6">
            <div className="font-mono-tabular text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9CA3AF]">
              Industries Served
            </div>
            <div className="font-mono-tabular mt-1 text-2xl font-semibold text-ns-accent-soft sm:text-3xl">
              <KineticCounter value={`${industriesCount}+`} />
            </div>
          </div>
          <div className="sm:pl-6">
            <div className="font-mono-tabular text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9CA3AF]">
              Studio HQ
            </div>
            <div className="mt-1 text-lg font-semibold text-white sm:text-xl">
              {locationText}
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Left Sidebar + Bordered 2-Column Directory Matrix */}
      <section id="service-groups" className="relative overflow-hidden bg-[var(--ns-bg)] px-4 py-20 sm:px-8">
        <SectionAtmosphere texture="dots" glow="top-right" horizonTop intensity="subtle" />
        <div className="relative z-10 mx-auto max-w-[1360px] divide-y divide-white/10">
          {categories.map((cat, catIdx) => {
            const catServices = services.filter((s) => s.categoryId === cat.id);
            if (catServices.length === 0) return null;
            const isExpanded = Boolean(expandedGroups[cat.id]);
            const visibleServices = isExpanded
              ? catServices
              : catServices.slice(0, 6);

            return (
              <div
                key={cat.id}
                id={cat.slug}
                className="grid scroll-mt-28 grid-cols-1 gap-10 py-16 first:pt-0 lg:grid-cols-12"
              >
                <Reveal className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
                  <span className="font-mono-tabular text-xs font-semibold text-ns-accent-soft">
                    0{catIdx + 1} · Discipline
                  </span>
                  <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                    {cat.name}
                  </h2>
                  <p className="mt-3 max-w-[38ch] text-xs leading-relaxed text-[#A3A7AD] sm:text-sm">
                    {cat.shortDescription}
                  </p>
                </Reveal>

                <div className="lg:col-span-8">
                  <div className="grid grid-cols-1 divide-y divide-white/10 border border-white/12 bg-[#07080B] sm:grid-cols-2 sm:divide-x sm:divide-y">
                    {visibleServices.map((svc, idx) => (
                      <Link
                        key={svc.id}
                        href={`/services/${svc.slug}`}
                        className="group flex flex-col justify-between p-6 transition hover:bg-white/[0.04]"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-3">
                            <span className="font-mono-tabular text-xs font-semibold text-[#9CA3AF] group-hover:text-ns-accent-soft">
                              {String(idx + 1).padStart(2, "0")}
                            </span>
                            {svc.imageUrl ? (
                              <div className="h-8 w-14 overflow-hidden border border-white/10 bg-black">
                                <img
                                  src={svc.imageUrl}
                                  alt=""
                                  width={112}
                                  height={64}
                                  decoding="async"
                                  className="h-full w-full object-cover opacity-75 transition duration-500 group-hover:scale-110 group-hover:opacity-100"
                                />
                              </div>
                            ) : (
                              <ArrowRight className="h-4 w-4 text-[#8B919A] transition group-hover:translate-x-1 group-hover:text-ns-accent-soft" />
                            )}
                          </div>
                          <h3 className="mt-4 text-lg font-semibold text-white">
                            {svc.title}
                          </h3>
                          <p className="mt-2 text-xs leading-relaxed text-[#A3A7AD]">
                            {svc.shortDescription}
                          </p>
                        </div>
                        <div className="mt-5 font-mono-tabular text-[11px] font-medium text-ns-accent-soft">
                          View scope &amp; deliverables →
                        </div>
                      </Link>
                    ))}
                  </div>

                  {catServices.length > 6 && (
                    <div className="mt-5">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedGroups((prev) => ({
                            ...prev,
                            [cat.id]: !isExpanded,
                          }))
                        }
                        className="inline-flex h-10 items-center gap-2 border border-white/15 bg-white/[0.03] px-5 text-xs font-semibold text-white transition hover:border-ns-accent hover:text-ns-accent-soft"
                      >
                        {isExpanded
                          ? "Show fewer"
                          : `Show all ${catServices.length} services →`}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <CosmicCtaSection
        headline="Get a free growth audit"
        subheadline="Tell us about your business. We'll review your funnel, search presence, and creatives — and send a tailored plan within one business day."
        ctaLabel="Request free audit"
        ctaHref="/contact"
      />
    </div>
  );
}
