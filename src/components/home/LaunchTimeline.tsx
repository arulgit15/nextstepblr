"use client";

import React, { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import type { HomepageData } from "@/types/cms";
import { NS_EASE, Reveal } from "@/components/motion/MotionPrimitives";

export function LaunchTimeline({
  data,
}: {
  data: HomepageData["launchTimeline"];
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [progress, setProgress] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const xShift = useTransform(scrollYProgress, [0, 1], ["12%", "-66%"]);
  const lineScale = useTransform(scrollYProgress, [0, 1], [0.04, 1]);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setProgress(v);
  });

  return (
    <section className="relative bg-[var(--ns-bg)]">
      {/* Intro Heading scrolls naturally above the sticky horizontal scrub */}
      <div className="hidden bg-[var(--ns-bg)] px-8 pt-24 pb-8 text-center md:block">
        <Reveal className="mx-auto max-w-[900px]">
          <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-[#D4D6DA]">
            {data.badge}
          </span>
          <h2 className="mt-5 text-5xl font-semibold tracking-[-0.03em] text-white lg:text-6xl">
            {data.headline}
          </h2>
          <p className="mx-auto mt-4 max-w-[60ch] text-sm leading-relaxed text-[#A3A7AD] lg:text-base">
            {data.description}
          </p>
        </Reveal>
      </div>

      {/* Desktop Scroll-Scrubbed Horizontal Timeline */}
      <div ref={containerRef} className="relative hidden h-[280vh] md:block">
        <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
          <div className="relative w-full py-24">
            {/* Base hairline track */}
            <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-white/12" />

            {/* Illuminated green progress beam */}
            <motion.div
              style={
                prefersReduced
                  ? undefined
                  : { scaleX: lineScale, transformOrigin: "left center" }
              }
              className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 bg-gradient-to-r from-ns-accent/40 via-ns-accent to-ns-accent-soft shadow-[0_0_20px_rgba(var(--ns-accent-rgb), )]"
            />

            <motion.div
              style={prefersReduced ? undefined : { x: xShift }}
              className="flex w-max items-center gap-28 px-[22vw]"
            >
              {data.milestones.map((m, idx) => {
                const count = Math.max(1, data.milestones.length - 1);
                const nodePos = idx / count;
                const dist = Math.abs(progress - nodePos);
                const isNearCenter = dist < 0.14;
                const isPassed = progress >= nodePos - 0.05;
                const isTop = idx % 2 === 1;

                return (
                  <div
                    key={m.id}
                    className="relative flex w-[300px] shrink-0 flex-col items-center"
                  >
                    <div
                      className={`absolute left-1/2 w-[290px] -translate-x-1/2 text-center transition-all duration-300 ${
                        isTop ? "bottom-14" : "bottom-32"
                      }`}
                      style={{
                        opacity: isNearCenter ? 1 : isPassed ? 0.65 : 0.25,
                        transform: `translateX(-50%) scale(${
                          isNearCenter ? 1.05 : 0.96
                        })`,
                      }}
                    >
                      <p
                        className={`text-sm font-semibold uppercase tracking-[0.06em] lg:text-base ${
                          m.highlight || isNearCenter
                            ? "text-ns-accent"
                            : "text-white"
                        }`}
                      >
                        {m.title}
                      </p>
                      <p className="mt-1.5 text-xs text-[#8B919A]">
                        {m.caption}
                      </p>
                    </div>

                    {/* Vertical Stem */}
                    <div
                      className={`w-[1px] transition-all duration-300 ${
                        isTop ? "h-12" : "h-28"
                      } -translate-y-1/2 ${
                        isPassed
                          ? "bg-gradient-to-t from-ns-accent to-ns-accent/20"
                          : "bg-white/15"
                      }`}
                    />

                    {/* Timeline Node Dot */}
                    <div
                      className={`relative z-10 h-4 w-4 rounded-full border transition-all duration-300 ${
                        isNearCenter || m.highlight
                          ? "scale-125 border-ns-accent bg-ns-accent shadow-[0_0_24px_rgba(var(--ns-accent-rgb), )]"
                          : isPassed
                          ? "border-ns-accent bg-[#162410]"
                          : "border-white/25 bg-[var(--ns-bg)]"
                      }`}
                    />
                  </div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Mobile Clean Vertical Rail (< 768px) */}
      <div className="px-4 py-20 md:hidden">
        <div className="text-center">
          <span className="inline-flex rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1 text-[11px] font-medium text-[#D4D6DA]">
            {data.badge}
          </span>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white">
            {data.headline}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#A3A7AD]">
            {data.description}
          </p>
        </div>

        <div className="relative mt-10 space-y-6 border-l border-ns-accent/35 pl-6">
          {data.milestones.map((m, idx) => (
            <motion.div
              key={m.id}
              initial={prefersReduced ? false : { opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05, ease: NS_EASE }}
              className="relative"
            >
              <span
                className={`absolute -left-[29px] top-1.5 h-3 w-3 rounded-full border ${
                  m.highlight
                    ? "border-ns-accent bg-ns-accent shadow-[0_0_12px_var(--ns-accent)]"
                    : "border-ns-accent/70 bg-[var(--ns-bg)]"
                }`}
              />
              <h3
                className={`text-sm font-semibold uppercase tracking-wide ${
                  m.highlight ? "text-ns-accent" : "text-white"
                }`}
              >
                {m.title}
              </h3>
              <p className="mt-1 text-xs text-[#A3A7AD]">{m.caption}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
