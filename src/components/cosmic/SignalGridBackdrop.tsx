import React from "react";
import {
  CornerDiagonalHatch,
  PerspectiveFloorGrid,
} from "@/components/cosmic/CatalogueDecorators";

/**
 * Lightweight GPU-friendly architectural coordinate grid, crimson hatch patterns & perspective horizon floor.
 */
export function SignalGridBackdrop({
  variant = "grid",
  perspectiveFloor = false,
  cornerHatch = true,
  className = "",
}: {
  variant?: "grid" | "diagonal" | "radial";
  perspectiveFloor?: boolean;
  cornerHatch?: boolean;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {/* Fine architectural coordinate grid */}
      <div
        className={`absolute inset-0 opacity-50 ${
          variant === "diagonal" ? "ns-diagonal-hatch" : "ns-grid-hairline"
        }`}
        style={{
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 42%, black 25%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at 50% 42%, black 25%, transparent 100%)",
        }}
      />

      {cornerHatch && <CornerDiagonalHatch position="top-right" className="opacity-70" />}
      {perspectiveFloor && <PerspectiveFloorGrid heightClass="h-44 sm:h-52" />}

      {/* Directional brand signal glow */}
      <div
        className="absolute -top-32 right-[-10%] h-[420px] w-[420px] rounded-full opacity-20 blur-[95px]"
        style={{
          background:
            "radial-gradient(circle, rgba(var(--ns-accent-rgb), 0.52) 0%, transparent 72%)",
        }}
      />
      {variant !== "radial" && (
        <div
          className="absolute -bottom-40 left-[-8%] h-[360px] w-[540px] rounded-full opacity-14 blur-[110px]"
          style={{
            background:
              "radial-gradient(circle, rgba(var(--ns-accent-rgb), 0.38) 0%, transparent 70%)",
          }}
        />
      )}
    </div>
  );
}
