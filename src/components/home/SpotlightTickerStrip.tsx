import React from "react";
import { DEFAULT_HOMEPAGE } from "@/lib/default-seed";

export function SpotlightTickerStrip({ items }: { items?: string[] }) {
  const list = items && items.length > 0 ? items : DEFAULT_HOMEPAGE.tickerItems || [];
  const seamlessLoop = [...list, ...list, ...list, ...list];

  return (
    <section
      aria-label="NextStep agency principles"
      className="relative z-20 overflow-hidden border-y border-ns-accent/55 bg-[#090A0E] py-4 text-white"
    >
      <div className="ns-ticker-pause overflow-hidden">
        <div className="ns-ticker-left flex w-max items-center will-change-transform">
          {seamlessLoop.map((phrase, idx) => (
            <div key={`${phrase}-${idx}`} className="flex shrink-0 items-center">
              <span className="font-mono-tabular px-5 text-xs font-semibold uppercase tracking-[0.2em] text-white sm:px-7 sm:text-sm">
                {phrase}
              </span>
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-ns-accent"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
