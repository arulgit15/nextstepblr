"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Compass, LineChart, Minus, Plus, ShieldCheck, Zap } from "lucide-react";
import type { HomepageData } from "@/types/cms";
import { NS_EASE, Reveal } from "@/components/motion/MotionPrimitives";
import { KineticCounter } from "@/components/motion/KineticCounter";
import { SectionAtmosphere } from "@/components/cosmic/SectionAtmosphere";

const PILLAR_ICONS = [Compass, Zap, LineChart, ShieldCheck];

export function CoreSection({ data }: { data: HomepageData["coreSection"] }) {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const prefersReduced = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-b border-white/[0.08] bg-[var(--ns-bg)]/78 py-20 sm:py-28">
      <SectionAtmosphere texture="diagonal" glow="bottom-left" horizonTop intensity="subtle" />
      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-8">
        <Reveal className="mb-12 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.2em] text-ns-accent-soft">
              {data.eyebrow}
            </span>
            <h2 className="mt-2.5 text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
              {data.headline}
            </h2>
          </div>

          <div className="flex items-center justify-between gap-4 border border-white/10 bg-[#0A0B0E] p-3.5 lg:col-span-5">
            <div className="h-14 w-24 shrink-0 overflow-hidden border border-white/10 bg-black">
              <img
                src="/images/studio-craft.webp"
                alt=""
                width={200}
                height={125}
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-110"
              />
            </div>
            <div className="min-w-0 flex-1 font-mono-tabular text-[11px] text-[#9CA3AF]">
              <div className="text-white font-semibold">
                01 — 0<KineticCounter value={`${data.pillars.length}`} /> Core Standards
              </div>
              <div className="mt-0.5 truncate">Practical principles we follow daily</div>
            </div>
          </div>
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
                    {(() => {
                      const RowIcon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
                      return (
                        <RowIcon className="hidden h-4 w-4 text-ns-accent-soft sm:inline" />
                      );
                    })()}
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
