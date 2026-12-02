"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import {
  ArrowRight,
  Code2,
  LayoutDashboard,
  Menu,
  PenTool,
  Search,
  Share2,
  Sparkles,
  Video,
  X,
} from "lucide-react";
import type { ServiceCategory, SiteConfigData } from "@/types/cms";
import { MagneticButton, NS_EASE } from "@/components/motion/MotionPrimitives";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Search,
  Share2,
  Sparkles,
  PenTool,
  Code2,
  Video,
  LayoutDashboard,
};

export function Navbar({
  config,
  categories,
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
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 40);
  });

  return (
    <>
      {config.announcementBar.enabled && (
        <div className="relative z-40 border-b border-white/10 bg-[#0A0E0A] px-4 py-2 text-center text-xs text-[#D4D6DA]">
          <span>{config.announcementBar.text}</span>
          {config.announcementBar.ctaLabel && (
            <Link
              href={config.announcementBar.ctaHref || "/contact"}
              className="ml-2 font-semibold text-ns-accent underline underline-offset-2"
            >
              {config.announcementBar.ctaLabel}
            </Link>
          )}
        </div>
      )}

      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-black/75 py-2.5 backdrop-blur-xl border-b border-white/[0.06]"
            : "bg-transparent pt-4 pb-2"
        }`}
        onMouseLeave={() => setMegaOpen(false)}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-4 sm:px-8">
          {/* Logo & Wordmark (syncs with Brand Settings logoUrl & agencyName) */}
          <Link
            href="/"
            className="group flex h-11 items-center gap-2.5 rounded-full px-2 transition"
            aria-label={`${config.brand.agencyName} Home`}
          >
            {config.brand.logoUrl &&
            config.brand.logoUrl !== "/images/nextstep-mark.svg" ? (
              <img
                src={config.brand.logoUrl}
                alt={config.brand.agencyName}
                className="h-8 w-auto max-w-[140px] object-contain sm:h-9"
              />
            ) : (
              <>
                <span className="flex h-8 w-8 items-center justify-center rounded-[10px] border border-ns-accent/45 bg-[#0B0F0A] text-sm font-bold text-ns-accent transition group-hover:border-ns-accent">
                  {config.brand.agencyName.slice(0, 1).toUpperCase()}
                </span>
                <div className="flex flex-col leading-none">
                  <span className="text-sm font-bold tracking-tight text-white">
                    {config.brand.agencyName}
                  </span>
                  <span className="text-[9px] font-medium uppercase tracking-[0.22em] text-[#8B919A]">
                    Digital Agency
                  </span>
                </div>
              </>
            )}
          </Link>

          {/* Center Floating Pill Nav (Desktop) */}
          <nav
            aria-label="Primary navigation"
            className="ns-glass relative hidden items-center gap-1 rounded-full px-2 py-1.5 md:flex"
          >
            {config.navigation.items.map((item) => {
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
                    className={`inline-flex h-8 items-center rounded-full px-4 text-xs font-medium transition ${
                      isActive || (isServices && megaOpen)
                        ? "bg-white/10 text-white"
                        : "text-[#B5BAC2] hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                </div>
              );
            })}
          </nav>

          {/* Right Action Controls */}
          <div className="hidden items-center gap-3 md:flex">
            <MagneticButton
              onClick={onOpenModal}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-white/15 bg-white px-5 text-xs font-semibold text-black transition hover:border-ns-accent hover:bg-ns-accent hover:text-ns-accent-ink"
            >
              <span>{config.navigation.ctaLabel}</span>
            </MagneticButton>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="ns-glass flex h-11 w-11 items-center justify-center rounded-full text-white md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Interactive Glassmorphism Mega Menu */}
        <AnimatePresence>
          {megaOpen && (
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.99 }}
              transition={{ duration: 0.28, ease: NS_EASE }}
              className="ns-glass mx-auto mt-3 hidden max-w-[920px] rounded-[28px] p-6 md:grid md:grid-cols-12 md:gap-6"
            >
              <div className="col-span-4 flex flex-col justify-between border-r border-white/10 pr-5">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ns-accent">
                    SERVICES
                  </span>
                  <h3 className="mt-2 text-lg font-semibold leading-snug text-white">
                    {config.navigation.megaMenuTitle}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#A3A7AD]">
                    {config.navigation.megaMenuSubtitle}
                  </p>
                  <div className="mt-5 flex flex-col gap-2 text-xs">
                    <Link
                      href="/services"
                      onClick={() => setMegaOpen(false)}
                      className="flex items-center justify-between rounded-lg px-2.5 py-2 text-white transition hover:bg-white/5"
                    >
                      <span>All services</span>
                      <ArrowRight className="h-3.5 w-3.5 text-ns-accent" />
                    </Link>
                    <Link
                      href="/work"
                      onClick={() => setMegaOpen(false)}
                      className="flex items-center justify-between rounded-lg px-2.5 py-2 text-[#D4D6DA] transition hover:bg-white/5 hover:text-white"
                    >
                      <span>Case studies & results</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#8B919A]" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setMegaOpen(false);
                        onOpenModal();
                      }}
                      className="flex items-center justify-between rounded-lg px-2.5 py-2 text-left text-ns-accent transition hover:bg-ns-accent/10"
                    >
                      <span>Book a free growth audit</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
                <p className="mt-4 text-[11px] text-[#8B919A]">
                  {config.contact.replySlaText}
                </p>
              </div>

              <div className="col-span-8 grid grid-cols-2 gap-3">
                {categories.slice(0, 6).map((cat) => {
                  const IconComp = ICON_MAP[cat.icon] || Sparkles;
                  return (
                    <Link
                      key={cat.id}
                      href={`/services#${cat.slug}`}
                      onClick={() => setMegaOpen(false)}
                      className="group rounded-[16px] border border-white/8 bg-white/[0.02] p-3.5 transition hover:border-ns-accent/40 hover:bg-ns-accent/[0.06]"
                    >
                      <div className="flex items-start gap-3">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[var(--ns-bg)] text-ns-accent transition group-hover:border-ns-accent/50">
                          <IconComp className="h-4 w-4" />
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5 text-xs font-semibold text-white">
                            <span>{cat.name}</span>
                            <ArrowRight className="h-3 w-3 opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100 text-ns-accent" />
                          </div>
                          <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-[#A3A7AD]">
                            {cat.shortDescription}
                          </p>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: NS_EASE }}
              className="ns-glass mt-3 rounded-[24px] p-5 md:hidden"
            >
              <div className="flex flex-col gap-1.5">
                {config.navigation.items.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex h-11 items-center justify-between rounded-xl px-3 text-sm font-medium text-white hover:bg-white/5"
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="h-4 w-4 text-[#8B919A]" />
                  </Link>
                ))}
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex h-11 items-center justify-between rounded-xl px-3 text-sm font-medium text-[#D4D6DA] hover:bg-white/5"
                >
                  <span>Contact</span>
                  <ArrowRight className="h-4 w-4 text-[#8B919A]" />
                </Link>
              </div>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenModal();
                }}
                className="mt-4 flex h-12 w-full items-center justify-center rounded-full bg-ns-accent text-sm font-semibold text-ns-accent-ink"
              >
                {config.navigation.ctaLabel}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
