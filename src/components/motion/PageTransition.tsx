"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { NS_EASE } from "@/components/motion/MotionPrimitives";

/**
 * Lightweight GPU-composited route enter crossfade.
 * Uses opacity-only fade (no persistent transform/will-change-transform) so
 * position: fixed modals inside pages always center relative to the viewport.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      key={pathname}
      initial={prefersReduced ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={prefersReduced ? { duration: 0 } : { duration: 0.28, ease: NS_EASE }}
    >
      {children}
    </motion.div>
  );
}
