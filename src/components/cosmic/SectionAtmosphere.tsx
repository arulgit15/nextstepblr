import React from "react";

export type TextureVariant =
  | "carbon"
  | "dots"
  | "grid"
  | "diagonal"
  | "scanlines"
  | "rings";

export type GlowPlacement =
  | "center"
  | "top-right"
  | "bottom-left"
  | "dual"
  | "none";

const TEXTURE_CLASS: Record<TextureVariant, string> = {
  carbon: "ns-tex-carbon",
  dots: "ns-dot-matrix",
  grid: "ns-grid-hairline",
  diagonal: "ns-diagonal-hatch",
  scanlines: "ns-tex-scanlines",
  rings: "ns-tex-rings",
};

/**
 * Pure-CSS GPU-composited atmospheric texture + ambient crimson glow layer.
 * Zero runtime JS overhead, preserves WCAG contrast cleanly.
 */
export function SectionAtmosphere({
  texture = "carbon",
  glow = "center",
  horizonTop = true,
  intensity = "subtle",
}: {
  texture?: TextureVariant;
  glow?: GlowPlacement;
  horizonTop?: boolean;
  intensity?: "subtle" | "medium";
}) {
  const texOpacity = intensity === "medium" ? "opacity-75" : "opacity-55";
  const orbOpacity = intensity === "medium" ? 0.14 : 0.08;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {horizonTop && (
        <div className="ns-horizon-glow absolute inset-x-0 top-0 h-[1px]" />
      )}

      {/* Radial-masked tactile surface pattern */}
      <div
        className={`absolute inset-0 ${TEXTURE_CLASS[texture]} ${texOpacity}`}
        style={{
          maskImage:
            "radial-gradient(ellipse 90% 80% at 50% 45%, black 30%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 90% 80% at 50% 45%, black 30%, transparent 100%)",
        }}
      />

      {/* Directional dynamic-accent glow wells */}
      {(glow === "center" || glow === "dual") && (
        <div
          className="absolute top-1/2 left-1/2 h-[440px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[110px]"
          style={{
            opacity: orbOpacity,
            background:
              "radial-gradient(circle, rgba(var(--ns-accent-rgb), 0.52) 0%, transparent 72%)",
          }}
        />
      )}

      {glow === "top-right" && (
        <div
          className="absolute -top-28 -right-24 h-[420px] w-[520px] rounded-full blur-[110px]"
          style={{
            opacity: orbOpacity,
            background:
              "radial-gradient(circle, rgba(var(--ns-accent-rgb), 0.55) 0%, transparent 72%)",
          }}
        />
      )}

      {(glow === "bottom-left" || glow === "dual") && (
        <div
          className="absolute -bottom-32 -left-24 h-[380px] w-[500px] rounded-full blur-[110px]"
          style={{
            opacity: orbOpacity * 0.85,
            background:
              "radial-gradient(circle, rgba(var(--ns-accent-rgb), 0.45) 0%, transparent 72%)",
          }}
        />
      )}
    </div>
  );
}
