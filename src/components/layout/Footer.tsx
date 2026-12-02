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
    <footer className="relative overflow-hidden border-t border-white/8 bg-[var(--ns-bg)] pt-16 pb-10">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
        {/* Top Row: Brand Info, Sitemap, Resources, Newsletter */}
        <div className="grid grid-cols-1 gap-10 pb-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              {config.brand.logoUrl &&
              config.brand.logoUrl !== "/images/nextstep-mark.svg" ? (
                <img
                  src={config.brand.logoUrl}
                  alt={config.brand.agencyName}
                  className="h-10 w-auto max-w-[170px] object-contain"
                />
              ) : (
                <>
                  <span className="flex h-9 w-9 items-center justify-center rounded-[10px] border border-ns-accent/45 bg-[#0B0F0A] text-sm font-bold text-ns-accent">
                    {config.brand.agencyName.slice(0, 1).toUpperCase()}
                  </span>
                  <div>
                    <div className="text-base font-bold text-white">
                      {config.brand.agencyName}
                    </div>
                    <div className="text-[10px] uppercase tracking-[0.2em] text-[#8B919A]">
                      Digital Agency
                    </div>
                  </div>
                </>
              )}
            </Link>

            <div className="mt-6 space-y-3 text-xs leading-relaxed text-[#A3A7AD]">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ns-accent" />
                <span>{config.contact.address}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-3.5 w-3.5 shrink-0 text-ns-accent" />
                <a
                  href={`mailto:${config.contact.email}`}
                  className="hover:text-white"
                >
                  {config.contact.email}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-3.5 w-3.5 shrink-0 text-ns-accent" />
                <a
                  href={`tel:${config.contact.phone.replace(/\s+/g, "")}`}
                  className="hover:text-white"
                >
                  {config.contact.phone}
                </a>
              </p>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {config.footer.socialLinks.map((s) => (
                <a
                  key={s.platform}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] font-medium text-[#D4D6DA] transition hover:border-ns-accent/50 hover:text-white"
                >
                  {s.platform}
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 lg:col-span-4">
            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8B919A]">
                Site Map
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs text-[#D4D6DA]">
                <li>
                  <Link href="/about" className="hover:text-ns-accent">
                    About us
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="hover:text-ns-accent">
                    All services
                  </Link>
                </li>
                <li>
                  <Link href="/work" className="hover:text-ns-accent">
                    Work & case studies
                  </Link>
                </li>
                <li>
                  <Link href="/team" className="hover:text-ns-accent">
                    Our team
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-ns-accent">
                    Contact us
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8B919A]">
                Resources
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs text-[#D4D6DA]">
                <li>
                  <Link href="/terms" className="hover:text-ns-accent">
                    Terms of use
                  </Link>
                </li>
                <li>
                  <Link href="/privacy-policy" className="hover:text-ns-accent">
                    Privacy policy
                  </Link>
                </li>
                <li>
                  <Link href="/refund-policy" className="hover:text-ns-accent">
                    Refund policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Newsletter Card */}
          <div className="lg:col-span-4">
            <div className="ns-glass rounded-[20px] p-5 sm:p-6">
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ns-accent">
                Join us
              </span>
              <h3 className="mt-2 text-lg font-semibold leading-snug text-white">
                {config.footer.newsletterTitle}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#A3A7AD]">
                {config.footer.newsletterSubtitle}
              </p>

              <form onSubmit={handleSubscribe} className="mt-4">
                <div className="flex items-center gap-2 rounded-full border border-white/10 bg-black/70 p-1.5 pl-4">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    aria-label="Newsletter email"
                    className="w-full bg-transparent text-xs text-white placeholder:text-[#8B919A] focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-white px-4 text-xs font-semibold text-black transition hover:bg-ns-accent"
                  >
                    <span>
                      {status === "done" ? "Joined" : "Subscribe"}
                    </span>
                    {status === "done" ? (
                      <Check className="h-3.5 w-3.5" />
                    ) : (
                      <ArrowRight className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
                {msg && (
                  <p
                    className={`mt-2 text-[11px] ${
                      status === "error" ? "text-red-400" : "text-ns-accent"
                    }`}
                  >
                    {msg}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>

        {/* Programmatic SEO Directories — 3 Columns Side-by-Side */}
        <div className="grid grid-cols-1 gap-10 border-t border-white/8 py-12 md:grid-cols-3">
          <div>
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8B919A]">
              Services
            </span>
            <h4 className="mt-1 text-base font-semibold text-white">
              Growth Services by {config.brand.agencyName}
            </h4>
            <div className="mt-4 flex flex-col gap-2 text-xs text-[#A3A7AD]">
              {services.map((s) => (
                <Link
                  key={s.id}
                  href={`/services/${s.slug}`}
                  className="py-0.5 transition hover:text-ns-accent"
                >
                  {s.title}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8B919A]">
              Industries
            </span>
            <h4 className="mt-1 text-base font-semibold text-white">
              Industries We Scale
            </h4>
            <div className="mt-4 flex flex-col gap-2 text-xs text-[#A3A7AD]">
              {industries.map((ind) => (
                <Link
                  key={ind.id}
                  href={`/industries/${ind.slug}`}
                  className="py-0.5 transition hover:text-ns-accent"
                >
                  {ind.name}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8B919A]">
              Locations
            </span>
            <h4 className="mt-1 text-base font-semibold text-white">
              Digital Agency Across India & Global Hubs
            </h4>
            <div className="mt-4 flex flex-col gap-2 text-xs text-[#A3A7AD]">
              {locations.map((loc) => (
                <Link
                  key={loc.id}
                  href={`/locations/${loc.slug}`}
                  className="py-0.5 transition hover:text-ns-accent"
                >
                  Digital Agency in {loc.city}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Giant Watermark + Light-Beam Back to Top */}
        <div className="relative mt-4 flex flex-col items-center border-t border-white/8 pt-10">
          <div
            aria-hidden="true"
            className="pointer-events-none select-none text-center text-[15vw] font-bold leading-none tracking-[-0.04em] text-white/[0.04] sm:text-[130px] lg:text-[180px]"
          >
            {config.footer.watermarkText}
          </div>

          <div className="relative mt-4 flex w-full items-center justify-center py-4">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-12 w-[72%] max-w-[420px] rounded-full bg-ns-accent/28 blur-[24px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-px w-full max-w-[540px] bg-gradient-to-r from-transparent via-[var(--ns-accent)] to-transparent opacity-90"
            />
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="group relative inline-flex h-10 items-center gap-2 rounded-full border border-ns-accent/60 bg-[#F5F3EE] px-6 text-xs font-semibold text-[#080A09] shadow-[0_0_28px_rgba(var(--ns-accent-rgb),0.45),inset_0_1px_0_rgba(255,255,255,0.9)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-ns-accent hover:text-ns-accent-ink hover:shadow-[0_0_38px_rgba(var(--ns-accent-rgb),0.7)]"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
            </button>
          </div>

          <p className="mt-5 text-center text-[11px] text-[#8B919A]">
            {config.footer.copyrightText}
          </p>
        </div>
      </div>
    </footer>
  );
}
