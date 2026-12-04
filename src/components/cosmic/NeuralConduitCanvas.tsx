import React from "react";

const LEFT_SYNAPSE_Y = [14, 29, 46, 63, 81];
const RIGHT_SYNAPSE_Y = [18, 35, 52, 69, 86];

const PHOTON_TRACKS: ReadonlyArray<{
  posStyle: React.CSSProperties;
  desktopOnly?: boolean;
  speedClass: string;
  delayA: string;
  delayB: string;
}> = [
  {
    posStyle: { left: "5%" },
    speedClass: "ns-neural-packet",
    delayA: "-1.2s",
    delayB: "-4.8s",
  },
  {
    posStyle: { left: "9.4%" },
    desktopOnly: true,
    speedClass: "ns-neural-packet-slow",
    delayA: "-2.9s",
    delayB: "-7.6s",
  },
  {
    posStyle: { left: "50%" },
    speedClass: "ns-neural-packet-fast",
    delayA: "-0.6s",
    delayB: "-3.4s",
  },
  {
    posStyle: { left: "90.6%" },
    desktopOnly: true,
    speedClass: "ns-neural-packet-slow",
    delayA: "-4.4s",
    delayB: "-8.9s",
  },
  {
    posStyle: { left: "95%" },
    speedClass: "ns-neural-packet",
    delayA: "-2.1s",
    delayB: "-5.7s",
  },
];

/**
 * Architectural multi-strand SVG neural conduits paired with GPU-composited
 * upward photon light packets (`translate3d`) flowing from the bottom
 * convergence root into the Hero section. Zero main-thread JS or SVG stroke repaints.
 */
