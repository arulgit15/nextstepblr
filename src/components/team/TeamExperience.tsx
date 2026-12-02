"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRight, ExternalLink } from "lucide-react";
import type { TeamMember, TeamPageData } from "@/types/cms";
import { NS_EASE, Reveal } from "@/components/motion/MotionPrimitives";
import { CosmicCtaSection } from "@/components/home/CosmicCtaSection";

export function TeamExperience({
  page,
  members,
}: {
  page: TeamPageData;
  members: TeamMember[];
}) {
  const heroRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end end"],
  });

  const leftWordX = useTransform(scrollYProgress, [0, 0.58], ["0vw", "-26vw"]);
  const rightWordX = useTransform(scrollYProgress, [0, 0.58], ["0vw", "26vw"]);
  const wordOpacity = useTransform(scrollYProgress, [0.15, 0.65], [1, 0.16]);
  const panelScale = useTransform(scrollYProgress, [0.06, 0.7], [0.18, 1]);
  const panelOpacity = useTransform(scrollYProgress, [0.1, 0.44], [0, 1]);

  const wordmark = page.heroWordmark || "TEAM";
  const half = Math.ceil(wordmark.length / 2);
  const leftText = wordmark.slice(0, half);
  const rightText = wordmark.slice(half);

  const founders = members.filter((m) => m.isFounder);
  const specialists = members.filter((m) => !m.isFounder);

  function handleEyeTrack(e: React.MouseEvent<HTMLElement>) {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 6;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 6;
    setEyeOffset({ x: nx, y: ny });
  }

  return (
    <div className="bg-[var(--ns-bg)]" onMouseMove={handleEyeTrack}>
      {/* 1. Kinetic Split-Word TEAM Hero + Center Tile Expansion */}
      <section ref={heroRef} className="relative h-[185vh] bg-[var(--ns-bg)]">
        <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden px-4 sm:px-8">
          <div className="flex select-none items-center justify-center text-[22vw] font-semibold leading-none tracking-[-0.04em] text-white sm:text-[16vw]">
            <motion.span
              style={
                prefersReduced
                  ? undefined
                  : { x: leftWordX, opacity: wordOpacity }
              }
              className="inline-block"
            >
              {leftText}
            </motion.span>
            <motion.span
              style={
                prefersReduced
                  ? undefined
                  : { x: rightWordX, opacity: wordOpacity }
              }
              className="inline-block"
            >
              {rightText}
            </motion.span>
          </div>

          <motion.div
            style={
              prefersReduced
                ? undefined
                : { scale: panelScale, opacity: panelOpacity }
            }
            className="ns-glass-accent ns-glow-travel absolute z-20 flex w-[92%] max-w-[1060px] flex-col items-center justify-center rounded-[32px] px-8 py-14 text-center sm:py-20"
          >
            <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              {page.heroTitle}
            </h1>
            <p className="mt-4 max-w-[56ch] text-sm text-[#B5BAC2] sm:text-base">
              {page.heroSubtitle}
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. Founders Row */}
      <section className="mx-auto max-w-[1100px] px-4 py-16 sm:px-8">
        <Reveal className="text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            {page.foundersHeading}
          </h2>
          <p className="mt-2 text-xs text-[#A3A7AD] sm:text-sm">
            {page.foundersSubtitle}
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {founders.map((f, idx) => (
            <Reveal key={f.id} delay={idx * 0.08}>
              <div className="ns-glass group relative overflow-hidden rounded-[28px] p-6 transition hover:border-ns-accent/50 hover:shadow-[0_0_28px_-8px_rgba(var(--ns-accent-rgb), )]">
                <div className="flex flex-col items-center gap-6 sm:flex-row">
                  <div className="relative h-44 w-36 shrink-0 overflow-hidden rounded-[999px] border border-white/10 bg-[#101210]">
                    <img
                      src={f.photoUrl || "/images/team-1.svg"}
                      alt={f.name}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div>
                    <span className="inline-flex rounded-full border border-ns-accent/40 bg-ns-accent/10 px-3 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-ns-accent">
                      {f.role}
                    </span>
                    <h3 className="mt-3 text-2xl font-semibold text-white">
                      {f.name}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#A3A7AD] sm:text-sm">
                      {f.bio}
                    </p>
                    {f.linkedinUrl && (
                      <a
                        href={f.linkedinUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-3 inline-flex items-center gap-1 text-[11px] font-medium text-ns-accent hover:underline"
                      >
                        <span>LinkedIn</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 3. Staggered Capsule-Shaped Team Portrait Grid with Tilted Spring Stickers */}
      <section className="mx-auto max-w-[1320px] px-4 py-20 sm:px-8">
        <Reveal className="text-center">
          <span className="inline-flex rounded-full border border-white/10 bg-white/[0.04] px-4 py-1 text-[11px] font-medium text-[#D4D6DA]">
            Our team
          </span>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            {page.teamHeading}
          </h2>
          <p className="mt-2 text-sm text-[#A3A7AD]">{page.teamSubtitle}</p>
        </Reveal>

        <div className="mt-14 grid grid-cols-2 gap-x-5 gap-y-12 sm:grid-cols-3 lg:grid-cols-5">
          {specialists.map((member, idx) => {
            const isHovered = hoveredId === member.id;
            const staggerOffset = idx % 2 === 1 ? "lg:mt-10" : "";
            const tiltAngle = idx % 2 === 0 ? -6 : 6;

            return (
              <motion.div
                key={member.id}
                initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.6,
                  delay: (idx % 5) * 0.06,
                  ease: NS_EASE,
                }}
                onMouseEnter={() => setHoveredId(member.id)}
                onMouseLeave={() => setHoveredId(null)}
                className={`group relative flex flex-col items-center text-center ${staggerOffset}`}
              >
                <div className="mb-3">
                  <div className="text-xs font-semibold uppercase tracking-[0.14em] text-white">
                    {member.name}
                  </div>
                  <div className="mt-0.5 text-[11px] text-[#8B919A]">
                    {member.role}
                  </div>
                </div>

                {/* Capsule Wrapper (allows tilted sticker outside clip mask) */}
                <div className="relative w-full max-w-[215px]">
                  <div className="ns-glass relative aspect-[3/4.2] w-full overflow-hidden rounded-[999px] transition duration-300 group-hover:-translate-y-1.5 group-hover:border-ns-accent/60">
                    <img
                      src={member.photoUrl || "/images/team-3.svg"}
                      alt={member.name}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* Floating Tilted Speech-Bubble Sticker */}
                  {member.hoverSticker && (
                    <motion.div
                      initial={false}
                      animate={
                        isHovered
                          ? { opacity: 1, y: 0, scale: 1, rotate: tiltAngle }
                          : { opacity: 0, y: 10, scale: 0.8, rotate: 0 }
                      }
                      transition={{ type: "spring", stiffness: 280, damping: 18 }}
                      className="pointer-events-none absolute -right-2 top-8 z-20 max-w-[145px] rounded-2xl border border-black/10 bg-ns-accent px-3 py-2 text-[11px] font-bold leading-tight text-ns-accent-ink shadow-[0_10px_24px_rgba(0,0,0,0.65)]"
                    >
                      {member.hoverSticker}
                    </motion.div>
                  )}
                </div>
              </motion.div>
            );
          })}

          {/* Hiring Card with Cursor-Tracking & Blinking Eyes */}
          {page.hiringCard.enabled && (
            <div className="flex flex-col items-center text-center lg:mt-10">
              <div className="mb-3">
                <div className="text-xs font-semibold uppercase tracking-[0.14em] text-ns-accent">
                  {page.hiringCard.title}
                </div>
                <div className="mt-0.5 text-[11px] text-[#8B919A]">
                  {page.hiringCard.subtitle}
                </div>
              </div>

              <Link
                href={page.hiringCard.ctaHref || "/contact"}
                className="ns-glass-accent ns-glow-travel group flex aspect-[3/4.2] w-full max-w-[215px] flex-col items-center justify-center rounded-[999px] p-6 transition hover:-translate-y-1.5"
              >
                <div className="flex items-center gap-3">
                  <span className="animate-ns-blink flex h-8 w-6 items-center justify-center rounded-full bg-white">
                    <span
                      style={{
                        transform: `translate(${eyeOffset.x}px, ${eyeOffset.y}px)`,
                      }}
                      className="h-2.5 w-2.5 rounded-full bg-[var(--ns-bg)] transition-transform duration-75"
                    />
                  </span>
                  <span className="animate-ns-blink flex h-8 w-6 items-center justify-center rounded-full bg-white">
                    <span
                      style={{
                        transform: `translate(${eyeOffset.x}px, ${eyeOffset.y}px)`,
                      }}
                      className="h-2.5 w-2.5 rounded-full bg-[var(--ns-bg)] transition-transform duration-75"
                    />
                  </span>
                </div>
                <span className="mt-6 inline-flex items-center gap-1 rounded-full bg-ns-accent px-4 py-1.5 text-[11px] font-semibold text-black transition group-hover:bg-white">
                  <span>{page.hiringCard.ctaLabel}</span>
                  <ArrowRight className="h-3 w-3" />
                </span>
              </Link>
            </div>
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
