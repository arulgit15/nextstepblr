"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import Script from "next/script";
import Lenis from "lenis";
import type {
  IndustryItem,
  LocationItem,
  ServiceCategory,
  ServiceItem,
  SiteConfigData,
} from "@/types/cms";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { LeadModal } from "@/components/layout/LeadModal";
import { hexToRgbTuple, normalizeHex } from "@/lib/color-utils";

interface ModalCtx {
  openLeadModal: (source?: string) => void;
}

const LeadModalContext = createContext<ModalCtx>({
  openLeadModal: () => {},
});

export function useLeadModal() {
  return useContext(LeadModalContext);
}

export function PublicShell({
  config,
  categories,
  services,
  industries,
  locations,
  structuredData = "",
  isPreview = false,
  children,
}: {
  config: SiteConfigData;
  categories: ServiceCategory[];
  services: ServiceItem[];
  industries: IndustryItem[];
  locations: LocationItem[];
  structuredData?: string;
  isPreview?: boolean;
  children: React.ReactNode;
}) {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalSource, setModalSource] = useState("modal");

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
    });
    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    if (!config.leadModal.enabled) return;
    const seenKey = "nextstep_modal_seen";
    if (sessionStorage.getItem(seenKey)) return;

    const delay = Math.max(1500, config.leadModal.autoOpenDelayMs || 6500);
    const timer = window.setTimeout(() => {
      setModalSource("auto_popup");
      setModalOpen(true);
      sessionStorage.setItem(seenKey, "1");
    }, delay);

    return () => window.clearTimeout(timer);
  }, [config.leadModal.enabled, config.leadModal.autoOpenDelayMs]);

  const accent = normalizeHex(config.brand.accentColor, "#2EE59D");
  const accentRgb = hexToRgbTuple(accent);
  const bg = normalizeHex(config.brand.backgroundColor, "#000000");

  if (config.maintenanceMode.enabled && !isPreview) {
    return (
      <div
        style={
          {
            "--ns-accent": accent,
            "--ns-accent-rgb": accentRgb,
            "--ns-bg": bg,
          } as React.CSSProperties
        }
        className="flex min-h-[100dvh] flex-col items-center justify-center bg-[var(--ns-bg)] px-6 text-center"
      >
        <span className="rounded-full border border-ns-accent/40 bg-ns-accent/10 px-4 py-1 text-xs font-semibold text-ns-accent">
          {config.brand.agencyName}
        </span>
        <h1 className="mt-5 text-3xl font-semibold text-white sm:text-5xl">
          {config.maintenanceMode.title}
        </h1>
        <p className="mt-4 max-w-md text-sm text-[#A3A7AD]">
          {config.maintenanceMode.message}
        </p>
      </div>
    );
  }

  const gaId = /^G-[A-Z0-9]+$/i.test(config.seoDefaults.googleAnalyticsId || "")
    ? config.seoDefaults.googleAnalyticsId.trim()
    : "";
  const pixelId = /^[0-9]{6,24}$/.test(config.seoDefaults.metaPixelId || "")
    ? config.seoDefaults.metaPixelId.trim()
    : "";

  let validJsonLd = "";
  if (structuredData && structuredData.trim()) {
    try {
      validJsonLd = JSON.stringify(JSON.parse(structuredData));
    } catch {
      validJsonLd = "";
    }
  }

  return (
    <div
      style={
        {
          "--ns-accent": accent,
          "--ns-accent-rgb": accentRgb,
          "--ns-bg": bg,
        } as React.CSSProperties
      }
      className="min-h-screen bg-[var(--ns-bg)]"
    >
      {validJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: validJsonLd }}
        />
      )}
      {gaId && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            strategy="afterInteractive"
          />
          <Script id="ns-ga4" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`}
          </Script>
        </>
      )}
      {pixelId && (
        <Script id="ns-meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${pixelId}');fbq('track','PageView');`}
        </Script>
      )}
    <LeadModalContext.Provider
      value={{
        openLeadModal: (src = "cta") => {
          setModalSource(src);
          setModalOpen(true);
        },
      }}
    >
      {isPreview && (
        <div className="sticky top-0 z-50 bg-ns-accent px-4 py-1.5 text-center text-xs font-semibold text-black">
          CMS Draft Preview Mode — Viewing unpublished edits before publishing live.
        </div>
      )}
      <Navbar
        config={config}
        categories={categories}
        onOpenModal={() => {
          setModalSource("navbar_lets_talk");
          setModalOpen(true);
        }}
      />
      <main className="min-h-screen">{children}</main>
      <Footer
        config={config}
        services={services}
        industries={industries}
        locations={locations}
      />
      <LeadModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        config={config}
        source={modalSource}
      />
    </LeadModalContext.Provider>
    </div>
  );
}
