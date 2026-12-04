import React from "react";
import type { LegalPageData } from "@/types/cms";

export function LegalView({ page }: { page: LegalPageData }) {
  return (
    <section className="mx-auto max-w-[1160px] px-4 pt-36 pb-24 sm:px-8">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
          <span className="inline-flex border border-black/15 bg-[#F6F7F9] px-3 py-1 font-mono-tabular text-[11px] text-ns-accent-soft">
            Updated {page.lastUpdated}
          </span>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-[#090A0E] sm:text-5xl">
            {page.title}
          </h1>
          <div className="mt-6 space-y-2 border-t border-black/10 pt-5 text-xs text-[#525866]">
            {page.sections.map((sec, idx) => (
              <div key={sec.heading} className="flex items-center gap-2.5">
                <span className="font-mono-tabular text-[10px] text-ns-accent-soft">
                  0{idx + 1}
                </span>
                <span className="truncate">{sec.heading}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="divide-y divide-black/10 border-y border-black/10 lg:col-span-8">
          {page.sections.map((sec, idx) => (
            <div key={sec.heading} className="py-7">
              <div className="font-mono-tabular text-[10px] text-ns-accent-soft">
                SECTION 0{idx + 1}
              </div>
              <h2 className="mt-2 text-lg font-semibold text-[#090A0E]">
                {sec.heading}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#454A57]">
                {sec.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
