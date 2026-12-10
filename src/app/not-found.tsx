import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SignalGridBackdrop } from "@/components/cosmic/SignalGridBackdrop";

export default function NotFound() {
  return (
    <div className="relative flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden bg-[var(--ns-bg)] px-4 text-center">
      <SignalGridBackdrop variant="radial" />
      <div className="ns-panel-accent relative z-10 max-w-md p-8 sm:p-10">
        <span className="font-mono-tabular border border-ns-accent/45 bg-ns-accent/10 px-3 py-1 text-xs font-semibold text-ns-accent-soft">
          404 · ROUTE NOT FOUND
        </span>
        <h1 className="mt-6 text-4xl font-semibold tracking-tight text-[var(--ns-text-primary)] sm:text-5xl">
          Page not found
        </h1>
        <p className="mt-3 text-sm text-[var(--ns-text-secondary)]">
          The route you requested has moved or doesn&apos;t exist in the
          NextStep workspace.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex h-11 items-center gap-2 rounded-lg bg-ns-accent px-6 text-xs font-semibold uppercase tracking-[0.08em] text-ns-accent-ink transition hover:bg-white hover:text-[#090A0E]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Return home</span>
        </Link>
      </div>
    </div>
  );
}
