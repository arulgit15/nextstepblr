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
  const items =
    brands && brands.length > 0
      ? brands
      : DEFAULT_HOMEPAGE.trustedBrands || [];
  const heading =
    label || DEFAULT_HOMEPAGE.trustedBrandsLabel || "Trusted by ambitious brands";

  if (items.length === 0) return null;

  // Repeat items enough times so the right-to-left track seamlessly loops on wide screens
  const trackItems = items.length < 6 ? [...items, ...items, ...items] : [...items, ...items];

  return (
    <section
      aria-label="Trusted brands"
      className="relative overflow-hidden border-b border-[var(--ns-border)] bg-[var(--ns-bg-alt)] py-5"
    >
      <div className="mx-auto flex max-w-[1360px] flex-col gap-4 px-4 sm:px-8 md:flex-row md:items-center md:gap-8">
        <div className="shrink-0 md:border-r md:border-[var(--ns-border)] md:pr-8">
          <p className="max-w-[16ch] text-xs font-semibold leading-snug text-[var(--ns-text-primary)] sm:text-sm">
            {heading}
          </p>
        </div>

        <div className="ns-ticker-pause relative min-w-0 flex-1 overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-[var(--ns-bg-alt)] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-[var(--ns-bg-alt)] to-transparent" />

          <div className="flex w-max">
            <div className="ns-ticker-left flex shrink-0 items-center gap-10 pr-10 sm:gap-14 sm:pr-14">
              {trackItems.map((brand, idx) => (
                <div
                  key={`${brand.id}-${idx}`}
                  className="flex shrink-0 items-center gap-2.5 opacity-85 transition hover:opacity-100"
                >
                  {brand.logoUrl ? (
                    <img
                      src={brand.logoUrl}
                      alt={brand.name}
                      height={32}
                      decoding="async"
                      className="h-7 w-auto max-w-[130px] object-contain grayscale transition duration-200 hover:grayscale-0 sm:h-8"
                    />
                  ) : (
                    <div className="flex items-center gap-2 text-[var(--ns-text-primary)]">
                      <span className="flex h-7 w-7 items-center justify-center rounded-md border border-ns-accent/40 bg-[#090A0E] font-mono-tabular text-[11px] font-bold uppercase text-white">
                        {brand.name.slice(0, 2)}
                      </span>
                      <span className="text-sm font-semibold tracking-tight sm:text-base">
                        {brand.name}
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
