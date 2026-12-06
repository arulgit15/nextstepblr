"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import type { TeamMember, TeamPageData } from "@/types/cms";
import { SignalGridBackdrop } from "@/components/cosmic/SignalGridBackdrop";
import { SectionAtmosphere } from "@/components/cosmic/SectionAtmosphere";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { TiltSpotlightCard } from "@/components/motion/TiltSpotlightCard";
import { KineticCounter } from "@/components/motion/KineticCounter";
import { CosmicCtaSection } from "@/components/home/CosmicCtaSection";

function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || "")
    .join("");
}

export function TeamExperience({
  page,
  members,
}: {
  page: TeamPageData;
  members: TeamMember[];
}) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const founders = members.filter((m) => m.isFounder);
  const specialists = members.filter((m) => !m.isFounder);

  return (
    <div className="bg-[var(--ns-bg)]">
      {/* 1. Asymmetric Studio Masthead */}
      <section className="relative overflow-hidden border-b border-black/10 bg-[var(--ns-bg)] px-4 pt-24 pb-12 sm:px-8 lg:pt-28 lg:pb-14">
        <SignalGridBackdrop variant="grid" />

        <div className="relative z-10 mx-auto grid max-w-[1360px] grid-cols-1 items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <span className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.2em] text-ns-accent-soft">
              People · {page.heroWordmark || "STUDIO TEAM"}
            </span>
            <h1 className="mt-4 text-4xl font-semibold leading-[1.03] tracking-[-0.035em] text-[#090A0E] sm:text-6xl lg:text-7xl">
              {page.heroTitle}
            </h1>
          </div>

          <div className="lg:col-span-4">
            <TiltSpotlightCard accentGlow className="ns-panel-accent p-6">
              <div className="font-mono-tabular text-2xl font-semibold text-[#090A0E]">
                {members.length > 0 ? (
                  <>
                    <KineticCounter value={String(members.length).padStart(2, "0")} />{" "}
                    Team Members
                  </>
                ) : (
                  "NextStep Studio"
                )}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#454A57] sm:text-sm">
                {page.heroSubtitle}
              </p>
            </TiltSpotlightCard>
          </div>
        </div>
      </section>

      {/* 2. Leadership Split Frames */}
      {founders.length > 0 && (
      <section className="relative overflow-hidden border-b border-black/[0.08] bg-[#F6F7F9] px-4 py-20 sm:px-8">
        <SectionAtmosphere texture="rings" glow="top-right" horizonTop intensity="subtle" />
        <div className="relative z-10 mx-auto max-w-[1280px]">
          <Reveal className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.2em] text-ns-accent-soft">
                Leadership
              </span>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#090A0E] sm:text-5xl">
                {page.foundersHeading}
              </h2>
            </div>
            <p className="max-w-[44ch] text-xs text-[#454A57] sm:text-sm">
              {page.foundersSubtitle}
            </p>
          </Reveal>

          <div className="grid grid-cols-1 divide-y divide-black/10 border border-black/12 bg-white shadow-[0_18px_40px_-24px_rgba(9,10,14,0.12)] lg:grid-cols-2 lg:divide-x lg:divide-y-0">
            {founders.map((f) => (
              <TiltSpotlightCard
                key={f.id}
                accentGlow
                className="group grid grid-cols-1 gap-6 p-6 sm:grid-cols-12 sm:items-center sm:p-8"
              >
                <div className="relative overflow-hidden border border-black/15 bg-[#090A0E] sm:col-span-5">
                  <div className="relative flex aspect-[4/5] w-full items-center justify-center overflow-hidden">
                    {f.photoUrl ? (
                      <>
                        <img
                          src={f.photoUrl}
                          alt={f.name}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"
                        />
                      </>
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-[#090A0E] p-6 text-center">
                        <span className="flex h-20 w-20 items-center justify-center border border-ns-accent/65 bg-ns-accent/15 font-editorial text-3xl italic text-white">
                          {getInitials(f.name)}
                        </span>
                        <span className="mt-3 font-mono-tabular text-[10px] uppercase tracking-[0.2em] text-[#FF6B6B]">
                          {f.role}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="sm:col-span-7">
                  <span className="inline-flex border border-ns-accent/35 bg-ns-accent/10 px-3 py-0.5 font-mono-tabular text-[10px] font-semibold uppercase tracking-wider text-ns-accent-soft">
                    {f.role}
                  </span>
                  <h3 className="mt-3 text-2xl font-semibold text-[#090A0E]">
                    {f.name}
                  </h3>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#454A57] sm:text-sm">
                    {f.bio}
                  </p>
                  {f.linkedinUrl && (
                    <a
                      href={f.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 font-mono-tabular text-xs font-semibold text-ns-accent-soft hover:text-[#090A0E]"
                    >
                      <span>LinkedIn</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </TiltSpotlightCard>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* 3. Architectural Specialist Directory Grid */}
      <section className="relative overflow-hidden px-4 py-20 sm:px-8 sm:py-24">
        <SectionAtmosphere texture="dots" glow="bottom-left" horizonTop intensity="subtle" />
        <div className="relative z-10 mx-auto max-w-[1360px]">
        {specialists.length > 0 && (
        <>
        <Reveal className="mb-12 flex flex-col justify-between gap-4 border-b border-black/10 pb-8 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.2em] text-[#525866]">
              Our Team
            </span>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#090A0E] sm:text-5xl">
              {page.teamHeading}
            </h2>
          </div>
          <p className="max-w-[44ch] text-xs text-[#454A57] sm:text-sm">
            {page.teamSubtitle}
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {specialists.map((member, idx) => {
            const isHovered = hoveredId === member.id;
            return (
              <TiltSpotlightCard
                key={member.id}
                className="group relative flex flex-col border border-black/12 bg-white transition duration-300 hover:border-ns-accent"
              >
                <div
                  onMouseEnter={() => setHoveredId(member.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className="flex flex-1 flex-col"
                >
                <div className="relative flex aspect-[4/4.6] w-full items-center justify-center overflow-hidden border-b border-black/10 bg-[#090A0E]">
                  {member.photoUrl ? (
                    <>
                      <img
                        src={member.photoUrl}
                        alt={member.name}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent"
                      />
                    </>
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-[#090A0E] p-5 text-center">
                      <span className="flex h-16 w-16 items-center justify-center border border-ns-accent/60 bg-ns-accent/15 font-editorial text-2xl italic text-white">
                        {getInitials(member.name)}
                      </span>
                    </div>
                  )}

                  {/* Index corner stamp */}
                  <span className="font-mono-tabular absolute top-3 left-3 border border-black/15 bg-white px-2 py-0.5 text-[10px] font-semibold text-[#090A0E]">
                    0{idx + 1}
                  </span>

                  {/* Crisp High-Contrast Hover Sticker */}
                  {member.hoverSticker && (
                    <div
                      className={`pointer-events-none absolute right-3 bottom-3 max-w-[180px] border border-black/15 bg-ns-accent px-3 py-1.5 text-[11px] font-bold leading-tight text-ns-accent-ink shadow-xl transition-all duration-200 ${
                        isHovered
                          ? "translate-y-0 opacity-100"
                          : "translate-y-2 opacity-0"
                      }`}
                    >
                      {member.hoverSticker}
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="text-base font-semibold text-[#090A0E]">
                      {member.name}
                    </h3>
                    <div className="mt-1 font-mono-tabular text-[11px] font-semibold text-ns-accent-soft">
                      {member.role}
                    </div>
                    {member.bio && (
                      <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-[#454A57]">
                        {member.bio}
                      </p>
                    )}
                  </div>

                  {member.linkedinUrl && (
                    <a
                      href={member.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-4 inline-flex w-fit items-center gap-1 font-mono-tabular text-[11px] text-[#525866] transition hover:text-ns-accent-soft"
                    >
                      <span>Profile</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
                </div>
              </TiltSpotlightCard>
            );
          })}
        </div>
        </>
        )}

        {/* Full-Width Dotted-Grid Hiring Banner */}
        {page.hiringCard.enabled && (
          <Link
            href={page.hiringCard.ctaHref || "/contact"}
            className="ns-dot-matrix ns-panel-accent group mt-10 flex flex-col items-start justify-between gap-6 p-7 transition sm:flex-row sm:items-center sm:p-10"
          >
            <div>
              <span className="font-mono-tabular text-[10px] font-semibold uppercase tracking-[0.2em] text-ns-accent-soft">
                Open Positions
              </span>
              <h3 className="mt-2 text-2xl font-semibold text-[#090A0E]">
                {page.hiringCard.title}
              </h3>
              <p className="mt-1 text-xs text-[#454A57] sm:text-sm">
                {page.hiringCard.subtitle}
              </p>
            </div>
            <span className="inline-flex h-11 shrink-0 items-center gap-2 bg-ns-accent px-6 text-xs font-semibold uppercase tracking-[0.08em] text-ns-accent-ink transition group-hover:bg-[#090A0E] group-hover:text-white">
              <span>{page.hiringCard.ctaLabel}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        )}
        </div>
      </section>

      <CosmicCtaSection
        headline="Work with our studio"
        subheadline="One dedicated NextStep team ready to design, build, and scale your brand."
        ctaLabel="Let's talk"
        ctaHref="/contact"
      />
    </div>
  );
}
