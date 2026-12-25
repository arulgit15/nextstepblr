import React from "react";

export default function Loading() {
  return (
    <div className="min-h-screen bg-[var(--ns-bg)]">
      {/* Instant top crimson loading hairline */}
      <div className="fixed top-0 right-0 left-0 z-[100] h-[2px] overflow-hidden bg-white/10">
        <div className="h-full w-1/3 animate-[nsLoadSlide_0.9s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-ns-accent to-transparent" />
      </div>

      {/* Minimal obsidian skeleton matching page container */}
      <div className="mx-auto max-w-[1360px] px-4 pt-28 pb-16 sm:px-8">
        <div className="h-6 w-40 animate-pulse rounded bg-white/10" />
        <div className="mt-5 h-12 w-3/4 max-w-[620px] animate-pulse rounded-lg bg-white/10" />
        <div className="mt-4 h-4 w-2/3 max-w-[480px] animate-pulse rounded bg-white/5" />
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          <div className="h-56 animate-pulse rounded-2xl border border-white/10 bg-white/[0.03]" />
          <div className="h-56 animate-pulse rounded-2xl border border-white/10 bg-white/[0.03]" />
          <div className="h-56 animate-pulse rounded-2xl border border-white/10 bg-white/[0.03]" />
        </div>
      </div>
    </div>
  );
}
