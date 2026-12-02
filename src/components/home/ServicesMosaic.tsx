"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import type { HomepageData } from "@/types/cms";
import { NS_EASE } from "@/components/motion/MotionPrimitives";

export function ServicesMosaic({
  data,
}: {
  data: HomepageData["servicesMosaic"];
}) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const wallY = useTransform(scrollYProgress, [0, 1], [65, -65]);
  const wallRotateX = useTransform(scrollYProgress, [0, 0.5, 1], [22, 14, 7]);
  const titleScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.92, 1, 1.05]);

  return (
    <section
      ref={sectionRef}
      id="services-mosaic"
      className="relative overflow-hidden bg-[var(--ns-bg)] py-24 sm:py-36"
    >
      {/* Radial depth vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.05)_0%,rgba(0,0,0,0.88)_74%)]"
      />

      <div className="relative w-full">
        {/* Desktop Full-Bleed 3D Perspective Wall */}
        <div
          className="relative hidden md:block"
          style={{ perspective: "1350px" }}
        >
          <motion.div
            style={
              prefersReduced
                ? {
                    transform:
                      "rotateX(14deg) rotateY(-8deg) rotateZ(-2deg) scale(1.08)",
                    transformStyle: "preserve-3d",
                  }
                : {
                    y: wallY,
                    rotateX: wallRotateX,
                    rotateY: -8,
                    rotateZ: -2,
                    scale: 1.08,
                    transformStyle: "preserve-3d",
                  }
            }
            className="-mx-10 grid grid-cols-4 gap-4 lg:-mx-16 lg:gap-5"
          >
            {data.tiles.map((tile, idx) => {
              const isHovered = hoveredIdx === idx;
              return (
                <Link
                  key={`${tile.title}-${idx}`}
                  href="/services"
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                >
                  <motion.div
                    initial={prefersReduced ? false : { opacity: 0, y: 26 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{
                      duration: 0.7,
                      delay: (idx % 4) * 0.06,
                      ease: NS_EASE,
                    }}
                    animate={
                      isHovered && !prefersReduced
                        ? { y: -12, scale: 1.045, rotateX: -3, rotateY: 3 }
                        : { y: 0, scale: 1, rotateX: 0, rotateY: 0 }
                    }
                    className={`flex h-40 flex-col justify-between rounded-[22px] p-5 transition-colors duration-300 lg:h-48 ${
                      isHovered
                        ? "ns-glass-accent ns-glow-travel"
                        : "ns-glass opacity-75 hover:opacity-100"
                    }`}
                  >
                    <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#8B919A]">
                      {tile.category}
                    </span>
                    <span className="text-lg font-medium leading-snug text-white lg:text-xl">
                      {tile.title}
                    </span>
                  </motion.div>
                </Link>
              );
            })}
          </motion.div>

          {/* Frameless Floating Editorial Overlay */}
          <motion.div
            style={prefersReduced ? undefined : { scale: titleScale }}
            className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center text-center"
          >
            <div
              className="px-10 py-8"
              style={{
                background:
                  "radial-gradient(ellipse at center, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.45) 55%, rgba(0,0,0,0) 78%)",
              }}
            >
              <h2 className="text-6xl font-semibold tracking-[-0.035em] text-white drop-shadow-[0_6px_32px_rgba(0,0,0,0.95)] lg:text-7xl">
                {data.title}
              </h2>
              <p className="mt-2.5 text-sm font-medium text-[#D4D6DA] lg:text-base">
                {data.subtitle}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Mobile Touch Grid (< 768px) */}
        <div className="px-4 md:hidden">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-semibold tracking-tight text-white">
              {data.title}
            </h2>
            <p className="mt-2 text-sm text-[#A3A7AD]">{data.subtitle}</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {data.tiles.slice(0, 12).map((tile, idx) => (
              <Link
                key={`${tile.title}-${idx}`}
                href="/services"
                className="ns-glass flex min-h-[100px] flex-col justify-between rounded-[16px] p-4"
              >
                <span className="text-[10px] uppercase tracking-[0.14em] text-ns-accent">
                  {tile.category}
                </span>
                <span className="mt-2 text-sm font-semibold text-white">
                  {tile.title}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
