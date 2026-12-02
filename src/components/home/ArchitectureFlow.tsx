"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  Check,
  MessageCircle,
  Phone,
  Search,
  Star,
} from "lucide-react";
import type { HomepageData } from "@/types/cms";
import { NS_EASE } from "@/components/motion/MotionPrimitives";

const LEFT_PORT_Y = [46, 112, 178, 244, 310, 376];
const HUB_Y = 210;
const RIGHT_TOP_Y = 115;
const RIGHT_BOT_Y = 315;

export function ArchitectureFlow({
  data,
}: {
  data: HomepageData["architectureFlow"];
}) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.2 });
  const prefersReduced = useReducedMotion();
  const [selectedNode, setSelectedNode] = useState<number>(0);
  const [userInteracted, setUserInteracted] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 85%", "center 48%"],
  });

  const leftCablesProgress = useTransform(scrollYProgress, [0.05, 0.45], [0, 1]);
  const centerHubOpacity = useTransform(scrollYProgress, [0.32, 0.56], [0.22, 1]);
  const centerHubScale = useTransform(scrollYProgress, [0.32, 0.56], [0.95, 1]);
  const rightCablesProgress = useTransform(scrollYProgress, [0.48, 0.82], [0, 1]);
  const rightCardOpacity = useTransform(scrollYProgress, [0.58, 0.92], [0.18, 1]);
  const rightCardX = useTransform(scrollYProgress, [0.58, 0.92], [20, 0]);

  useEffect(() => {
    if (!inView || userInteracted || prefersReduced) return;
    const t = window.setInterval(() => {
      setSelectedNode((prev) => (prev + 1) % Math.max(1, data.leftNodes.length));
    }, 2400);
    return () => window.clearInterval(t);
  }, [inView, userInteracted, prefersReduced, data.leftNodes.length]);

  const nodes = data.leftNodes.slice(0, 6);

  return (
    <section
      ref={sectionRef}
      className="ns-dot-matrix relative overflow-hidden border-y border-white/8 bg-[var(--ns-bg)] py-24 sm:py-32"
    >
      {/* Ambient radial behind hub */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-ns-accent/[0.07] blur-[90px]"
      />

      <div className="relative mx-auto max-w-[1260px] px-4 sm:px-8">
        <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-0">
          {/* 1. Unified Left Service Chassis */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, x: -24 }}
            animate={inView ? { opacity: 1, x: 0 } : undefined}
            transition={{ duration: 0.7, ease: NS_EASE }}
            className="ns-glass relative z-10 rounded-[24px] p-3.5 sm:p-4 lg:col-span-4"
          >
            <div className="space-y-2.5">
              {nodes.map((label, idx) => {
                const active = selectedNode === idx;
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => {
                      setUserInteracted(true);
                      setSelectedNode(idx);
                    }}
                    onMouseEnter={() => {
                      setUserInteracted(true);
                      setSelectedNode(idx);
                    }}
                    className={`group relative flex h-12 w-full items-center justify-between rounded-[12px] px-4 text-left text-xs font-medium transition-all duration-300 sm:text-sm ${
                      active
                        ? "border border-ns-accent/60 bg-gradient-to-r from-[rgba(var(--ns-accent-rgb),0.16)] to-[#0D1012] text-white shadow-[0_0_20px_-6px_rgba(var(--ns-accent-rgb),0.45)]"
                        : "border border-white/8 bg-[#121417]/80 text-[#B5BAC2] hover:border-white/20 hover:text-white"
                    }`}
                  >
                    <span>{label}</span>
                    <span
                      className={`h-2.5 w-2.5 rounded-full transition-all duration-300 ${
                        active
                          ? "scale-125 bg-ns-accent-soft shadow-[0_0_12px_var(--ns-accent)]"
                          : "bg-ns-accent/45 group-hover:bg-ns-accent"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* 2. Center SVG Bezier Cable Harness + Hub */}
          <div className="relative flex min-h-[120px] items-center justify-center py-4 lg:col-span-4 lg:h-[422px] lg:py-0">
            <svg
              aria-hidden="true"
              viewBox="0 0 360 422"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
              fill="none"
            >
              <defs>
                <filter id="ns-cable-glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="2.5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {nodes.map((_, idx) => {
                const yStart = LEFT_PORT_Y[idx] ?? 210;
                const d = `M 0 ${yStart} C 64 ${yStart}, 58 ${HUB_Y}, 110 ${HUB_Y}`;
                const active = selectedNode === idx;
                return (
                  <g key={idx}>
                    <path
                      d={d}
                      stroke="rgba(var(--ns-accent-rgb), 0.16)"
                      strokeWidth="1.4"
                    />
                    <motion.path
                      d={d}
                      style={
                        prefersReduced
                          ? undefined
                          : { pathLength: leftCablesProgress }
                      }
                      stroke={active ? "var(--ns-accent-soft)" : "var(--ns-accent)"}
                      strokeOpacity={active ? 0.95 : 0.45}
                      strokeWidth={active ? "2.4" : "1.5"}
                      filter={active ? "url(#ns-cable-glow)" : undefined}
                    />
                    {!prefersReduced && (
                      <circle
                        r={active ? "3.8" : "2.2"}
                        fill={active ? "var(--ns-accent-soft)" : "var(--ns-accent)"}
                        opacity={active ? 1 : 0.55}
                      >
                        <animateMotion
                          dur={active ? "1.35s" : "2.8s"}
                          begin={`${idx * 0.22}s`}
                          repeatCount="indefinite"
                          path={d}
                        />
                      </circle>
                    )}
                  </g>
                );
              })}

              <g>
                <path
                  d={`M 250 ${HUB_Y} C 302 ${HUB_Y}, 302 ${RIGHT_TOP_Y}, 360 ${RIGHT_TOP_Y}`}
                  stroke="rgba(var(--ns-accent-rgb), 0.18)"
                  strokeWidth="1.5"
                />
                <motion.path
                  d={`M 250 ${HUB_Y} C 302 ${HUB_Y}, 302 ${RIGHT_TOP_Y}, 360 ${RIGHT_TOP_Y}`}
                  style={
                    prefersReduced
                      ? undefined
                      : { pathLength: rightCablesProgress }
                  }
                  stroke="var(--ns-accent)"
                  strokeWidth="2.1"
                  filter="url(#ns-cable-glow)"
                />
                {!prefersReduced && (
                  <circle r="3.4" fill="var(--ns-accent-soft)">
                    <animateMotion
                      dur="1.5s"
                      repeatCount="indefinite"
                      path={`M 250 ${HUB_Y} C 302 ${HUB_Y}, 302 ${RIGHT_TOP_Y}, 360 ${RIGHT_TOP_Y}`}
                    />
                  </circle>
                )}
              </g>

              <g>
                <path
                  d={`M 250 ${HUB_Y} C 302 ${HUB_Y}, 302 ${RIGHT_BOT_Y}, 360 ${RIGHT_BOT_Y}`}
                  stroke="rgba(var(--ns-accent-rgb), 0.18)"
                  strokeWidth="1.5"
                />
                <motion.path
                  d={`M 250 ${HUB_Y} C 302 ${HUB_Y}, 302 ${RIGHT_BOT_Y}, 360 ${RIGHT_BOT_Y}`}
                  style={
                    prefersReduced
                      ? undefined
                      : { pathLength: rightCablesProgress }
                  }
                  stroke="var(--ns-accent)"
                  strokeWidth="2.1"
                  filter="url(#ns-cable-glow)"
                />
                {!prefersReduced && (
                  <circle r="3.4" fill="var(--ns-accent-soft)">
                    <animateMotion
                      dur="1.5s"
                      begin="0.45s"
                      repeatCount="indefinite"
                      path={`M 250 ${HUB_Y} C 302 ${HUB_Y}, 302 ${RIGHT_BOT_Y}, 360 ${RIGHT_BOT_Y}`}
                    />
                  </circle>
                )}
              </g>
            </svg>

            <motion.div
              style={
                prefersReduced
                  ? undefined
                  : { opacity: centerHubOpacity, scale: centerHubScale }
              }
              className="ns-glass-accent ns-glow-travel relative z-10 inline-flex items-center gap-2.5 rounded-[16px] px-4 py-3"
            >
              <span className="h-2 w-2 rounded-full bg-ns-accent shadow-[0_0_8px_var(--ns-accent)]" />
              <span className="text-xs font-semibold text-white">
                {data.centerTopLabel}
              </span>
              <ArrowRight className="h-3.5 w-3.5 text-ns-accent" />
              <span className="rounded-lg bg-ns-accent/20 px-2.5 py-1 text-xs font-semibold text-ns-accent">
                {data.centerBottomLabel}
              </span>
              <span className="h-2 w-2 rounded-full bg-ns-accent shadow-[0_0_8px_var(--ns-accent)]" />
            </motion.div>
          </div>

          {/* 3. Unified Right Outcome Chassis */}
          <motion.div
            style={
              prefersReduced
                ? undefined
                : { opacity: rightCardOpacity, x: rightCardX }
            }
            className="ns-glass relative z-10 rounded-[24px] p-3.5 sm:p-4 lg:col-span-4"
          >
            {/* Top Pane */}
            <div className="rounded-[16px] border border-white/8 bg-[#0C0E10]/90 p-4">
              <div className="flex items-center gap-2">
                <div className="flex gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-red-400/70" />
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-400/70" />
                  <span className="h-1.5 w-1.5 rounded-full bg-ns-accent" />
                </div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8B919A]">
                  {data.customerSeeTitle}
                </span>
              </div>

              <div className="mt-3 flex items-center gap-2 rounded-[10px] border border-white/10 bg-black/80 px-3 py-2 text-xs text-[#D4D6DA]">
                <Search className="h-3.5 w-3.5 text-ns-accent" />
                <span className="truncate">{data.customerSeeQuery}</span>
                <span className="ml-auto h-3.5 w-0.5 animate-pulse bg-ns-accent" />
              </div>

              <div className="mt-3 rounded-[14px] border border-ns-accent/35 bg-[#101316] p-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-white">
                    {data.customerSeeBrand}
                  </span>
                  <div className="flex items-center gap-1 text-xs text-ns-accent">
                    <Star className="h-3.5 w-3.5 fill-ns-accent" />
                    <span className="font-mono-tabular font-semibold">
                      {data.customerSeeRating}
                    </span>
                  </div>
                </div>
                <div className="mt-2.5 flex gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-[#D4D6DA]">
                    <Phone className="h-3 w-3 text-ns-accent" />
                    Call
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-ns-accent/45 bg-ns-accent/15 px-2.5 py-1 text-[11px] font-medium text-ns-accent">
                    <MessageCircle className="h-3 w-3" />
                    WhatsApp
                  </span>
                </div>
              </div>
            </div>

            <div className="my-2.5 flex justify-center">
              <span className="rounded-lg border border-white/10 bg-[#141618] px-3.5 py-1 text-[11px] font-semibold text-white">
                Results · {nodes[selectedNode]}
              </span>
            </div>

            {/* Bottom Pane */}
            <div className="rounded-[16px] border border-ns-accent/30 bg-[#0D1012]/90 p-4">
              <div className="flex items-center gap-2">
                <div className="flex gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-red-400/70" />
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-400/70" />
                  <span className="h-1.5 w-1.5 rounded-full bg-ns-accent" />
                </div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ns-accent">
                  {data.youGetTitle}
                </span>
              </div>

              <h3 className="mt-2.5 text-sm font-semibold text-white">
                {data.youGetHeading}
              </h3>

              <ul className="mt-2.5 space-y-1.5">
                {data.youGetItems.map((item, i) => (
                  <li
                    key={item}
                    className="flex items-center justify-between border-b border-white/[0.06] py-1.5 text-xs text-[#D4D6DA] last:border-b-0"
                  >
                    <span>{item}</span>
                    <span
                      className={`flex h-4 w-4 items-center justify-center rounded-full transition-colors ${
                        selectedNode % data.youGetItems.length === i
                          ? "bg-ns-accent text-black"
                          : "bg-ns-accent/20 text-ns-accent"
                      }`}
                    >
                      <Check className="h-2.5 w-2.5" />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
