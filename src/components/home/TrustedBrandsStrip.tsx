"use client";

import React from "react";
import type { TrustedBrandItem } from "@/types/cms";
import { DEFAULT_HOMEPAGE } from "@/lib/default-seed";

export function TrustedBrandsStrip({
  label,
  brands,
}: {
  label?: string;
  brands?: TrustedBrandItem[];
}) {
  const hasRealLogos = Boolean(
    brands && brands.some((b) => b.logoUrl && b.logoUrl.trim().length > 0)
  );
  const items = hasRealLogos
    ? brands!
    : DEFAULT_HOMEPAGE.trustedBrands || [];
  const heading = hasRealLogos
    ? label || DEFAULT_HOMEPAGE.trustedBrandsLabel || "Clients we've worked with"
    : DEFAULT_HOMEPAGE.trustedBrandsLabel || "Clients we've worked with";

  if (items.length === 0) return null;

  // Repeat items enough times so the right-to-left track seamlessly loops on wide screens
  const trackItems = items.length < 6 ? [...items, ...items, ...items] : [...items, ...items];

  return (
    <section
      aria-label="Clients we have worked with"
      className="relative overflow-hidden border-b border-[var(--ns-border)] bg-[var(--ns-bg-alt)] py-6"
    >
      <div className="mx-auto flex max-w-[1360px] flex-col gap-4 px-4 sm:px-8 md:flex-row md:items-center md:gap-8">
        <div className="shrink-0 md:border-r md:border-[var(--ns-border)] md:pr-8">
          <p className="max-w-[18ch] text-xs font-semibold leading-snug text-[var(--ns-text-primary)] sm:text-sm">
            {heading}
          </p>
        </div>

        <div className="ns-ticker-pause relative min-w-0 flex-1 overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-[var(--ns-bg-alt)] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-[var(--ns-bg-alt)] to-transparent" />

          <div className="flex w-max py-1.5">
            <div className="ns-ticker-left flex shrink-0 items-center gap-5 pr-5 sm:gap-7 sm:pr-7">
              {trackItems.map((brand, idx) => (
                <div
                  key={`${brand.id}-${idx}`}
                  className="flex shrink-0 items-center"
                >
                  {brand.logoUrl ? (
                    <div
                      title={brand.name}
                      className="flex h-16 w-16 items-center justify-center rounded-full border border-white/25 bg-white p-2.5 shadow-[0_8px_24px_-12px_rgba(0,0,0,0.65)] transition duration-200 hover:scale-105 hover:border-ns-accent/70 hover:shadow-[0_10px_28px_-10px_rgba(var(--ns-accent-rgb),0.45)] sm:h-20 sm:w-20 sm:p-3"
                    >
                      <img
                        src={brand.logoUrl}
                        alt={brand.name}
                        width={80}
                        height={80}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-contain"
                      />
                    </div>
                  ) : (
                    <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/25 bg-white p-2 text-center shadow-[0_8px_24px_-12px_rgba(0,0,0,0.65)] sm:h-20 sm:w-20">
                      <span className="font-mono-tabular text-xs font-bold uppercase text-[#090A0E]">
                        {brand.name.slice(0, 3)}
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
