"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import type { HomepageData } from "@/types/cms";
import { NS_EASE, Reveal } from "@/components/motion/MotionPrimitives";

export function CoreSection({ data }: { data: HomepageData["coreSection"] }) {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const prefersReduced = useReducedMotion();

  return (
    <section className="relative border-b border-white/[0.08] bg-[var(--ns-bg)] py-20 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <Reveal className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.2em] text-ns-accent-soft">
              {data.eyebrow}
            </span>
            <h2 className="mt-2.5 text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
              {data.headline}
            </h2>
          </div>
          <span className="font-mono-tabular text-xs text-[#9CA3AF]">
            01 — 0{data.pillars.length} Studio Principles
          </span>
        </Reveal>

        {/* Interactive Expanding Manifesto Rows (Distinct from 4-col grids) */}
        <div className="divide-y divide-white/12 border-y border-white/12">
          {data.pillars.map((pillar, idx) => {
            const open = activeIdx === idx;
            return (
              <div
                key={pillar.number}
                onMouseEnter={() => setActiveIdx(idx)}
                className={`relative transition-colors ${
                  open ? "bg-white/[0.03]" : "hover:bg-white/[0.015]"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute inset-y-0 left-0 w-[3px] bg-ns-accent transition-transform duration-300 origin-top ${
                    open ? "scale-y-100" : "scale-y-0"
                  }`}
                />

                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setActiveIdx(open ? -1 : idx)}
                  className="flex w-full items-center justify-between gap-6 px-4 py-6 text-left sm:px-6 sm:py-7"
                >
                  <div className="flex items-center gap-5 sm:gap-8">
                    <span className="font-mono-tabular text-xs font-semibold text-ns-accent-soft sm:text-sm">
                      {pillar.number}
                    </span>
                    <h3 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                      {pillar.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-5">
                    <span className="hidden font-editorial text-2xl italic text-white/30 sm:inline">
                      {pillar.letter}
                    </span>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center border transition ${
                        open
                          ? "border-ns-accent bg-ns-accent text-ns-accent-ink"
                          : "border-white/15 bg-black text-white"
                      }`}
                    >
                      {open ? (
                        <Minus className="h-4 w-4" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      initial={
                        prefersReduced ? false : { height: 0, opacity: 0 }
                      }
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: NS_EASE }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-[66ch] px-4 pb-7 text-sm leading-relaxed text-[#B5BAC2] sm:pl-20 sm:pr-12 sm:text-base">
                        {pillar.description}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
