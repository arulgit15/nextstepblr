"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  BookOpen,
  Flame,
  Layers,
  Rocket,
  Sparkles,
  TrendingUp,
  Zap,
} from "lucide-react";

const ICON_MAP = {
  layers: Layers,
  sparkles: Sparkles,
  book: BookOpen,
  flame: Flame,
  trending: TrendingUp,
  zap: Zap,
  rocket: Rocket,
} as const;

export type StageIconName = keyof typeof ICON_MAP;

interface HeroIllustrationStageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  maxWidthClass?: string;
  topBadge?: {
    icon: StageIconName;
    eyebrow: string;
    label: string;
  };
  bottomBadge?: {
    label: string;
  };
  blendEdge?: boolean;
  priority?: boolean;
}

export function HeroIllustrationStage({
  src,
  alt,
  width,
  height,
  maxWidthClass = "max-w-[270px] sm:max-w-[300px]",
  topBadge,
  bottomBadge,
  blendEdge = false,
  priority = true,
}: HeroIllustrationStageProps) {
  const prefersReduced = useReducedMotion();
  const TopIcon = topBadge ? ICON_MAP[topBadge.icon] : Sparkles;

  const topPad = topBadge ? "pt-12" : "pt-2";
  const botPad = bottomBadge ? "pb-10" : "pb-2";

  return (
    <div
      className={`relative mx-auto flex items-center justify-center ${topPad} ${botPad}`}
    >
      {/* Radial crimson ambient glow + bridging orbital rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div className="h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(var(--ns-accent-rgb),0.18)_0%,rgba(var(--ns-accent-rgb),0.04)_55%,transparent_75%)]" />
        <motion.svg
          viewBox="0 0 360 360"
          fill="none"
          animate={prefersReduced ? undefined : { rotate: 360 }}
          transition={
            prefersReduced
              ? undefined
              : { duration: 48, repeat: Infinity, ease: "linear" }
          }
          className="absolute h-[290px] w-[290px] opacity-70 sm:h-[320px] sm:w-[320px]"
        >
          <circle
            cx="180"
            cy="180"
            r="156"
            stroke="rgb(var(--ns-accent-rgb))"
            strokeOpacity="0.32"
            strokeWidth="1.25"
            strokeDasharray="5 7"
          />
          <circle
            cx="180"
            cy="180"
            r="122"
            stroke="currentColor"
            strokeOpacity="0.14"
            strokeWidth="1"
          />
          <circle cx="180" cy="24" r="3.5" fill="rgb(var(--ns-accent-rgb))" />
          <circle cx="336" cy="180" r="2.5" fill="currentColor" opacity="0.45" />
        </motion.svg>
      </div>

      {/* Gentle vertical float on compact editorial illustration */}
      <motion.div
        animate={prefersReduced ? undefined : { y: [0, -6, 0] }}
        transition={
          prefersReduced
            ? undefined
            : { duration: 4.8, repeat: Infinity, ease: "easeInOut" }
        }
        className={`relative z-10 w-full ${maxWidthClass}`}
      >
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          decoding="async"
          fetchPriority={priority ? "high" : "auto"}
          className={`block h-auto w-full object-contain ${
            blendEdge
              ? "mix-blend-lighten [mask-image:radial-gradient(ellipse_74%_78%_at_50%_52%,#000_50%,transparent_96%)]"
              : ""
          }`}
        />
      </motion.div>

      {/* Top-Left Floating Glass Chip */}
      {topBadge && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={
            prefersReduced ? { opacity: 1, y: 0 } : { opacity: 1, y: [0, -4, 0] }
          }
          transition={
            prefersReduced
              ? { duration: 0.3 }
              : {
                  opacity: { duration: 0.45 },
                  y: { duration: 4.4, repeat: Infinity, ease: "easeInOut" },
                }
          }
          className="ns-glass absolute top-0 left-0 z-20 flex items-center gap-2.5 rounded-xl px-3 py-2 sm:left-2"
        >
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-ns-accent/15 text-ns-accent-soft">
            <TopIcon className="h-3.5 w-3.5" />
          </span>
          <div className="leading-tight">
            <div className="font-mono-tabular text-[9px] font-bold uppercase tracking-wider text-ns-accent-soft">
              {topBadge.eyebrow}
            </div>
            <div className="text-[11px] font-semibold text-[var(--ns-text-primary)]">
              {topBadge.label}
            </div>
          </div>
        </motion.div>
      )}

      {/* Bottom-Right Obsidian Accent Chip */}
      {bottomBadge && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={
            prefersReduced ? { opacity: 1, y: 0 } : { opacity: 1, y: [0, 4, 0] }
          }
          transition={
            prefersReduced
              ? { duration: 0.3 }
              : {
                  opacity: { duration: 0.5, delay: 0.08 },
                  y: { duration: 5, repeat: Infinity, ease: "easeInOut" },
                }
          }
          className="ns-crimson-glass absolute right-0 bottom-0 z-20 flex items-center gap-2 rounded-xl px-3 py-2 text-white sm:right-2"
        >
          <span className="h-2 w-2 rounded-full bg-ns-accent" />
          <span className="font-mono-tabular text-[10px] font-semibold uppercase tracking-wider">
            {bottomBadge.label}
          </span>
        </motion.div>
      )}
    </div>
  );
}
