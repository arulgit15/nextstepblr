"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUp, Check, Mail, MapPin, Phone } from "lucide-react";
import type {
  IndustryItem,
  LocationItem,
  ServiceItem,
  SiteConfigData,
} from "@/types/cms";
import { BrandLogo } from "@/components/layout/BrandLogo";

export function Footer({
  config,
  services,
  industries,
  locations,
}: {
  config: SiteConfigData;
  services: ServiceItem[];
  industries: IndustryItem[];
  locations: LocationItem[];
}) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">(
    "idle"
  );
  const [msg, setMsg] = useState("");

  async function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setMsg("");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source: "footer" }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setMsg(data.error || "Enter a valid email");
      } else {
        setStatus("done");
        setEmail("");
        setMsg("Subscribed. Watch your inbox.");
      }
    } catch {
      setStatus("error");
      setMsg("Network error.");
    }
  }

  return (
    <footer className="relative overflow-hidden border-t border-white/12 bg-[var(--ns-bg)] pt-16 pb-10">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
        {/* Tier 1: Swiss Editorial Masthead Split — Newsletter Brief + Coordinates */}
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center">
              <BrandLogo
                logoUrl={config.brand.logoUrl}
                agencyName={config.brand.agencyName}
                width={152}
                height={70}
                className="h-10 w-auto max-w-[175px] object-contain"
              />
            </Link>
            <p className="mt-5 max-w-[40ch] text-sm leading-relaxed text-[#B5BAC2]">
              {config.brand.tagline}
            </p>

            <div className="mt-6 space-y-2.5 text-xs text-[#A3A7AD]">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ns-accent-soft" />
                <span>{config.contact.address}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-3.5 w-3.5 shrink-0 text-ns-accent-soft" />
                <a
                  href={`mailto:${config.contact.email}`}
                  className="hover:text-white"
                >
                  {config.contact.email}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-3.5 w-3.5 shrink-0 text-ns-accent-soft" />
                <a
                  href={`tel:${config.contact.phone.replace(/\s+/g, "")}`}
                  className="hover:text-white"
                >
                  {config.contact.phone}
                </a>
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {config.footer.socialLinks.map((s) => (
                <a
                  key={s.platform}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className="border border-white/12 bg-white/[0.03] px-3 py-1.5 text-[11px] font-medium text-[#D4D6DA] transition hover:border-ns-accent hover:text-white"
                >
                  {s.platform}
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-2 lg:col-span-3">
            <div>
              <h3 className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9CA3AF]">
                Studio
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs text-[#D4D6DA]">
                <li>
                  <Link href="/about" className="hover:text-ns-accent-soft">
                    About us
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="hover:text-ns-accent-soft">
                    All services
                  </Link>
                </li>
                <li>
                  <Link href="/work" className="hover:text-ns-accent-soft">
                    Client work
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="hover:text-ns-accent-soft">
                    Blog &amp; guides
                  </Link>
                </li>
                <li>
                  <Link href="/team" className="hover:text-ns-accent-soft">
                    Our team
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-ns-accent-soft">
                    Contact us
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9CA3AF]">
                Legal
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs text-[#D4D6DA]">
                <li>
                  <Link href="/terms" className="hover:text-ns-accent-soft">
                    Terms of use
                  </Link>
                </li>
                <li>
                  <Link
                    href="/privacy-policy"
                    className="hover:text-ns-accent-soft"
                  >
                    Privacy policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/refund-policy"
                    className="hover:text-ns-accent-soft"
                  >
                    Refund policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Inline Signal Dispatch Newsletter */}
          <div className="lg:col-span-4">
            <div className="ns-panel p-6">
              <div className="flex items-center justify-between">
                <span className="font-mono-tabular text-[10px] font-semibold uppercase tracking-[0.2em] text-ns-accent-soft">
                  Signal Dispatch
                </span>
                <span className="h-2 w-2 bg-ns-accent" />
              </div>
              <h3 className="mt-2.5 text-lg font-semibold leading-snug text-white">
                {config.footer.newsletterTitle}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#A3A7AD]">
                {config.footer.newsletterSubtitle}
              </p>

              <form onSubmit={handleSubscribe} className="mt-5">
                <div className="flex items-stretch border border-white/15 bg-black">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    aria-label="Newsletter email"
                    className="h-11 w-full bg-transparent px-3.5 text-xs text-white placeholder:text-[#8B919A] focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="inline-flex h-11 shrink-0 items-center gap-1.5 bg-ns-accent px-4 text-xs font-semibold text-ns-accent-ink transition hover:bg-white hover:text-black"
                  >
                    <span>{status === "done" ? "Joined" : "Subscribe"}</span>
                    {status === "done" ? (
                      <Check className="h-3.5 w-3.5" />
                    ) : (
                      <ArrowRight className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
                {msg && (
                  <p
                    className={`mt-2.5 text-[11px] ${
                      status === "error" ? "text-red-400" : "text-ns-accent-soft"
                    }`}
                  >
                    {msg}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>

        {/* Tier 2: Hairline Directory Matrix */}
        <div className="grid grid-cols-1 divide-y divide-white/[0.08] border-b border-white/10 md:grid-cols-3 md:divide-x md:divide-y-0">
          <div className="py-10 md:pr-8">
            <div className="flex items-center justify-between">
              <span className="font-mono-tabular text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9CA3AF]">
                01 · Services
              </span>
              <span className="font-mono-tabular text-[10px] text-ns-accent-soft">
                {services.length}
              </span>
            </div>
            <h4 className="mt-2 text-sm font-semibold text-white">
              Growth Services by {config.brand.agencyName}
            </h4>
            <div className="mt-4 flex flex-col gap-1.5 text-xs text-[#A3A7AD]">
              {services.map((s) => (
                <Link
                  key={s.id}
                  href={`/services/${s.slug}`}
                  className="group flex items-center gap-2 py-0.5 transition hover:text-white"
                >
                  <span className="h-1 w-1 bg-white/20 transition group-hover:bg-ns-accent" />
                  <span>{s.title}</span>
                </Link>
              ))}
            </div>
          </div>

          <div className="py-10 md:px-8">
            <div className="flex items-center justify-between">
              <span className="font-mono-tabular text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9CA3AF]">
                02 · Industries
              </span>
              <span className="font-mono-tabular text-[10px] text-ns-accent-soft">
                {industries.length}
              </span>
            </div>
            <h4 className="mt-2 text-sm font-semibold text-white">
              Industries We Scale
            </h4>
            <div className="mt-4 flex flex-col gap-1.5 text-xs text-[#A3A7AD]">
              {industries.map((ind) => (
                <Link
                  key={ind.id}
                  href={`/industries/${ind.slug}`}
                  className="group flex items-center gap-2 py-0.5 transition hover:text-white"
                >
                  <span className="h-1 w-1 bg-white/20 transition group-hover:bg-ns-accent" />
                  <span>{ind.name}</span>
                </Link>
              ))}
            </div>
          </div>

          <div className="py-10 md:pl-8">
            <div className="flex items-center justify-between">
              <span className="font-mono-tabular text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9CA3AF]">
                03 · Locations
              </span>
              <span className="font-mono-tabular text-[10px] text-ns-accent-soft">
                {locations.length}
              </span>
            </div>
            <h4 className="mt-2 text-sm font-semibold text-white">
              Digital Agency Hubs
            </h4>
            <div className="mt-4 flex flex-col gap-1.5 text-xs text-[#A3A7AD]">
              {locations.map((loc) => (
                <Link
                  key={loc.id}
                  href={`/locations/${loc.slug}`}
                  className="group flex items-center gap-2 py-0.5 transition hover:text-white"
                >
                  <span className="h-1 w-1 bg-white/20 transition group-hover:bg-ns-accent" />
                  <span>Digital Agency in {loc.city}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Tier 3: Running-Light Outline Architectural Wordmark + Bottom Strip */}
        <div className="pt-8">
          <svg
            aria-hidden="true"
            role="presentation"
            viewBox="0 0 1200 170"
            className="pointer-events-none h-auto w-full select-none"
          >
            <defs>
              <linearGradient id="ns-footer-wordmark-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(var(--ns-accent-rgb), 0.7)" />
                <stop offset="50%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="rgb(var(--ns-accent-rgb))" />
              </linearGradient>
            </defs>

            {/* Base etched letter skeleton */}
            <text
              x="50%"
              y="138"
              textAnchor="middle"
              fill="rgba(255,255,255,0.018)"
              stroke="rgba(255,255,255,0.09)"
              strokeWidth="1.15"
              fontSize="158"
              fontWeight="700"
              letterSpacing="-5"
            >
              {config.footer.watermarkText}
            </text>

            {/* Mobile: Static crisp illuminated outline (keeps Mobile Lighthouse TBT ~30ms / Perf 100) */}
            <text
              x="50%"
              y="138"
              textAnchor="middle"
              fill="none"
              stroke="url(#ns-footer-wordmark-grad)"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              fontSize="158"
              fontWeight="700"
              letterSpacing="-5"
              opacity="0.55"
              className="md:hidden"
            >
              {config.footer.watermarkText}
            </text>

            {/* Desktop: Soft crimson running glow aura + crisp white/accent running outline beam */}
            <g className="hidden md:block">
              <text
                x="50%"
                y="138"
                textAnchor="middle"
                fill="none"
                stroke="rgba(var(--ns-accent-rgb), 0.36)"
                strokeWidth="3.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                fontSize="158"
                fontWeight="700"
                letterSpacing="-5"
                className="ns-wordmark-outline-halo"
              >
                {config.footer.watermarkText}
              </text>

              <text
                x="50%"
                y="138"
                textAnchor="middle"
                fill="none"
                stroke="url(#ns-footer-wordmark-grad)"
                strokeWidth="1.65"
                strokeLinecap="round"
                strokeLinejoin="round"
                fontSize="158"
                fontWeight="700"
                letterSpacing="-5"
                className="ns-wordmark-outline-run"
              >
                {config.footer.watermarkText}
              </text>
            </g>
          </svg>

          <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-6 sm:flex-row">
            <p className="text-xs text-[#9CA3AF]">
              {config.footer.copyrightText}
            </p>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="group inline-flex h-10 items-center gap-2 border border-white/15 bg-white/[0.03] px-4 text-xs font-semibold text-white transition hover:border-ns-accent hover:bg-ns-accent hover:text-ns-accent-ink"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
