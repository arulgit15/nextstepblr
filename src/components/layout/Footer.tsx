"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUp,
  Check,
  Globe,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Youtube,
} from "lucide-react";
import type {
  IndustryItem,
  ServiceItem,
  SiteConfigData,
} from "@/types/cms";
import { BrandLogo } from "@/components/layout/BrandLogo";

function FooterHorizontalLogo({ label }: { label: string }) {
  return (
    <svg
      viewBox="0 0 456 54"
      fill="none"
      role="img"
      aria-label={label}
      className="h-9 w-auto max-w-full sm:h-11 md:h-12"
    >
      {/* N */}
      <path
        d="M4 48V6H12L34 36V6H42V48H34L12 18V48H4Z"
        fill="#FFFFFF"
      />
      {/* E (C-bracket + red >> fast-forward triangles) */}
      <path
        d="M54 14C54 9.58 57.58 6 62 6H92V13.5H62.5V40.5H92V48H62C57.58 48 54 44.42 54 40V14Z"
        fill="#FFFFFF"
      />
      <path d="M65 18L78 27L65 36V18Z" fill="#E00000" />
      <path d="M77 18L90 27L77 36V18Z" fill="#E00000" />
      {/* X */}
      <path
        d="M100 6H110L121 21L132 6H142L126.5 27L143 48H133L121 32.5L109 48H99L115.5 27L100 6Z"
        fill="#FFFFFF"
      />
      {/* T */}
      <path
        d="M148 6H188V13.5H172V48H164V13.5H148V6Z"
        fill="#FFFFFF"
      />

      {/* S */}
      <path
        d="M214 14C214 9.58 217.58 6 222 6H252V13.5H222.5V23H246C250.42 23 254 26.58 254 31V40C254 44.42 250.42 48 246 48H214V40.5H245.5V30.5H222C217.58 30.5 214 26.92 214 22.5V14Z"
        fill="#FFFFFF"
      />
      {/* T */}
      <path
        d="M262 6H302V13.5H286V48H278V13.5H262V6Z"
        fill="#FFFFFF"
      />
      {/* E (Signature red stepped E) */}
      <path
        d="M312 14C312 9.58 315.58 6 320 6H342V13.5H320.5V23H348V30.5H320.5V40.5H354V48H320C315.58 48 312 44.42 312 40V14Z"
        fill="#E00000"
      />
      {/* P */}
      <path
        d="M364 6H396C400.42 6 404 9.58 404 14V24C404 28.42 400.42 32 396 32H372V48H364V6ZM372 13.5V24.5H395.5V13.5H372Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function SocialIcon({ platform }: { platform: string }) {
  const key = platform.toLowerCase();
  if (key.includes("insta")) return <Instagram className="h-3.5 w-3.5" />;
  if (key.includes("linkedin")) return <Linkedin className="h-3.5 w-3.5" />;
  if (key.includes("youtube")) return <Youtube className="h-3.5 w-3.5" />;
  if (key === "x" || key.includes("twitter")) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-3.5 w-3.5">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    );
  }
  return <Globe className="h-3.5 w-3.5" />;
}

