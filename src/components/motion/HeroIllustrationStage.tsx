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
        <div className="h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(224,0,0,0.10)_0%,rgba(224,0,0,0.03)_55%,transparent_75%)]" />
        <motion.svg
          viewBox="0 0 360 360"
          fill="none"
          animate={prefersReduced ? undefined : { rotate: 360 }}
          transition={
            prefersReduced
              ? undefined
              : { duration: 48, repeat: Infinity, ease: "linear" }
          }
          className="absolute h-[290px] w-[290px] opacity-65 sm:h-[320px] sm:w-[320px]"
        >
          <circle
            cx="180"
            cy="180"
            r="156"
            stroke="rgba(224,0,0,0.22)"
            strokeWidth="1.15"
            strokeDasharray="5 7"
          />
          <circle
            cx="180"
            cy="180"
            r="122"
            stroke="rgba(9,10,14,0.09)"
            strokeWidth="1"
          />
          <circle cx="180" cy="24" r="3.5" fill="#E00000" />
          <circle cx="336" cy="180" r="2.5" fill="#090A0E" opacity="0.5" />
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
          className="block h-auto w-full object-contain"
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
          className="absolute top-0 left-0 z-20 flex items-center gap-2.5 rounded-xl border border-black/[0.08] bg-white/95 px-3 py-2 shadow-[0_14px_30px_-10px_rgba(9,10,14,0.16)] backdrop-blur-sm sm:left-2"
        >
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#FFF0F0] text-[#C60000]">
            <TopIcon className="h-3.5 w-3.5" />
          </span>
          <div className="leading-tight">
            <div className="font-mono-tabular text-[9px] font-bold uppercase tracking-wider text-[#C60000]">
              {topBadge.eyebrow}
            </div>
            <div className="text-[11px] font-semibold text-[#090A0E]">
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
          className="absolute right-0 bottom-0 z-20 flex items-center gap-2 rounded-xl border border-white/15 bg-[#090A0E]/92 px-3 py-2 text-white shadow-[0_14px_30px_-10px_rgba(9,10,14,0.35)] backdrop-blur-sm sm:right-2"
        >
          <span className="h-2 w-2 rounded-full bg-[#E00000]" />
          <span className="font-mono-tabular text-[10px] font-semibold uppercase tracking-wider">
            {bottomBadge.label}
          </span>
        </motion.div>
      )}
    </div>
  );
}
