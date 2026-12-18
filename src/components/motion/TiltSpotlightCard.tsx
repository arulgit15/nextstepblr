"use client";

import React, { useRef } from "react";

/**
 * 3D perspective tilt + cursor-tracking accent specular spotlight wrapper.
 * Updates DOM transforms directly without triggering React re-renders on mousemove.
 */
export function TiltSpotlightCard({
  children,
  className = "",
  accentGlow = true,
}: {
  children: React.ReactNode;
  className?: string;
  accentGlow?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  function onMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el || window.innerWidth < 768) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    const ry = ((px - 50) / 50) * 4.5;
    const rx = -((py - 50) / 50) * 4.5;
    el.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    if (glowRef.current) {
      glowRef.current.style.opacity = "1";
      glowRef.current.style.background = `radial-gradient(360px circle at ${px.toFixed(1)}% ${py.toFixed(1)}%, rgba(var(--ns-accent-rgb), 0.16), transparent 65%)`;
    }
  }

  function onMouseLeave() {
    if (ref.current) {
      ref.current.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
    }
    if (glowRef.current) {
      glowRef.current.style.opacity = "0";
    }
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{
        transform: "perspective(900px) rotateX(0deg) rotateY(0deg)",
        transition: "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className={`relative overflow-hidden ${className}`}
    >
      {accentGlow && (
        <div
          ref={glowRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
        />
      )}
      {children}
    </div>
  );
}
