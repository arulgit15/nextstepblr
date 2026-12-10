import React from "react";

/**
 * 1-point crimson perspective horizon floor grid matching the NextStep Catalogue deck
 * (Pages 01, 09, 14, 18).
 */
export function PerspectiveFloorGrid({
  className = "",
  heightClass = "h-44 sm:h-56",
  align = "bottom",
}: {
  className?: string;
  heightClass?: string;
  align?: "bottom" | "full";
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 ${
        align === "bottom" ? "bottom-0" : "inset-y-0"
      } ${heightClass} overflow-hidden ${className}`}
      style={{
        maskImage:
          "linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.65) 48%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.65) 48%, transparent 100%)",
      }}
    >
      <div className="ns-perspective-floor h-full w-full" />
    </div>
  );
}

/**
 * Asymmetric diagonal crimson hairline stripes anchoring section corners (PDF Pages 01–11).
 */
export function CornerDiagonalHatch({
  position = "top-right",
  className = "",
}: {
  position?: "top-right" | "top-left" | "bottom-right" | "bottom-left";
  className?: string;
}) {
  const posCls =
    position === "top-right"
      ? "top-0 right-0"
      : position === "top-left"
      ? "top-0 left-0"
      : position === "bottom-left"
      ? "bottom-0 left-0"
      : "bottom-0 right-0";

  const maskGradient =
    position === "top-right"
      ? "radial-gradient(ellipse at 100% 0%, black 0%, transparent 72%)"
      : position === "top-left"
      ? "radial-gradient(ellipse at 0% 0%, black 0%, transparent 72%)"
      : position === "bottom-left"
      ? "radial-gradient(ellipse at 0% 100%, black 0%, transparent 72%)"
      : "radial-gradient(ellipse at 100% 100%, black 0%, transparent 72%)";

  return (
    <div
      aria-hidden="true"
      className={`ns-corner-hatch pointer-events-none absolute ${posCls} h-44 w-56 sm:h-60 sm:w-80 ${className}`}
      style={{
        maskImage: maskGradient,
        WebkitMaskImage: maskGradient,
      }}
    />
  );
}

/**
 * Technical camera-aperture / radar segmented dial SVG (PDF Pages 08–09).
 */
export function ApertureRadarGauge({
  className = "h-36 w-36",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <circle
        cx="90"
        cy="90"
        r="82"
        stroke="currentColor"
        strokeOpacity="0.16"
        strokeWidth="1.2"
      />
      <circle
        cx="90"
        cy="90"
        r="68"
        stroke="currentColor"
        strokeOpacity="0.24"
        strokeWidth="6"
        strokeDasharray="3 7"
      />
      <circle
        cx="90"
        cy="90"
        r="52"
        stroke="rgb(var(--ns-accent-rgb))"
        strokeOpacity="0.38"
        strokeWidth="1.25"
        strokeDasharray="16 8"
      />
      <circle
        cx="90"
        cy="90"
        r="34"
        stroke="currentColor"
        strokeOpacity="0.14"
        strokeWidth="1"
      />
    </svg>
  );
}

/**
 * Overlapping rounded crimson circuit-border geometry (PDF Pages 05–08, 10).
 */
export function CircuitCornerTraces({
  className = "",
  position = "top-right",
}: {
  className?: string;
  position?: "top-right" | "top-left" | "bottom-right" | "bottom-left";
}) {
  const posCls =
    position === "top-right"
      ? "-top-6 -right-6"
      : position === "top-left"
      ? "-top-6 -left-6"
      : position === "bottom-left"
      ? "-bottom-6 -left-6"
      : "-bottom-6 -right-6";

  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none absolute ${posCls} h-44 w-44 opacity-50 sm:h-52 sm:w-52 ${className}`}
    >
      <rect
        x="24"
        y="24"
        width="108"
        height="108"
        rx="20"
        stroke="rgb(var(--ns-accent-rgb))"
        strokeOpacity="0.55"
        strokeWidth="1.5"
      />
      <rect
        x="84"
        y="78"
        width="108"
        height="108"
        rx="20"
        stroke="rgb(var(--ns-accent-rgb))"
        strokeOpacity="0.34"
        strokeWidth="1.5"
      />
      <path
        d="M12 150 H64 L82 168 H164"
        stroke="rgb(var(--ns-accent-rgb))"
        strokeOpacity="0.45"
        strokeWidth="1.5"
      />
      <circle cx="164" cy="168" r="3.5" fill="rgb(var(--ns-accent-rgb))" />
    </svg>
  );
}

/**
 * Flowing glossy crimson ribbon wave divider from PDF Pages 19–23.
 */
export function CrimsonWaveDivider({
  placement = "bottom",
  className = "",
}: {
  placement?: "top" | "bottom";
  className?: string;
}) {
  const src =
    placement === "top"
      ? "/images/catalogue/crimson-wave-top.webp"
      : "/images/catalogue/crimson-wave-bottom.webp";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 ${
        placement === "top" ? "top-0" : "bottom-0"
      } overflow-hidden opacity-75 ${className}`}
    >
      <img
        src={src}
        alt=""
        width={1600}
        height={placement === "top" ? 390 : 395}
        decoding="async"
        className="h-auto w-full object-cover object-center select-none"
      />
    </div>
  );
}

/**
 * Frames moody PDF studio photography inside an asymmetric crimson L-bracket & rounded container
 * echoing PDF Pages 06, 07, 08, 10, and 11.
 */
export function NotchedSceneFrame({
  src,
  alt,
  eyebrow,
  title,
  aspectClass = "aspect-[4/4.8]",
}: {
  src: string;
  alt: string;
  eyebrow: string;
  title: string;
  aspectClass?: string;
}) {
  return (
    <div className="relative mx-auto max-w-[390px]">
      {/* Crimson L-bracket halo from PDF Pages 06–11 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-2.5 -left-2.5 h-24 w-24 rounded-tl-[26px] border-t-2 border-l-2 border-ns-accent/80"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-2.5 -bottom-2.5 h-24 w-24 rounded-br-[26px] border-r-2 border-b-2 border-ns-accent/70"
      />

      <div className="relative overflow-hidden rounded-[22px] border border-ns-accent/45 bg-[#0A0305] p-1.5 shadow-[0_24px_60px_-20px_rgba(var(--ns-accent-rgb),0.4)]">
        <div className={`relative overflow-hidden rounded-[16px] ${aspectClass}`}>
          <img
            src={src}
            alt={alt}
            decoding="async"
            className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent"
          />
          <div className="absolute inset-x-0 bottom-0 p-4">
            <div className="font-mono-tabular text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FF7A82]">
              {eyebrow}
            </div>
            <div className="mt-1 text-sm font-semibold text-white">
              {title}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
