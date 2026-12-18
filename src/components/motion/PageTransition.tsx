"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { NS_EASE } from "@/components/motion/MotionPrimitives";

/**
 * Lightweight GPU-composited route enter crossfade.
 * Keeps DOM structure identical across SSR and reduced-motion clients.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      key={pathname}
      initial={prefersReduced ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={prefersReduced ? { duration: 0 } : { duration: 0.34, ease: NS_EASE }}
      className="will-change-transform"
    >
      {children}
    </motion.div>
  );
}
