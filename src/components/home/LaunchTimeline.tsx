"use client";

import React, { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import type { HomepageData } from "@/types/cms";
import { ClipReveal, NS_EASE } from "@/components/motion/MotionPrimitives";
import { TiltSpotlightCard } from "@/components/motion/TiltSpotlightCard";
import { KineticCounter } from "@/components/motion/KineticCounter";

export function LaunchTimeline({
  data,
}: {
  data: HomepageData["launchTimeline"];
}) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 75%", "end 70%"],
  });
  const spineScaleY = useTransform(scrollYProgress, [0, 1], [0.06, 1]);
  const tracerTop = useTransform(scrollYProgress, [0, 1], ["4%", "94%"]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-b border-white/[0.08] bg-[#040406] py-20 sm:py-28"
    >
      {/* Brushed Anodized Precision Backdrop Texture */}
      <img
        src="/images/process-bg.webp"
        alt=""
        width={1280}
        height={800}
        decoding="async"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.14]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_50%,rgba(4,4,6,0.4),rgba(4,4,6,0.92)_75%)]"
      />
      <div className="relative z-10 mx-auto grid max-w-[1360px] grid-cols-1 gap-12 px-4 sm:px-8 lg:grid-cols-12 lg:gap-16">
        {/* Left Sticky Editorial Index */}
        <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          <span className="inline-flex items-center gap-2 border border-white/12 bg-white/[0.03] px-3.5 py-1 font-mono-tabular text-[11px] uppercase tracking-[0.18em] text-ns-accent-soft">
            {data.badge}
          </span>
          <h2 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
            {data.headline}
          </h2>
          <p className="mt-4 max-w-[44ch] text-sm leading-relaxed text-[#A3A7AD] sm:text-base">
            {data.description}
          </p>

          {/* Animated Vertical Laser Spine Gauge */}
          <div className="mt-8 hidden items-center gap-4 lg:flex">
            <div className="relative h-36 w-[2px] bg-white/10">
              <motion.div
                style={
                  prefersReduced
                    ? { scaleY: 1, transformOrigin: "top center" }
                    : { scaleY: spineScaleY, transformOrigin: "top center" }
                }
                className="absolute inset-0 bg-ns-accent"
              />
              {!prefersReduced && (
                <motion.span
                  style={{ top: tracerTop }}
                  className="pointer-events-none absolute -left-[4px] h-2.5 w-2.5 rounded-full bg-ns-accent shadow-[0_0_12px_rgb(var(--ns-accent-rgb))]"
                />
              )}
            </div>
            <div className="space-y-1 font-mono-tabular text-[11px] text-[#9CA3AF]">
              <div className="text-white font-semibold">
                <KineticCounter value={`${data.milestones.length}`} /> Execution Phases
              </div>
              <div>Weekly compound shipping cycle</div>
            </div>
          </div>
        </div>

        {/* Right Alternating Cadence Milestones */}
        <div className="space-y-4 lg:col-span-7">
          {data.milestones.map((m, idx) => {
            const indented = idx % 2 === 1;
            return (
              <ClipReveal key={m.id} delay={Math.min(idx * 0.05, 0.2)}>
                <TiltSpotlightCard
                  accentGlow={m.highlight}
                  className={`relative border p-6 transition-colors ${
                    m.highlight
                      ? "ns-panel-accent"
                      : "border-white/10 bg-[#0A0B0E]/95 hover:border-white/25"
                  } ${indented ? "md:ml-10" : "md:mr-10"}`}
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center font-mono-tabular text-xs font-semibold ${
                          m.highlight
                            ? "bg-ns-accent text-ns-accent-ink"
                            : "border border-white/12 bg-black text-ns-accent-soft"
                        }`}
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <h3 className="text-lg font-semibold text-white sm:text-xl">
                        {m.title}
                      </h3>
                    </div>

                    {m.highlight && (
                      <span className="inline-flex w-fit items-center gap-1.5 bg-ns-accent/15 px-2.5 py-0.5 font-mono-tabular text-[10px] font-semibold uppercase tracking-[0.14em] text-ns-accent-soft">
                        Key milestone
                      </span>
                    )}
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#B5BAC2] sm:pl-12 sm:text-sm">
                    {m.caption}
                  </p>
                </TiltSpotlightCard>
              </ClipReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
