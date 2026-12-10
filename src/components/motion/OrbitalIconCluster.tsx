import React from "react";
import {
  Bot,
  Clapperboard,
  Code2,
  LineChart,
  Megaphone,
  PenTool,
  Search,
  Smartphone,
} from "lucide-react";

const NODES = [
  { Icon: Code2, label: "Next.js Web" },
  { Icon: Search, label: "Technical SEO" },
  { Icon: PenTool, label: "Brand UI" },
  { Icon: Megaphone, label: "Google & Meta Ads" },
  { Icon: Clapperboard, label: "Video & Reels" },
  { Icon: Bot, label: "AI & CRM" },
  { Icon: Smartphone, label: "Mobile CRO" },
  { Icon: LineChart, label: "Analytics" },
];

export function OrbitalIconCluster({
  centerTop = "ONE TEAM",
  centerTitle = "NextStep Core",
  compact = false,
}: {
  centerTop?: string;
  centerTitle?: string;
  compact?: boolean;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-[var(--ns-border)] bg-[var(--ns-surface)] ${
        compact ? "p-5" : "p-6 sm:p-8"
      }`}
    >
      {/* Subtle radial glow tuned to site accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(var(--ns-accent-rgb),0.16),transparent_68%)]"
      />

      {/* Concentric signal rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full border border-ns-accent/35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[var(--ns-border-strong)]"
      />

      <div className="relative z-10 flex flex-col items-center">
        <div className="mb-5 border border-ns-accent bg-[#090A0E] px-4 py-2 text-center shadow-[0_10px_28px_-10px_rgba(var(--ns-accent-rgb),0.35)]">
          <div className="font-mono-tabular text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FF858D]">
            {centerTop}
          </div>
          <div className="mt-0.5 text-sm font-semibold text-white">
            {centerTitle}
          </div>
        </div>

        <div className="grid w-full grid-cols-2 gap-2.5 sm:grid-cols-4">
          {NODES.map(({ Icon, label }) => (
            <div
              key={label}
              className="group flex items-center gap-2.5 rounded-lg border border-[var(--ns-border)] bg-[var(--ns-bg-alt)] px-3 py-2.5 transition duration-200 hover:border-ns-accent"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-ns-accent/35 bg-ns-accent/12 text-ns-accent-soft transition group-hover:bg-ns-accent group-hover:text-ns-accent-ink">
                <Icon className="h-3.5 w-3.5" />
              </span>
              <span className="truncate text-[11px] font-medium text-[var(--ns-text-secondary)] group-hover:text-[var(--ns-text-primary)]">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
