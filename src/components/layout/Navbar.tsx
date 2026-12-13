"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  Camera,
  ChevronDown,
  Code2,
  FileText,
  Menu,
  PenTool,
  Share2,
  Sparkles,
  UserCheck,
  X,
} from "lucide-react";
import type { SiteConfigData, ServiceCategory } from "@/types/cms";
import { SERVICES_DISCIPLINES, type DisciplineId } from "@/lib/services-formula-data";
import { BrandLogo } from "@/components/layout/BrandLogo";

const DISCIPLINE_ICON_MAP: Record<DisciplineId, React.ComponentType<{ className?: string }>> = {
  "web-ai": Code2,
  "graphic-design": PenTool,
  "social-media": Share2,
  "content-writing": FileText,
  "videography-photography": Camera,
  "personal-branding": UserCheck,
  "brand-strategy": Sparkles,
};

export function Navbar({
  config,
  categories: _categories,
  onOpenModal,
}: {
  config: SiteConfigData;
  categories: ServiceCategory[];
  onOpenModal: () => void;
}) {
  const pathname = usePathname();
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const megaTitle =
    !config.navigation.megaMenuTitle ||
    config.navigation.megaMenuTitle === "One team for every channel"
      ? "The Revenue Formula"
      : config.navigation.megaMenuTitle;

  const megaSubtitle =
    !config.navigation.megaMenuSubtitle ||
    config.navigation.megaMenuSubtitle.toLowerCase().includes("seven") ||
    config.navigation.megaMenuSubtitle.toLowerCase().includes("four integrated")
      ? "Seven integrated growth systems running from one strategy — pick a discipline to explore deliverables and how we turn attention into cash flow."
      : config.navigation.megaMenuSubtitle;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 32);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {config.announcementBar.enabled && (
        <div className="relative z-40 border-b border-ns-accent/40 bg-[#090A0E] px-4 py-2 text-center text-xs text-white">
          <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-ns-accent align-middle" />
          <span>{config.announcementBar.text}</span>
          {config.announcementBar.ctaLabel && (
            <Link
              href={config.announcementBar.ctaHref || "/contact"}
              className="ml-2 font-semibold text-white underline decoration-ns-accent underline-offset-4 hover:text-ns-accent"
            >
              {config.announcementBar.ctaLabel}
            </Link>
          )}
        </div>
      )}

      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? "border-b border-white/12 bg-[#090A0E]/95 py-2 shadow-[0_12px_32px_-16px_rgba(0,0,0,0.85)] backdrop-blur-xl"
            : "border-b border-white/[0.08] bg-[#090A0E] py-2.5"
        }`}
        onMouseLeave={() => setMegaOpen(false)}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-4 sm:px-8">
          {/* Left: Logo on Black Navbar */}
          <Link
            href="/"
            className="group flex h-11 items-center gap-3 pr-2 transition"
            aria-label={`${config.brand.agencyName} Home`}
          >
            <BrandLogo
              logoUrl={config.brand.logoUrl}
              agencyName={config.brand.agencyName}
              width={122}
              height={56}
              priority
              surface="dark"
              className="h-8 w-auto max-w-[150px] object-contain sm:h-9"
            />
          </Link>

          {/* Center-Right: Architectural Hairline Navigation (Desktop) */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center divide-x divide-white/10 border border-white/12 bg-white/[0.03] md:flex"
          >
            {config.navigation.items
              .filter((item) => item.href !== "/team")
              .map((item) => {
              const isServices = item.href === "/services";
              const isActive =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href));

              return (
                <div
                  key={item.href}
                  onMouseEnter={() => setMegaOpen(isServices)}
                >
                  <Link
                    href={item.href}
                    className={`group relative inline-flex h-10 items-center gap-1.5 px-2.5 text-xs font-medium tracking-tight transition-colors lg:gap-2 lg:px-4 ${
                      isActive || (isServices && megaOpen)
                        ? "bg-white/[0.08] font-semibold text-white"
                        : "text-[#D4D6DA] hover:bg-white/[0.05] hover:text-white"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isServices && (
                      <ChevronDown
                        className={`h-3 w-3 text-[#9CA3AF] transition-transform duration-200 ${
                          megaOpen ? "rotate-180 text-[#FF6B6B]" : ""
                        }`}
                      />
                    )}
                    <span
                      className={`absolute inset-x-0 bottom-0 h-[2px] bg-ns-accent transition-transform duration-200 origin-left ${
                        isActive || (isServices && megaOpen)
                          ? "scale-x-100"
                          : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </Link>
                </div>
              );
            })}
          </nav>

          {/* Right: Crisp Chamfered Studio CTA */}
          <div className="hidden items-center gap-3 md:flex">
            <button
              type="button"
              onClick={onOpenModal}
              className="group inline-flex h-10 items-center gap-2.5 border border-ns-accent bg-ns-accent px-5 text-xs font-semibold uppercase tracking-[0.08em] text-ns-accent-ink transition hover:border-white hover:bg-white hover:text-[#090A0E] active:scale-[0.98]"
            >
              <span>{config.navigation.ctaLabel}</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="flex h-11 w-11 items-center justify-center border border-white/15 bg-white/[0.05] text-white transition hover:border-ns-accent md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Full-Width Architectural Command Mega-Menu */}
        {megaOpen && (
          <div className="mx-auto mt-3 hidden max-w-[1120px] px-4 md:block sm:px-8">
            <div className="grid grid-cols-12 overflow-hidden border border-white/15 bg-[#090A0E] text-white shadow-2xl">
              <div className="col-span-4 flex flex-col justify-between border-r border-white/10 bg-[#111318] p-6">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 bg-ns-accent" />
                    <span className="font-mono-tabular text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FF6B6B]">
                      7 Core Disciplines
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg font-semibold leading-snug text-white">
                    {megaTitle}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#A3A7AD]">
                    {megaSubtitle}
                  </p>
                  <div className="mt-6 flex flex-col divide-y divide-white/[0.08] border border-white/[0.08] bg-[#090A0E] text-xs">
                    <Link
                      href="/services"
                      onClick={() => setMegaOpen(false)}
                      className="flex items-center justify-between px-3.5 py-2.5 font-medium text-white transition hover:bg-white/[0.05]"
                    >
                      <span>Explore all services</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#FF6B6B]" />
                    </Link>
                    <Link
                      href="/pricing"
                      onClick={() => setMegaOpen(false)}
                      className="flex items-center justify-between px-3.5 py-2.5 text-[#D4D6DA] transition hover:bg-white/[0.05] hover:text-white"
                    >
                      <span>Retainer &amp; package pricing</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#9CA3AF]" />
                    </Link>
                    <Link
                      href="/work"
                      onClick={() => setMegaOpen(false)}
                      className="flex items-center justify-between px-3.5 py-2.5 text-[#D4D6DA] transition hover:bg-white/[0.05] hover:text-white"
                    >
                      <span>Case studies &amp; pipeline results</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#9CA3AF]" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setMegaOpen(false);
                        onOpenModal();
                      }}
                      className="flex items-center justify-between bg-ns-accent/15 px-3.5 py-2.5 text-left font-semibold text-[#FF6B6B] transition hover:bg-ns-accent hover:text-white"
                    >
                      <span>Request free growth audit</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
                <p className="mt-5 font-mono-tabular text-[11px] text-[#9CA3AF]">
                  {config.contact.replySlaText}
                </p>
              </div>

              <div className="col-span-8 grid grid-cols-2 divide-x divide-y divide-white/[0.08]">
                {SERVICES_DISCIPLINES.map((discipline, idx) => {
                  const IconComp = DISCIPLINE_ICON_MAP[discipline.id] || Sparkles;
                  const isSpanFull = idx === SERVICES_DISCIPLINES.length - 1;
                  return (
                    <Link
                      key={discipline.id}
                      href={`/services#${discipline.id}`}
                      onClick={() => setMegaOpen(false)}
                      className={`group relative flex flex-col justify-between gap-2 p-4 transition hover:bg-white/[0.04] ${
                        isSpanFull ? "col-span-2" : ""
                      }`}
                    >
                      <span className="absolute inset-y-0 left-0 w-[2px] scale-y-0 bg-ns-accent transition-transform duration-200 origin-top group-hover:scale-y-100" />
                      <div className="flex items-start gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center border border-white/15 bg-[#111318] text-[#FF6B6B] transition group-hover:border-ns-accent group-hover:bg-ns-accent group-hover:text-white">
                          <IconComp className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 text-xs font-semibold text-white">
                            <span className="font-mono-tabular text-[10px] text-[#FF6B6B]">
                              {discipline.number}
                            </span>
                            <span className="truncate text-[13px]">{discipline.title}</span>
                          </div>
                          <div className="mt-0.5 font-mono-tabular text-[9px] uppercase tracking-wider text-[#8C93A0]">
                            {discipline.badge}
                          </div>
                          <p className="mt-1 line-clamp-1 text-[11px] leading-relaxed text-[#A3A7AD]">
                            {discipline.hook}
                          </p>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="mx-4 mt-3 border border-white/15 bg-[#090A0E]/98 p-5 shadow-2xl backdrop-blur-xl md:hidden">
            <div className="flex flex-col divide-y divide-white/[0.08] border border-white/[0.08]">
              {config.navigation.items
                .filter((item) => item.href !== "/team")
                .map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex h-12 items-center justify-between px-3.5 text-sm font-medium text-white hover:bg-white/[0.05]"
                >
                  <span>{item.label}</span>
                  <ArrowRight className="h-4 w-4 text-[#9CA3AF]" />
                </Link>
              ))}
              {!config.navigation.items.some((i) => i.href === "/contact") && (
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex h-12 items-center justify-between px-3.5 text-sm font-medium text-[#D4D6DA] hover:bg-white/[0.05]"
                >
                  <span>Contact</span>
                  <ArrowRight className="h-4 w-4 text-[#9CA3AF]" />
                </Link>
              )}
            </div>
            <div className="mt-3 border border-white/[0.08] bg-[#111318] p-3">
              <div className="mb-2 font-mono-tabular text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FF6B6B]">
                Services · 7 Core Systems
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {SERVICES_DISCIPLINES.map((discipline) => (
                  <Link
                    key={discipline.id}
                    href={`/services#${discipline.id}`}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-1.5 border border-white/[0.08] bg-[#090A0E] px-2.5 py-2 text-[11px] font-medium text-[#E2E5EA] hover:border-ns-accent"
                  >
                    <span className="font-mono-tabular text-[10px] text-[#FF6B6B]">
                      {discipline.number}
                    </span>
                    <span className="truncate">{discipline.tabLabel}</span>
                  </Link>
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenModal();
              }}
              className="mt-4 flex h-12 w-full items-center justify-center gap-2 bg-ns-accent text-xs font-semibold uppercase tracking-[0.08em] text-ns-accent-ink hover:bg-white hover:text-[#090A0E]"
            >
              <span>{config.navigation.ctaLabel}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </header>
    </>
  );
}
