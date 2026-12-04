"use client";

import React, { useRef, useState } from "react";

/**
 * 3D perspective tilt + cursor-tracking accent specular spotlight wrapper.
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
  const [coords, setCoords] = useState({ x: 50, y: 50, rx: 0, ry: 0, active: false });

  function onMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!ref.current || window.innerWidth < 768) return;
    const rect = ref.current.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    const ry = ((px - 50) / 50) * 4.5;
    const rx = -((py - 50) / 50) * 4.5;
    setCoords({ x: px, y: py, rx, ry, active: true });
  }

  function onMouseLeave() {
    setCoords((c) => ({ ...c, rx: 0, ry: 0, active: false }));
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{
        transform: coords.active
          ? `perspective(900px) rotateX(${coords.rx}deg) rotateY(${coords.ry}deg)`
          : "perspective(900px) rotateX(0deg) rotateY(0deg)",
        transition: "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className={`relative overflow-hidden ${className}`}
    >
      {accentGlow && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: coords.active ? 1 : 0,
            background: `radial-gradient(360px circle at ${coords.x}% ${coords.y}%, rgba(var(--ns-accent-rgb), 0.16), transparent 65%)`,
          }}
        />
      )}
      {children}
    </div>
  );
}
