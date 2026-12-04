"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import {
  Check,
  MessageCircle,
  Phone,
  Search,
  Star,
} from "lucide-react";
import type { HomepageData } from "@/types/cms";
import { NS_EASE, Reveal } from "@/components/motion/MotionPrimitives";
import { TiltSpotlightCard } from "@/components/motion/TiltSpotlightCard";

export function ArchitectureFlow({
  data,
}: {
  data: HomepageData["architectureFlow"];
}) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.2 });
  const prefersReduced = useReducedMotion();
  const [selectedNode, setSelectedNode] = useState(0);
  const [userInteracted, setUserInteracted] = useState(false);

  const nodes = data.leftNodes.slice(0, 6);

  useEffect(() => {
    if (!inView || userInteracted || prefersReduced) return;
    const t = window.setInterval(() => {
      setSelectedNode((prev) => (prev + 1) % Math.max(1, nodes.length));
    }, 2600);
    return () => window.clearInterval(t);
  }, [inView, userInteracted, prefersReduced, nodes.length]);

  return (
    <section
      ref={sectionRef}
      className="ns-dot-matrix relative border-b border-white/[0.08] bg-[var(--ns-bg)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
        {/* Section Heading */}
        <Reveal className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.2em] text-ns-accent-soft">
              {data.centerTopLabel} → {data.centerBottomLabel}
            </span>
            <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
              {data.youGetHeading}
            </h2>
          </div>
          <span className="font-mono-tabular text-xs text-[#9CA3AF]">
            Active channel: <strong className="text-white">{nodes[selectedNode]}</strong>
          </span>
        </Reveal>

        {/* Top Full-Width Switchboard Dock */}
        <div
          role="tablist"
          aria-label="Growth architecture disciplines"
          className="grid grid-cols-2 border border-white/12 bg-[#08090C] sm:grid-cols-3 lg:grid-cols-6"
        >
          {nodes.map((label, idx) => {
            const active = selectedNode === idx;
            return (
              <button
                key={label}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => {
                  setUserInteracted(true);
                  setSelectedNode(idx);
                }}
                className={`relative border-b border-r border-white/[0.08] px-4 py-3.5 text-left transition last:border-r-0 lg:border-b-0 ${
                  active ? "bg-white/[0.05] text-white" : "text-[#A3A7AD] hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="arch-switch-underline"
                    transition={{ duration: 0.32, ease: NS_EASE }}
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-ns-accent"
                  />
                )}
                <div className="font-mono-tabular text-[10px] text-ns-accent-soft">
                  0{idx + 1}
                </div>
                <div className="mt-1 truncate text-xs font-semibold">
                  {label}
                </div>
              </button>
            );
          })}
        </div>

        {/* Animated Telemetry Circuit Bridge SVG */}
        <div className="hidden lg:block" aria-hidden="true">
          <svg viewBox="0 0 1200 28" className="h-7 w-full">
            <line
              x1={100 + selectedNode * 200}
              y1="0"
              x2={100 + selectedNode * 200}
              y2="14"
              stroke="rgb(var(--ns-accent-rgb))"
              strokeWidth="2"
            />
            <line
              x1={100 + selectedNode * 200}
              y1="14"
              x2="600"
              y2="14"
              stroke="rgba(var(--ns-accent-rgb), 0.5)"
              strokeWidth="1.5"
              strokeDasharray="6 6"
            >
              <animate
                attributeName="stroke-dashoffset"
                values="24;0"
                dur="1.4s"
                repeatCount="indefinite"
              />
            </line>
            <line
              x1="600"
              y1="14"
              x2="600"
              y2="28"
              stroke="rgb(var(--ns-accent-rgb))"
              strokeWidth="2"
            />
            <circle
              cx={100 + selectedNode * 200}
              cy="14"
              r="3.5"
              fill="rgb(var(--ns-accent-rgb))"
            />
            <circle cx="600" cy="14" r="3.5" fill="#FFFFFF" />
          </svg>
        </div>

        {/* Split Blueprint Console */}
        <TiltSpotlightCard className="border border-white/12 bg-[#07080A]">
        <div className="grid grid-cols-1 divide-y divide-white/10 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
          {/* Left: Market Discovery Preview */}
          <div className="p-6 sm:p-8 lg:col-span-6">
            <div className="flex items-center justify-between">
              <span className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9CA3AF]">
                {data.customerSeeTitle}
              </span>
              <span className="inline-flex items-center gap-1.5 border border-ns-accent/40 bg-ns-accent/15 px-2.5 py-0.5 font-mono-tabular text-[10px] font-semibold text-ns-accent-soft">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-ns-accent" />
                LIVE SIGNAL · {nodes[selectedNode]}
              </span>
            </div>

            <div className="mt-5 flex items-center gap-2.5 border border-white/12 bg-black px-3.5 py-3 text-xs text-[#E4E7EC]">
              <Search className="h-4 w-4 shrink-0 text-ns-accent-soft" />
              <span className="truncate">{data.customerSeeQuery}</span>
            </div>

            <div className="ns-panel-accent mt-4 p-5">
              <div className="flex items-center justify-between">
                <span className="text-base font-semibold text-white">
                  {data.customerSeeBrand}
                </span>
                <div className="flex items-center gap-1.5 text-xs text-ns-accent-soft">
                  <Star className="h-3.5 w-3.5 fill-ns-accent text-ns-accent" />
                  <span className="font-mono-tabular font-semibold">
                    {data.customerSeeRating}
                  </span>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <span className="inline-flex items-center gap-1.5 border border-white/15 bg-black/70 px-3 py-1.5 text-xs text-[#E4E7EC]">
                  <Phone className="h-3.5 w-3.5 text-ns-accent-soft" />
                  Call
                </span>
                <span className="inline-flex items-center gap-1.5 border border-ns-accent/50 bg-ns-accent/15 px-3 py-1.5 text-xs font-semibold text-ns-accent-soft">
                  <MessageCircle className="h-3.5 w-3.5" />
                  WhatsApp
                </span>
              </div>
            </div>
          </div>

          {/* Right: Outcomes Ledger */}
          <div className="p-6 sm:p-8 lg:col-span-6">
            <div className="flex items-center justify-between">
              <span className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.18em] text-ns-accent-soft">
                {data.youGetTitle}
              </span>
              <span className="font-mono-tabular text-[11px] text-[#9CA3AF]">
                {data.youGetItems.length} core deliverables
              </span>
            </div>

            <ul className="mt-5 divide-y divide-white/[0.08] border border-white/[0.08] bg-black/50">
              {data.youGetItems.map((item, i) => {
                const highlighted =
                  selectedNode % Math.max(1, data.youGetItems.length) === i;
                return (
                  <li
                    key={item}
                    className={`flex items-center justify-between px-4 py-3 text-xs transition-colors sm:text-sm ${
                      highlighted ? "bg-ns-accent/[0.09] text-white" : "text-[#D4D6DA]"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span className="font-mono-tabular text-[10px] text-[#9CA3AF]">
                        0{i + 1}
                      </span>
                      <span className={highlighted ? "font-semibold" : ""}>
                        {item}
                      </span>
                    </span>
                    <span
                      className={`flex h-5 w-5 items-center justify-center transition-colors ${
                        highlighted
                          ? "bg-ns-accent text-ns-accent-ink"
                          : "border border-white/15 bg-white/[0.03] text-ns-accent-soft"
                      }`}
                    >
                      <Check className="h-3 w-3" />
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
        </TiltSpotlightCard>
      </div>
    </section>
  );
}
