import React from "react";
import type { LegalPageData } from "@/types/cms";

export function LegalView({ page }: { page: LegalPageData }) {
  return (
    <section className="mx-auto max-w-[860px] px-4 pt-36 pb-24 sm:px-8">
      <span className="inline-flex rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1 text-xs text-ns-accent">
        Updated {page.lastUpdated}
      </span>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
        {page.title}
      </h1>

      <div className="mt-10 space-y-8 border-t border-white/10 pt-8">
        {page.sections.map((sec) => (
          <div key={sec.heading} className="ns-glass rounded-[20px] p-6">
            <h2 className="text-lg font-semibold text-white">{sec.heading}</h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#B5BAC2]">
              {sec.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
