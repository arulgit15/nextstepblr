"use client";

import React, { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  accent: boolean;
  phase: number;
}

export function PlanetaryHorizon({
  intensity = "normal",
  className = "",
}: {
  intensity?: "subtle" | "normal" | "strong";
  className?: string;
}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const glowOpacity =
    intensity === "strong" ? 0.58 : intensity === "subtle" ? 0.25 : 0.42;

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const canvas = canvasRef.current;
    if (!wrapper || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;
    let idleId = 0;
    let timerId = 0;
    let isVisible = true;
    let disposed = false;
    let width = 0;
    let height = 0;
    const particles: Particle[] = [];

    function getAccentRgb(): string {
      if (!canvas) return "254, 0, 0";
      const val = getComputedStyle(canvas)
        .getPropertyValue("--ns-accent-rgb")
        .trim();
      return val || "254, 0, 0";
    }

    function resize() {
      if (!canvas) return;
      const isMobile = window.innerWidth < 768;
      const dpr = isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    let t = 0;
    let cachedAccentRgb = "254, 0, 0";
    function render() {
      if (!ctx || disposed || !isVisible) {
        rafId = 0;
        return;
      }
      ctx.clearRect(0, 0, width, height);
      t += 0.012;

      for (const p of particles) {
        if (!prefersReduced) {
          p.x += p.vx + Math.sin(t + p.phase) * 0.05;
          p.y += p.vy;
          if (p.y < -10) {
            p.y = height + 8;
            p.x = Math.random() * width;
          }
          if (p.x < -10) p.x = width + 8;
          if (p.x > width + 10) p.x = -8;
        }

        const twinkle = 0.65 + 0.35 * Math.sin(t * 1.2 + p.phase);
        const finalAlpha = p.alpha * twinkle;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.accent
          ? `rgba(${cachedAccentRgb}, ${finalAlpha})`
          : `rgba(255, 255, 255, ${finalAlpha * 0.8})`;
        ctx.fill();
      }

      if (!prefersReduced && isVisible) {
        rafId = requestAnimationFrame(render);
      }
    }

    function startParticles() {
      if (disposed) return;
      resize();
      cachedAccentRgb = getAccentRgb();
      const isMobile = window.innerWidth < 768;
      const count = isMobile
        ? intensity === "strong"
          ? 28
          : 18
        : intensity === "strong"
        ? 80
        : intensity === "subtle"
        ? 38
        : 58;

      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * (width || 1200),
          y: Math.random() * (height || 700),
          vx: (Math.random() - 0.5) * 0.14,
          vy: -0.08 - Math.random() * 0.22,
          r: 0.65 + Math.random() * 1.4,
          alpha: 0.18 + Math.random() * 0.55,
          accent: Math.random() > 0.35,
          phase: Math.random() * Math.PI * 2,
        });
      }

      if (isMobile || prefersReduced) {
        if (!ctx) return;
        ctx.clearRect(0, 0, width, height);
        for (const p of particles) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = p.accent
            ? `rgba(${cachedAccentRgb}, ${p.alpha})`
            : `rgba(255, 255, 255, ${p.alpha * 0.8})`;
          ctx.fill();
        }
        return;
      }

      if (isVisible) {
        render();
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisible = Boolean(entry?.isIntersecting);
        if (
          isVisible &&
          particles.length > 0 &&
          window.innerWidth >= 768 &&
          !prefersReduced &&
          !rafId
        ) {
          rafId = requestAnimationFrame(render);
        } else if (!isVisible && rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0.02 }
    );
    observer.observe(wrapper);

    window.addEventListener("resize", resize);
    if (window.innerWidth < 768) {
      timerId = window.setTimeout(startParticles, 60);
    } else {
      const ric = (
        window as Window & {
          requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
          cancelIdleCallback?: (id: number) => void;
        }
      ).requestIdleCallback;

      if (ric) {
        idleId = ric(startParticles, { timeout: 600 });
      } else {
        timerId = window.setTimeout(startParticles, 200);
      }
    }

    return () => {
      disposed = true;
      observer.disconnect();
      cancelAnimationFrame(rafId);
      if (timerId) window.clearTimeout(timerId);
      const cic = (window as Window & { cancelIdleCallback?: (id: number) => void })
        .cancelIdleCallback;
      if (idleId && cic) cic(idleId);
      window.removeEventListener("resize", resize);
    };
  }, [intensity]);

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {/* Living cosmic particle field */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full opacity-90"
      />

      {/* Steady atmospheric accent radial bloom */}
      <div
        className="absolute bottom-[-18%] left-1/2 h-[440px] w-[140vw] max-w-[2000px] -translate-x-1/2 rounded-[100%]"
        style={{
          background: `radial-gradient(ellipse at 50% 0%, rgba(var(--ns-accent-rgb), ${glowOpacity}) 0%, rgba(var(--ns-accent-rgb), 0.12) 34%, rgba(0, 0, 0, 0) 70%)`,
          filter: "blur(28px)",
        }}
      />

      {/* Crisp curved planetary horizon silhouette */}
      <div
        className="absolute bottom-[-360px] left-1/2 h-[460px] w-[165vw] max-w-[2400px] -translate-x-1/2 rounded-[100%] bg-[var(--ns-bg)]"
        style={{
          boxShadow: `0 -2px 34px -2px rgba(var(--ns-accent-rgb), ${
            glowOpacity + 0.18
          }), inset 0 2px 0 rgba(var(--ns-accent-rgb), 0.82), inset 0 12px 44px rgba(var(--ns-accent-rgb), 0.14)`,
        }}
      />
    </div>
  );
}
