"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import type { ServiceCategory, ServiceItem } from "@/types/cms";
import { PlanetaryHorizon } from "@/components/cosmic/PlanetaryHorizon";
import { Reveal } from "@/components/motion/MotionPrimitives";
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
      {/* Hero */}
      <section className="relative flex min-h-[78dvh] flex-col items-center justify-center overflow-hidden bg-[var(--ns-bg)] px-4 pt-28 pb-24 text-center sm:px-8">
        <PlanetaryHorizon intensity="strong" />
        <Reveal className="relative z-10 mx-auto max-w-[820px]">
          <h1 className="text-5xl font-semibold leading-[1.04] tracking-[-0.035em] text-white sm:text-7xl">
            Every service <br />
            <span className="font-editorial font-normal italic text-ns-accent">
              from one team.
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-[56ch] text-sm text-[#B5BAC2] sm:text-base">
            Strategy, search, ads, social, design, engineering, production, and
            CRM — run by one unified studio so every channel executes the same
            plan.
          </p>
          <a
            href="#service-groups"
            className="ns-glass-accent ns-glow-travel mt-8 inline-flex h-11 items-center gap-2 rounded-full px-6 text-xs font-semibold text-white transition hover:bg-ns-accent hover:text-black"
          >
            <span>Know more</span>
            <ArrowDown className="h-3.5 w-3.5" />
          </a>
        </Reveal>
      </section>

      {/* 4-Column Agency Stats Strip */}
      <section className="border-y border-white/8 bg-[var(--ns-bg)] px-4 py-10 sm:px-8">
        <div className="mx-auto grid max-w-[1280px] grid-cols-2 gap-6 sm:grid-cols-4">
          <div>
            <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8B919A]">
              Services
            </div>
            <div className="font-mono-tabular mt-1 text-2xl font-semibold text-white sm:text-3xl">
              {services.length}
            </div>
          </div>
          <div>
            <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8B919A]">
              Service Groups
            </div>
            <div className="font-mono-tabular mt-1 text-2xl font-semibold text-white sm:text-3xl">
              {categories.length}
            </div>
          </div>
          <div>
            <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8B919A]">
              Industries Served
            </div>
            <div className="font-mono-tabular mt-1 text-2xl font-semibold text-white sm:text-3xl">
              {industriesCount}+
            </div>
          </div>
          <div>
            <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8B919A]">
              Studio HQ
            </div>
            <div className="mt-1 text-lg font-semibold text-white sm:text-xl">
              {locationText}
            </div>
          </div>
        </div>
      </section>

      {/* Categorized Service Groups */}
      <section id="service-groups" className="bg-[var(--ns-bg)] px-4 py-20 sm:px-8">
        <div className="mx-auto max-w-[1280px] space-y-20">
          {categories.map((cat) => {
            const catServices = services.filter((s) => s.categoryId === cat.id);
            if (catServices.length === 0) return null;
            const isExpanded = Boolean(expandedGroups[cat.id]);
            const visibleServices = isExpanded
              ? catServices
              : catServices.slice(0, 6);

            return (
              <div key={cat.id} id={cat.slug} className="scroll-mt-28">
                <Reveal className="mb-8 text-center">
                  <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                    {cat.name}
                  </h2>
                  <p className="mx-auto mt-2 max-w-[56ch] text-xs text-[#A3A7AD] sm:text-sm">
                    {cat.shortDescription}
                  </p>
                </Reveal>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {visibleServices.map((svc, idx) => (
                    <Reveal key={svc.id} delay={idx * 0.04}>
                      <Link
                        href={`/services/${svc.slug}`}
                        className="ns-glass group flex h-full flex-col justify-between rounded-[20px] p-6 transition hover:border-ns-accent/45 hover:bg-ns-accent/[0.04]"
                      >
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="font-mono-tabular text-xs font-semibold text-[#8B919A] group-hover:text-ns-accent">
                              {String(idx + 1).padStart(2, "0")}
                            </span>
                            <ArrowRight className="h-4 w-4 text-[#8B919A] transition group-hover:translate-x-1 group-hover:text-ns-accent" />
                          </div>
                          <h3 className="mt-4 text-lg font-semibold text-white">
                            {svc.title}
                          </h3>
                          <p className="mt-2 text-xs leading-relaxed text-[#A3A7AD]">
                            {svc.shortDescription}
                          </p>
                        </div>
                        <div className="mt-5 flex items-center gap-2 text-[11px] font-medium text-ns-accent">
                          <span>Explore deliverables & process</span>
                        </div>
                      </Link>
                    </Reveal>
                  ))}
                </div>

                {catServices.length > 6 && (
                  <div className="mt-6 text-center">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedGroups((prev) => ({
                          ...prev,
                          [cat.id]: !isExpanded,
                        }))
                      }
                      className="ns-glass inline-flex h-10 items-center gap-2 rounded-full px-5 text-xs font-medium text-white hover:border-ns-accent/50"
                    >
                      {isExpanded
                        ? "Show fewer"
                        : `Show all ${catServices.length} →`}
                    </button>
                  </div>
                )}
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