export function NeuralConduitCanvas() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[2] overflow-hidden"
    >
      {/* Subtle vertical aura rising from bottom root */}
      <div
        className="absolute inset-x-0 bottom-0 h-56 opacity-40"
        style={{
          background:
            "radial-gradient(ellipse 60% 100% at 50% 100%, rgba(var(--ns-accent-rgb), 0.3), transparent 72%)",
        }}
      />

      {/* Static Full-Height Bezier Neural Trace Skeleton (bottom y=2400 -> top y=0) */}
      <svg
        viewBox="0 0 1440 2400"
        preserveAspectRatio="none"
        className="h-full w-full"
      >
        <defs>
          <linearGradient id="ns-neural-grad-a" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="rgba(var(--ns-accent-rgb), 0.14)" />
            <stop offset="50%" stopColor="rgba(var(--ns-accent-rgb), 0.36)" />
            <stop offset="100%" stopColor="rgba(255, 255, 255, 0.22)" />
          </linearGradient>
          <linearGradient id="ns-neural-grad-b" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="rgba(var(--ns-accent-rgb), 0.08)" />
            <stop offset="55%" stopColor="rgba(var(--ns-accent-rgb), 0.24)" />
            <stop offset="100%" stopColor="rgba(255, 255, 255, 0.14)" />
          </linearGradient>
        </defs>

        {/* Wide Subtle Halo Paths */}
        <g
          fill="none"
          stroke="rgba(var(--ns-accent-rgb), 0.09)"
          strokeWidth="3.5"
          vectorEffect="non-scaling-stroke"
        >
          <path d="M 680 2400 C 440 2260, 72 2160, 72 1920 C 72 1680, 128 1500, 96 1240 C 64 980, 112 720, 88 460 C 66 240, 260 120, 420 0" />
          <path d="M 720 2400 C 720 2100, 680 1820, 720 1520 C 760 1220, 690 920, 720 620 C 745 360, 710 180, 720 0" />
          <path d="M 760 2400 C 1000 2260, 1368 2160, 1368 1920 C 1368 1680, 1312 1500, 1344 1240 C 1376 980, 1328 720, 1352 460 C 1374 240, 1180 120, 1020 0" />
        </g>

        {/* Crisp Hairline Neural Wires */}
        <g
          fill="none"
          strokeWidth="1.15"
          vectorEffect="non-scaling-stroke"
        >
          <path
            stroke="url(#ns-neural-grad-a)"
            d="M 680 2400 C 440 2260, 72 2160, 72 1920 C 72 1680, 128 1500, 96 1240 C 64 980, 112 720, 88 460 C 66 240, 260 120, 420 0"
          />
          <path
            stroke="url(#ns-neural-grad-b)"
            d="M 705 2400 C 520 2290, 140 2180, 140 1940 C 140 1660, 68 1420, 134 1140 C 180 940, 64 680, 132 420 C 180 240, 320 130, 520 0"
          />
          <path
            stroke="url(#ns-neural-grad-a)"
            d="M 720 2400 C 720 2100, 680 1820, 720 1520 C 760 1220, 690 920, 720 620 C 745 360, 710 180, 720 0"
          />
          <path
            stroke="url(#ns-neural-grad-b)"
            d="M 735 2400 C 920 2290, 1300 2180, 1300 1940 C 1300 1660, 1372 1420, 1306 1140 C 1260 940, 1376 680, 1308 420 C 1260 240, 1120 130, 920 0"
          />
          <path
            stroke="url(#ns-neural-grad-a)"
            d="M 760 2400 C 1000 2260, 1368 2160, 1368 1920 C 1368 1680, 1312 1500, 1344 1240 C 1376 980, 1328 720, 1352 460 C 1374 240, 1180 120, 1020 0"
          />
        </g>
      </svg>

      {/* GPU-Composited Upward Photon Packets (strictly transform + opacity, zero paint) */}
      {PHOTON_TRACKS.map((track, idx) => (
        <div
          key={`track-${idx}`}
          style={track.posStyle}
          className={`absolute inset-y-0 w-3 -translate-x-1/2 ${
            track.desktopOnly ? "hidden lg:block" : "block"
          }`}
        >
          {/* Faint vertical conduit thread */}
          <div className="mx-auto h-full w-px bg-gradient-to-t from-[rgba(var(--ns-accent-rgb),0.22)] via-[rgba(var(--ns-accent-rgb),0.08)] to-transparent" />

          {/* Staggered upward photon beam A */}
          <div
            style={{ animationDelay: track.delayA }}
            className={`absolute inset-x-0 bottom-0 flex h-44 justify-center ${track.speedClass}`}
          >
            <div className="h-full w-[2px] rounded-full bg-gradient-to-b from-white via-[rgb(var(--ns-accent-rgb))] to-transparent shadow-[0_0_12px_rgba(var(--ns-accent-rgb),0.9)]" />
          </div>

          {/* Staggered upward photon beam B */}
          <div
            style={{ animationDelay: track.delayB }}
            className={`absolute inset-x-0 bottom-0 flex h-36 justify-center opacity-80 ${track.speedClass}`}
          >
            <div className="h-full w-[1.5px] rounded-full bg-gradient-to-b from-white via-[rgb(var(--ns-accent-rgb))] to-transparent shadow-[0_0_10px_rgba(var(--ns-accent-rgb),0.75)]" />
          </div>
        </div>
      ))}

      {/* Synaptic Junction Nodes along Outer Desktop Gutters (static glow, zero ping overhead) */}
      <div className="hidden lg:block">
        {LEFT_SYNAPSE_Y.map((pct, i) => (
          <span
            key={`ls-${pct}`}
            style={{ top: `${pct}%`, left: i % 2 === 0 ? "5%" : "9.4%" }}
            className="absolute flex h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-ns-accent/60 bg-black shadow-[0_0_12px_rgba(var(--ns-accent-rgb),0.7)]"
          >
            <span className="h-1 w-1 rounded-full bg-white/90" />
          </span>
        ))}
        {RIGHT_SYNAPSE_Y.map((pct, i) => (
          <span
            key={`rs-${pct}`}
            style={{ top: `${pct}%`, right: i % 2 === 0 ? "5%" : "9.4%" }}
            className="absolute flex h-2.5 w-2.5 translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-ns-accent/60 bg-black shadow-[0_0_12px_rgba(var(--ns-accent-rgb),0.7)]"
          >
            <span className="h-1 w-1 rounded-full bg-white/90" />
          </span>
        ))}
      </div>
    </div>
  );
}