export function Footer({
  config,
  services,
  industries,
}: {
  config: SiteConfigData;
  services: ServiceItem[];
  industries: IndustryItem[];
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
    <footer className="relative overflow-hidden border-t border-white/12 bg-[#090A0E] pt-16 pb-10 text-white">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
        {/* Tier 1: Swiss Editorial Masthead Split — Newsletter Brief + Coordinates */}
        <div className="grid grid-cols-1 gap-10 border-b border-white/12 pb-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center">
              <BrandLogo
                logoUrl={config.brand.logoUrl}
                agencyName={config.brand.agencyName}
                width={152}
                height={70}
                surface="dark"
                className="h-10 w-auto max-w-[175px] object-contain"
              />
            </Link>
            <p className="mt-5 max-w-[40ch] text-sm leading-relaxed text-[#B5BAC2]">
              {config.brand.tagline}
            </p>

            <div className="mt-6 space-y-2.5 text-xs text-[#D4D6DA]">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF6B6B]" />
                <span>{config.contact.address}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-3.5 w-3.5 shrink-0 text-[#FF6B6B]" />
                <a
                  href={`mailto:${config.contact.email}`}
                  className="hover:text-[#FF6B6B]"
                >
                  {config.contact.email}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-3.5 w-3.5 shrink-0 text-[#FF6B6B]" />
                <a
                  href={`tel:${config.contact.phone.replace(/\s+/g, "")}`}
                  className="hover:text-[#FF6B6B]"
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
                  aria-label={s.platform}
                  className="inline-flex items-center gap-2 border border-white/15 bg-white/[0.04] px-3 py-1.5 text-[11px] font-medium text-white transition hover:border-ns-accent hover:bg-ns-accent hover:text-white"
                >
                  <SocialIcon platform={s.platform} />
                  <span>{s.platform}</span>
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
                  <Link href="/about" className="hover:text-[#FF6B6B]">
                    About us
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="hover:text-[#FF6B6B]">
                    All services
                  </Link>
                </li>
                <li>
                  <Link href="/pricing" className="hover:text-[#FF6B6B]">
                    Pricing &amp; retainers
                  </Link>
                </li>
                <li>
                  <Link href="/work" className="hover:text-[#FF6B6B]">
                    Client work
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="hover:text-[#FF6B6B]">
                    Blog &amp; guides
                  </Link>
                </li>
                <li>
                  <Link href="/team" className="hover:text-[#FF6B6B]">
                    Our team
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-[#FF6B6B]">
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
                  <Link href="/terms" className="hover:text-[#FF6B6B]">
                    Terms of use
                  </Link>
                </li>
                <li>
                  <Link
                    href="/privacy-policy"
                    className="hover:text-[#FF6B6B]"
                  >
                    Privacy policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/refund-policy"
                    className="hover:text-[#FF6B6B]"
                  >
                    Refund policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Inline Signal Dispatch Newsletter */}
          <div className="lg:col-span-4">
            <div className="border border-white/12 bg-[#111318] p-6">
              <div className="flex items-center justify-between">
                <span className="font-mono-tabular text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FF6B6B]">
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
                <div className="flex items-stretch border border-white/15 bg-[#090A0E]">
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
                    className="inline-flex h-11 shrink-0 items-center gap-1.5 bg-ns-accent px-4 text-xs font-semibold text-ns-accent-ink transition hover:bg-white hover:text-[#090A0E]"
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
                      status === "error" ? "text-red-400" : "text-[#FF6B6B]"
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
        <div className="grid grid-cols-1 divide-y divide-white/[0.08] border-b border-white/12 md:grid-cols-3 md:divide-x md:divide-y-0">
          <div className="py-10 md:pr-8">
            <div className="flex items-center justify-between">
              <span className="font-mono-tabular text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9CA3AF]">
                01 · Services
              </span>
              <span className="font-mono-tabular text-[10px] text-[#FF6B6B]">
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
                  <span className="h-1 w-1 bg-white/25 transition group-hover:bg-ns-accent" />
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
              <span className="font-mono-tabular text-[10px] text-[#FF6B6B]">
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
                  <span className="h-1 w-1 bg-white/25 transition group-hover:bg-ns-accent" />
                  <span>{ind.name}</span>
                </Link>
              ))}
            </div>
          </div>

          <div className="py-10 md:pl-8">
            <div className="flex items-center justify-between">
              <span className="font-mono-tabular text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9CA3AF]">
                03 · Bengaluru HQ
              </span>
              <span className="font-mono-tabular text-[10px] text-[#FF6B6B]">
                560018
              </span>
            </div>
            <h4 className="mt-2 text-sm font-semibold text-white">
              Studio Address
            </h4>
            <div className="mt-4 flex flex-col gap-3 text-xs text-[#A3A7AD]">
              <div className="flex items-start gap-2">
                <span className="mt-1.5 h-1 w-1 shrink-0 bg-ns-accent" />
                <div>
                  <p className="font-medium text-white">NextStep Digital Studio</p>
                  <p className="mt-0.5 leading-relaxed text-[#A3A7AD]">
                    Bengaluru, Karnataka 560018
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <span className="mt-1.5 h-1 w-1 shrink-0 bg-white/30" />
                <div>
                  <p className="font-medium text-white">Working Hours</p>
                  <p className="mt-0.5 leading-relaxed text-[#A3A7AD]">
                    {config.contact.workingHours}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <span className="mt-1.5 h-1 w-1 shrink-0 bg-white/30" />
                <div>
                  <p className="font-medium text-white">Response SLA</p>
                  <p className="mt-0.5 leading-relaxed text-[#A3A7AD]">
                    {config.contact.replySlaText}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tier 3: Centered Seamless Horizontal Brand Logo + Bottom Strip */}
        <div className="relative pt-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-4 inset-x-0 bottom-0 bg-[radial-gradient(ellipse_380px_100px_at_50%_52%,rgba(189,22,34,0.2),transparent_72%)]"
          />
          <div className="relative z-10 flex items-center justify-center py-6">
            <Link href="/" aria-label={`${config.brand.agencyName} Home`}>
              <FooterHorizontalLogo label={config.brand.agencyName} />
            </Link>
          </div>

          <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
            <p className="text-xs text-[#9CA3AF]">
              {config.footer.copyrightText}
            </p>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="group inline-flex h-10 items-center gap-2 border border-white/15 bg-white/[0.04] px-4 text-xs font-semibold text-white transition hover:border-ns-accent hover:bg-ns-accent hover:text-white"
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
