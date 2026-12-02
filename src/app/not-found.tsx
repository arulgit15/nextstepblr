import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PlanetaryHorizon } from "@/components/cosmic/PlanetaryHorizon";

export default function NotFound() {
  return (
    <div className="relative flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden bg-[var(--ns-bg)] px-4 text-center">
      <PlanetaryHorizon intensity="normal" />
      <div className="relative z-10 max-w-md">
        <span className="font-mono-tabular rounded-full border border-ns-accent/40 bg-ns-accent/10 px-4 py-1 text-xs font-semibold text-ns-accent">
          404 · OFF ORBIT
        </span>
        <h1 className="mt-6 text-5xl font-semibold tracking-tight text-white sm:text-6xl">
          Page not found
        </h1>
        <p className="mt-3 text-sm text-[#A3A7AD]">
          The route you requested has moved or doesn&apos;t exist in the
          NextStep universe.
        </p>
        <Link
          href="/"
          className="ns-glass-accent mt-8 inline-flex h-11 items-center gap-2 rounded-full px-6 text-xs font-semibold text-white transition hover:bg-ns-accent hover:text-ns-accent-ink"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Return home</span>
        </Link>
      </div>
    </div>
  );
}
