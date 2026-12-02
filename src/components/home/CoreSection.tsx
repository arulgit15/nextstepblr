"use client";

import React, { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import type { HomepageData } from "@/types/cms";
import { NS_EASE, Reveal } from "@/components/motion/MotionPrimitives";

export function CoreSection({ data }: { data: HomepageData["coreSection"] }) {
  const gridRef = useRef<HTMLDivElement>(null);
  const inView = useInView(gridRef, { once: true, amount: 0.25 });
  const prefersReduced = useReducedMotion();

  return (
    <section className="relative bg-[var(--ns-bg)] py-24 sm:py-32">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
        <Reveal className="text-center">
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-[#8B919A]">
            {data.eyebrow}
          </span>
          <h2 className="mt-3 text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl">
            {data.headline}
          </h2>
        </Reveal>

        <div
          ref={gridRef}
          className="relative mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-0"
        >
          {/* Animated Horizontal Connector Line */}
          <motion.div
            aria-hidden="true"
            initial={prefersReduced ? false : { scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : undefined}
            transition={{ duration: 1.0, ease: NS_EASE }}
            style={{ transformOrigin: "left center" }}
            className="pointer-events-none absolute inset-x-0 top-[76px] hidden h-px bg-gradient-to-r from-ns-accent/60 via-white/20 to-ns-accent/60 lg:block"
          />

          {data.pillars.map((pillar, idx) => (
            <motion.div
              key={pillar.letter}
              initial={prefersReduced ? false : { opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : undefined}
              transition={{
                duration: 0.75,
                delay: idx * 0.08,
                ease: NS_EASE,
              }}
              className="relative border-t border-white/10 pt-8 lg:border-t-0 lg:border-r lg:border-white/8 lg:px-7 lg:pt-0 lg:last:border-r-0"
            >
              {/* Giant Watermark Letter */}
              <motion.div
                aria-hidden="true"
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                animate={inView ? { opacity: 1, y: 0 } : undefined}
                transition={{
                  duration: 0.9,
                  delay: 0.12 + idx * 0.08,
                  ease: NS_EASE,
                }}
                className="pointer-events-none select-none text-7xl font-bold leading-none text-white/[0.06] sm:text-8xl"
              >
                {pillar.letter}
              </motion.div>

              {/* Pop-in Green Timeline Node */}
              <motion.div
                initial={prefersReduced ? false : { scale: 0 }}
                animate={inView ? { scale: 1 } : undefined}
                transition={{
                  duration: 0.45,
                  delay: 0.25 + idx * 0.1,
                  ease: NS_EASE,
                }}
                className="relative z-10 -mt-2 mb-5 hidden h-3 w-3 rounded-full bg-ns-accent shadow-[0_0_14px_rgba(var(--ns-accent-rgb), )] lg:block"
              />

              <span className="font-mono-tabular text-xs font-semibold text-[#8B919A]">
                {pillar.number}
              </span>
              <h3 className="mt-2 text-2xl font-semibold text-white">
                {pillar.title}
              </h3>
              <p className="mt-3 text-xs leading-relaxed text-[#A3A7AD] sm:text-sm">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
