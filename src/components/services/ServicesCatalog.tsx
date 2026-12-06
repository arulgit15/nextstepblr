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
import { HeroIllustrationStage } from "@/components/motion/HeroIllustrationStage";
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
      <section className="relative overflow-hidden border-b border-black/10 bg-[var(--ns-bg)] px-4 pt-24 pb-12 sm:px-8 lg:pt-28 lg:pb-14">
        <SignalGridBackdrop variant="diagonal" />

        <div className="relative z-10 mx-auto max-w-[1360px]">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <span className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.2em] text-ns-accent-soft">
                Service Directory
              </span>
              <h1 className="mt-4 text-5xl font-semibold leading-[1.01] tracking-[-0.035em] text-[#090A0E] sm:text-6xl lg:text-[4.35rem]">
                Every service{" "}
                <span className="font-editorial font-normal italic text-ns-accent">
                  from one team.
                </span>
              </h1>
              <p className="mt-5 max-w-[58ch] text-sm leading-relaxed text-[#454A57] sm:text-base">
                Strategy, search, ads, social, design, engineering, production, and
                CRM — run by one unified studio so every channel executes the same
                plan.
              </p>
              <a
                href="#service-groups"
                className="mt-8 inline-flex h-11 items-center gap-2 border border-ns-accent bg-ns-accent px-6 text-xs font-semibold uppercase tracking-[0.08em] text-ns-accent-ink transition hover:border-[#090A0E] hover:bg-[#090A0E] hover:text-white"
              >
                <span>Browse discipline index</span>
                <ArrowDown className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="lg:col-span-4">
              <HeroIllustrationStage
                src="/images/services-ecosystem-character.webp"
                alt="Connected performance marketing, creative video, and growth systems"
                width={664}
                height={380}
                maxWidthClass="max-w-[290px] sm:max-w-[320px]"
                topBadge={{
                  icon: "sparkles",
                  eyebrow: "Connected System",
                  label: `${categories.length} Service Groups`,
                }}
                bottomBadge={{ label: "Zero Silos" }}
              />
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-2.5 border-t border-black/10 pt-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.slice(0, 6).map((c, idx) => {
              const count = services.filter((s) => s.categoryId === c.id).length;
              return (
                <a
                  key={c.id}
                  href={`#${c.slug}`}
                  className="group flex items-center justify-between border border-black/[0.08] bg-[#FAFBFD] px-4 py-3 text-xs transition hover:border-ns-accent hover:bg-white"
                >
                  <span className="flex items-center gap-2.5 font-medium text-[#090A0E]">
                    <span className="font-mono-tabular text-[10px] font-semibold text-ns-accent-soft">
                      0{idx + 1}
                    </span>
                    <span className="truncate">{c.name}</span>
                  </span>
                  <span className="font-mono-tabular shrink-0 text-[11px] text-[#525866] group-hover:text-ns-accent-soft">
                    {count} →
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4-Column Monospace Ledger Strip */}
      <section className="relative overflow-hidden border-b border-black/10 bg-[#F6F7F9] px-4 py-8 sm:px-8">
        <SectionAtmosphere texture="scanlines" glow="center" horizonTop intensity="subtle" />
        <div className="relative z-10 mx-auto grid max-w-[1360px] grid-cols-2 gap-6 divide-black/10 sm:grid-cols-4 sm:divide-x">
          <div className="sm:pr-6">
            <div className="font-mono-tabular text-[10px] font-semibold uppercase tracking-[0.18em] text-[#525866]">
              Services
            </div>
            <div className="font-mono-tabular mt-1 text-2xl font-semibold text-[#090A0E] sm:text-3xl">
              <KineticCounter value={`${services.length}`} />
            </div>
          </div>
          <div className="sm:px-6">
            <div className="font-mono-tabular text-[10px] font-semibold uppercase tracking-[0.18em] text-[#525866]">
              Service Groups
            </div>
            <div className="font-mono-tabular mt-1 text-2xl font-semibold text-[#090A0E] sm:text-3xl">
              <KineticCounter value={`${categories.length}`} />
            </div>
          </div>
          <div className="sm:px-6">
            <div className="font-mono-tabular text-[10px] font-semibold uppercase tracking-[0.18em] text-[#525866]">
              Industries Served
            </div>
            <div className="font-mono-tabular mt-1 text-2xl font-semibold text-ns-accent-soft sm:text-3xl">
              <KineticCounter value={`${industriesCount}+`} />
            </div>
          </div>
          <div className="sm:pl-6">
            <div className="font-mono-tabular text-[10px] font-semibold uppercase tracking-[0.18em] text-[#525866]">
              Studio HQ
            </div>
            <div className="mt-1 text-lg font-semibold text-[#090A0E] sm:text-xl">
              {locationText}
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Left Sidebar + Bordered 2-Column Directory Matrix */}
      <section id="service-groups" className="relative overflow-hidden bg-[var(--ns-bg)] px-4 py-20 sm:px-8">
        <SectionAtmosphere texture="dots" glow="top-right" horizonTop intensity="subtle" />
        <div className="relative z-10 mx-auto max-w-[1360px] divide-y divide-black/10">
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
                  <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#090A0E] sm:text-4xl">
                    {cat.name}
                  </h2>
                  <p className="mt-3 max-w-[38ch] text-xs leading-relaxed text-[#454A57] sm:text-sm">
                    {cat.shortDescription}
                  </p>
                </Reveal>

                <div className="lg:col-span-8">
                  <div className="grid grid-cols-1 divide-y divide-black/10 border border-black/12 bg-white shadow-[0_18px_40px_-24px_rgba(9,10,14,0.12)] sm:grid-cols-2 sm:divide-x sm:divide-y">
                    {visibleServices.map((svc, idx) => (
                      <Link
                        key={svc.id}
                        href={`/services/${svc.slug}`}
                        className="group flex flex-col justify-between p-6 transition hover:bg-[#F6F7F9]"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-3">
                            <span className="font-mono-tabular text-xs font-semibold text-[#525866] group-hover:text-ns-accent-soft">
                              {String(idx + 1).padStart(2, "0")}
                            </span>
                            {svc.imageUrl ? (
                              <div className="h-8 w-14 overflow-hidden border border-black/15 bg-[#090A0E]">
                                <img
                                  src={svc.imageUrl}
                                  alt=""
                                  width={112}
                                  height={64}
                                  decoding="async"
                                  className="h-full w-full object-cover opacity-85 transition duration-500 group-hover:scale-110 group-hover:opacity-100"
                                />
                              </div>
                            ) : (
                              <ArrowRight className="h-4 w-4 text-[#525866] transition group-hover:translate-x-1 group-hover:text-ns-accent-soft" />
                            )}
                          </div>
                          <h3 className="mt-4 text-lg font-semibold text-[#090A0E]">
                            {svc.title}
                          </h3>
                          <p className="mt-2 text-xs leading-relaxed text-[#454A57]">
                            {svc.shortDescription}
                          </p>
                        </div>
                        <div className="mt-5 font-mono-tabular text-[11px] font-semibold text-ns-accent-soft">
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
                        className="inline-flex h-10 items-center gap-2 border border-black/15 bg-white px-5 text-xs font-semibold text-[#090A0E] transition hover:border-ns-accent hover:text-ns-accent-soft"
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
