import React from "react";

/**
 * Lightweight GPU-friendly architectural coordinate grid & ambient signal bloom.
 * Replaces the old planetary horizon dome without any synchronous canvas layout reads.
 */
export function SignalGridBackdrop({
  variant = "grid",
  className = "",
}: {
  variant?: "grid" | "diagonal" | "radial";
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {/* Fine architectural coordinate grid */}
      <div
        className={`absolute inset-0 opacity-45 ${
          variant === "diagonal" ? "ns-diagonal-hatch" : "ns-grid-hairline"
        }`}
        style={{
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 42%, black 25%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at 50% 42%, black 25%, transparent 100%)",
        }}
      />

      {/* Directional brand signal glow (no dome silhouette) */}
      <div
        className="absolute -top-32 right-[-10%] h-[420px] w-[420px] rounded-full opacity-25 blur-[95px]"
        style={{
          background:
            "radial-gradient(circle, rgba(var(--ns-accent-rgb), 0.55) 0%, transparent 72%)",
        }}
      />
      {variant !== "radial" && (
        <div
          className="absolute -bottom-40 left-[-8%] h-[360px] w-[540px] rounded-full opacity-15 blur-[110px]"
          style={{
            background:
              "radial-gradient(circle, rgba(var(--ns-accent-rgb), 0.45) 0%, transparent 70%)",
          }}
        />
      )}
    </div>
  );
}
