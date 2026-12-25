"use client";

import React, { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ExternalLink,
  Layers,
  Play,
  X,
} from "lucide-react";
import type { PortfolioCategory, PortfolioProject } from "@/types/cms";
import { SignalGridBackdrop } from "@/components/cosmic/SignalGridBackdrop";
import { SectionAtmosphere } from "@/components/cosmic/SectionAtmosphere";
import { CornerDiagonalHatch } from "@/components/cosmic/CatalogueDecorators";
import { NS_EASE, Reveal } from "@/components/motion/MotionPrimitives";
import { CosmicCtaSection } from "@/components/home/CosmicCtaSection";

type WorkTabId =
  | "websites"
  | "reels"
  | "posters"
  | "packaging"
  | "ads";

interface DeckSlide {
  image: string;
  label: string;
  caption?: string;
  labelImage?: string;
}

interface AccordionProject {
  id: string;
  num: string;
  spineLabel: string;
  title: string;
  client: string;
  quoteOrSummary: string;
  authorInitial: string;
  authorName: string;
  authorRole: string;
  whatWeDid: string[];
  liveUrl?: string;
  spineGradient: string;
  kind: "website" | "reel" | "gallery" | "packaging";
  videoUrl?: string;
  posterUrl?: string;
  slides: DeckSlide[];
}

const WORK_TABS: { id: WorkTabId; label: string }[] = [
  { id: "websites", label: "Websites" },
  { id: "reels", label: "Reels & Video" },
  { id: "posters", label: "Posters & Creatives" },
  { id: "packaging", label: "Packaging" },
  { id: "ads", label: "Paid Ads Proof" },
];

const FALLBACK_WEBSITES: AccordionProject[] = [
  {
    id: "web-7miles",
    num: "01",
    spineLabel: "Project 7MILES",
    title: "D2C Skincare Storefront",
    client: "7MILES",
    quoteOrSummary:
      "Full D2C e-commerce experience for 7MILES Namakkal — pairing clean botanical storytelling with fast mobile product discovery and direct checkout.",
    authorInitial: "7",
    authorName: "7MILES Team",
    authorRole: "Skincare & Cosmetics · Namakkal",
    whatWeDid: ["D2C E-Commerce", "Product Visuals", "Conversion UX"],
    liveUrl: "https://www.7miles.co.in/",
    spineGradient: "from-[#17060A] via-[#0B0709] to-[#060608]",
    kind: "website",
    slides: [
      { image: "/images/client-7miles-web.webp", label: "7miles.co.in Storefront" },
    ],
  },
  {
    id: "web-velaash",
    num: "02",
    spineLabel: "Project Velaash",
    title: "Apparel & Pooja E-Commerce",
    client: "Velaash",
    quoteOrSummary:
      "Mobile-first shopping storefront uniting contemporary men's & women's clothing alongside traditional pooja and brass essentials in one clear catalog.",
    authorInitial: "V",
    authorName: "Velaash",
    authorRole: "D2C E-Commerce · velaash.in",
    whatWeDid: ["Website Design", "Storefront UI", "SEO Structure"],
    liveUrl: "https://velaash.in/",
    spineGradient: "from-[#1C070B] via-[#0D0709] to-[#060608]",
    kind: "website",
    slides: [
      { image: "/images/client-velaash.webp", label: "velaash.in Storefront" },
    ],
  },
  {
    id: "web-yourchoice",
    num: "03",
    spineLabel: "Project Your Choice",
    title: "Real Estate & Plot Portal",
    client: "Your Choice Properties",
    quoteOrSummary:
      "Structured property portal showcasing DTCP-approved residential plots, gated layouts, and custom villas across Namakkal with direct buyer enquiry flows.",
    authorInitial: "Y",
    authorName: "Your Choice Properties",
    authorRole: "Real Estate · Namakkal",
    whatWeDid: ["Property Portal", "Local SEO", "Lead Capture"],
    liveUrl: "https://yourchoiceproperties.in/",
    spineGradient: "from-[#140609] via-[#0A0709] to-[#060608]",
    kind: "website",
    slides: [
      { image: "/images/client-yourchoice.webp", label: "yourchoiceproperties.in" },
    ],
  },
];

const REELS_PROJECTS: AccordionProject[] = [
  {
    id: "reel-krishna-vilas",
    num: "01",
    spineLabel: "Hotel Sri Krishna Vilas",
    title: "People & Brand Culture Reel",
    client: "Hotel Sri Krishna Vilas",
    quoteOrSummary:
      "Celebrating the hospitality team behind every plate — filmed, paced, and edited for Instagram Reels to build human trust.",
    authorInitial: "K",
    authorName: "Hotel Sri Krishna Vilas",
    authorRole: "Hospitality · Veg Restaurant",
    whatWeDid: ["Reel Direction", "Cinematography", "Sound & Edit"],
    spineGradient: "from-[#160609] via-[#0B0709] to-[#060608]",
    kind: "reel",
    videoUrl: "/videos/work/krishna-vilas-reel.mp4",
    posterUrl: "/videos/work/krishna-vilas-poster.webp",
    slides: [
      { image: "/videos/work/krishna-vilas-poster.webp", label: "Krishna Vilas Reel" },
    ],
  },
  {
    id: "reel-culinary-spices",
    num: "02",
    spineLabel: "Culinary Spice Craft",
    title: "Sensory Kitchen Storytelling",
    client: "Hospitality Production",
    quoteOrSummary:
      "Close-up macro pacing capturing the crackle of fresh spices and rich culinary aroma in every frame.",
    authorInitial: "C",
    authorName: "F&B Production",
    authorRole: "Sensory Food Reel · 9:16",
    whatWeDid: ["Food Videography", "Macro Pacing", "Color Grade"],
    spineGradient: "from-[#1C070B] via-[#0D0709] to-[#060608]",
    kind: "reel",
    videoUrl: "/videos/work/culinary-spices-reel.mp4",
    posterUrl: "/videos/work/culinary-spices-poster.webp",
    slides: [
      { image: "/videos/work/culinary-spices-poster.webp", label: "Spice Craft Reel" },
    ],
  },
  {
    id: "reel-saffron-cj",
    num: "03",
    spineLabel: "Saffron · CJ Pallazzio",
    title: "Kitchen Craft & Quality Reel",
    client: "Saffron Restaurant · CJ Pallazzio",
    quoteOrSummary:
      "Highlighting fresh ingredient selection, prep discipline, and kitchen hygiene standards in crisp vertical 9:16 storytelling.",
    authorInitial: "S",
    authorName: "Saffron · CJ Pallazzio",
    authorRole: "Fine Dining · Hospitality",
    whatWeDid: ["Brand Storytelling", "Kitchen Shoot", "Vertical Edit"],
    spineGradient: "from-[#140609] via-[#0A0709] to-[#060608]",
    kind: "reel",
    videoUrl: "/videos/work/saffron-cj-reel.mp4",
    posterUrl: "/videos/work/saffron-cj-poster.webp",
    slides: [
      { image: "/videos/work/saffron-cj-poster.webp", label: "Saffron CJ Reel" },
    ],
  },
];

const POSTER_PROJECTS: AccordionProject[] = [
  {
    id: "posters-7miles",
    num: "01",
    spineLabel: "7MILES Campaigns",
    title: "D2C Skincare Poster Series",
    client: "7MILES",
    quoteOrSummary:
      "High-impact social & launch creatives spanning Protein Shampoo spotlight concepts, Amla Powder storytelling, and festive Janmashtami visuals.",
    authorInitial: "7",
    authorName: "7MILES",
    authorRole: "5 Campaign Posters · Social & Ads",
    whatWeDid: ["Concept Art", "Ad Creatives", "Festive Campaigns"],
    liveUrl: "https://www.7miles.co.in/",
    spineGradient: "from-[#1A070B] via-[#0C0709] to-[#060608]",
    kind: "gallery",
    slides: [
      { image: "/images/work/posters/7miles-wanted.webp", label: "Most Wanted Shampoo" },
      { image: "/images/work/posters/7miles-parachute.webp", label: "Time to Lift It Up" },
      { image: "/images/work/posters/7miles-dandruff.webp", label: "Anti-Dandruff Teaser" },
      { image: "/images/work/posters/7miles-amla.webp", label: "Green Goodness Amla" },
      { image: "/images/work/posters/7miles-janmashtami.webp", label: "Janmashtami Festive" },
    ],
  },
  {
    id: "posters-agniva",
    num: "02",
    spineLabel: "Agniva Kitchen",
    title: "Regional & Trend Food Posters",
    client: "Agniva",
    quoteOrSummary:
      "From authentic banana-leaf storytelling and regional Kannada copywriting to pop-culture GTA trendjacking creatives built to drive direct WhatsApp orders.",
    authorInitial: "A",
    authorName: "Agniva",
    authorRole: "3 Brand Posters · Bengaluru",
    whatWeDid: ["Food Art Direction", "Kannada Copy", "Trend Creatives"],
    spineGradient: "from-[#140609] via-[#0A0709] to-[#060608]",
    kind: "gallery",
    slides: [
      { image: "/images/work/posters/agniva-flavours.webp", label: "Authentic Flavours" },
      { image: "/images/work/posters/agniva-biryani.webp", label: "Kannada Biryani Tiffin" },
      { image: "/images/work/posters/agniva-gta.webp", label: "GTA Tasted Agnivaa" },
    ],
  },
  {
    id: "posters-cibo",
    num: "03",
    spineLabel: "Cibo Fine Dining",
    title: "Fine Dining Menu Creatives",
    client: "Cibo",
    quoteOrSummary:
      "Moody emerald-and-gold culinary posters crafted for Cibo's signature tacos and kebabs to elevate dining perception on Instagram.",
    authorInitial: "C",
    authorName: "Cibo",
    authorRole: "2 Menu Posters · Fine Dining",
    whatWeDid: ["Menu Spotlight", "Visual Direction", "Social Design"],
    spineGradient: "from-[#1E080C] via-[#0D0709] to-[#060608]",
    kind: "gallery",
    slides: [
      { image: "/images/work/posters/cibo-tacos.webp", label: "Every Bite Tacos" },
      { image: "/images/work/posters/cibo-kebab.webp", label: "Cheesy Chicken Kebab" },
    ],
  },
  {
    id: "posters-stryk",
    num: "04",
    spineLabel: "STRYK Apparel",
    title: "Streetwear Editorial Posters",
    client: "STRYK",
    quoteOrSummary:
      "Bold surrealist apparel key visuals — turning oversized tees into thumb-stopping lifestyle narratives for Gen-Z streetwear drops.",
    authorInitial: "S",
    authorName: "STRYK",
    authorRole: "2 Apparel Posters · Streetwear",
    whatWeDid: ["Apparel Key Visuals", "Photo Manipulation", "Drop Creatives"],
    spineGradient: "from-[#120608] via-[#090708] to-[#060608]",
    kind: "gallery",
    slides: [
      { image: "/images/work/posters/stryk-iconic.webp", label: "Iconic Mode" },
      { image: "/images/work/posters/stryk-beyond.webp", label: "Beyond Limits" },
    ],
  },
];

const PACKAGING_PROJECTS: AccordionProject[] = [
  {
    id: "pack-7miles-skincare",
    num: "01",
    spineLabel: "7MILES Skincare Jars",
    title: "Skincare & Serum Packaging",
    client: "7MILES™",
    quoteOrSummary:
      "Unified jar, dropper, and pouch architecture across Red Sandal Clay, Kojic Acid Serum, Nila Powder, and Coffee Lip Scrub — balancing ingredient clarity with shelf appeal.",
    authorInitial: "7",
    authorName: "7MILES™",
    authorRole: "D2C Packaging System · 7 SKUs",
    whatWeDid: ["Label Architecture", "Print Dielines", "3D Product Visuals"],
    liveUrl: "https://www.7miles.co.in/",
    spineGradient: "from-[#1B070B] via-[#0C0709] to-[#060608]",
    kind: "packaging",
    slides: [
      {
        image: "/images/work/7miles/red-sandal-clay.webp",
        label: "01 · Red Sandal Clay",
        labelImage: "/images/work/7miles/labels/red-sandal-clay-label.jpg",
      },
      {
        image: "/images/work/7miles/kojic-serum.webp",
        label: "02 · Kojic Acid Serum",
        labelImage: "/images/work/7miles/labels/kojic-serum-label.jpg",
      },
      {
        image: "/images/work/7miles/nila-powder.webp",
        label: "03 · Nila Powder",
        labelImage: "/images/work/7miles/labels/nila-powder-label.jpg",
      },
      {
        image: "/images/work/7miles/coffee-scrub.webp",
        label: "04 · Coffee Lip Scrub",
      },
    ],
  },
  {
    id: "pack-7miles-haircare",
    num: "02",
    spineLabel: "7MILES Haircare",
    title: "Haircare Bottles & Kraft Pouch",
    client: "7MILES™",
    quoteOrSummary:
      "Print-ready cylindrical bottle & kraft pouch labels for Herbal Hair Dye, Anti-Dandruff Shampoo, and Shikakai Arapu Cleanser — flip any SKU to inspect its flat wrap label.",
    authorInitial: "H",
    authorName: "7MILES™ Haircare",
    authorRole: "Bottles, Pouches & Wrap Labels",
    whatWeDid: ["Kraft Pouch Design", "Bottle Labels", "Ingredient Hierarchy"],
    liveUrl: "https://www.7miles.co.in/",
    spineGradient: "from-[#140609] via-[#0A0709] to-[#060608]",
    kind: "packaging",
    slides: [
      {
        image: "/images/work/7miles/herbal-hair-dye.webp",
        label: "Herbal Hair Dye",
        labelImage: "/images/work/7miles/labels/hair-dye-label.jpg",
      },
      {
        image: "/images/work/7miles/anti-dandruff-shampoo.webp",
        label: "Anti-Dandruff Shampoo",
      },
      {
        image: "/images/work/7miles/shikakai-cleanser.webp",
        label: "Shikakai Arapu",
        labelImage: "/images/work/7miles/labels/shikakai-cleanser-label.jpg",
      },
    ],
  },
];

const ADS_PROJECTS: AccordionProject[] = [
  {
    id: "ads-re-rev",
    num: "01",
    spineLabel: "Real Estate ₹6L Rev",
    title: "₹12k Ad Spend → ₹6,00,000 Revenue",
    client: "Namakkal Real Estate",
    quoteOrSummary:
      "Spent ₹12,000 (incl. GST) on Meta Ads and generated ~150 qualified property leads at ₹15–₹53 CPL, driving ₹6,00,000 in revenue.",
    authorInitial: "R",
    authorName: "Real Estate · Namakkal",
    authorRole: "50x Ad-Spend Return",
    whatWeDid: ["Meta Lead Ads", "Geo-Targeting", "Creative Testing"],
    spineGradient: "from-[#1C070B] via-[#0C0709] to-[#060608]",
    kind: "gallery",
    slides: [
      { image: "/images/work/ads-real-estate-revenue.jpg", label: "Ads Manager Proof" },
    ],
  },
  {
    id: "ads-re-cpl",
    num: "02",
    spineLabel: "Real Estate < ₹10 CPL",
    title: "300+ Leads Under ₹10 CPL in 20 Days",
    client: "Namakkal Real Estate",
    quoteOrSummary:
      "Cut Cost Per Lead from ₹35–₹45 down below ₹10, generating 300+ quality leads in 20 days and helping secure 4 bookings valued at ₹40L each.",
    authorInitial: "4",
    authorName: "4 × ₹40L Bookings",
    authorRole: "Sub-₹10 CPL Optimization",
    whatWeDid: ["Funnel Restructuring", "Hook Optimization", "Lead Qualification"],
    spineGradient: "from-[#150609] via-[#0A0709] to-[#060608]",
    kind: "gallery",
    slides: [
      { image: "/images/work/ads-real-estate-cpl.jpg", label: "CPL Reduction Proof" },
    ],
  },
  {
    id: "ads-drone",
    num: "03",
    spineLabel: "Drone Licensing 1,400 Leads",
    title: "1,400 Leads & ₹4.4L Revenue",
    client: "Drone Licensing · Namakkal",
    quoteOrSummary:
      "Scaled high-intent enquiries from ₹5 minimum CPL across ₹63,000 ad spend, delivering ~1,400 leads and ₹4,40,000 in revenue.",
    authorInitial: "D",
    authorName: "Drone Licensing",
    authorRole: "1,400 Leads Generated",
    whatWeDid: ["Lead Gen Scaling", "Audience Segmentation", "Ad Copy"],
    spineGradient: "from-[#1E080C] via-[#0D0709] to-[#060608]",
    kind: "gallery",
    slides: [
      { image: "/images/work/ads-drone-namakkal.jpg", label: "Drone Campaign Proof" },
    ],
  },
  {
    id: "ads-store",
    num: "04",
    spineLabel: "Store Promo 343 Chats",
    title: "343 Conversations at ₹20.34 Avg Cost",
    client: "Retail Store Promotion",
    quoteOrSummary:
      "49,575 reach and 343 direct messaging conversations from just ₹6,976.55 ad spend — lowest cost ₹13.57 per conversation.",
    authorInitial: "S",
    authorName: "Store Promotion",
    authorRole: "₹13.57 Lowest Cost/Chat",
    whatWeDid: ["WhatsApp/IG Ads", "Store Footfall", "Message Funnels"],
    spineGradient: "from-[#120608] via-[#090708] to-[#060608]",
    kind: "gallery",
    slides: [
      { image: "/images/work/ads-store-promo.jpg", label: "Messaging Ad Proof" },
    ],
  },
];

const DELIVERY_STEPS = [
  {
    step: "01",
    title: "Audit & Positioning",
    desc: "We inspect your current conversion flow, competitors, and buyer triggers before designing a single pixel.",
  },
  {
    step: "02",
    title: "Build & Ship Fast",
    desc: "Websites, reels, posters, and packaging built together by one integrated team — zero agency handoff lag.",
  },
  {
    step: "03",
    title: "Measure & Scale",
    desc: "Every launch is wired to real enquiries, CPL tracking, and conversion analytics so winners scale immediately.",
  },
];

export function WorkShowcase({
  projects,
}: {
  categories: PortfolioCategory[];
  projects: PortfolioProject[];
}) {
  const [activeTab, setActiveTab] = useState<WorkTabId>("websites");
  const [activeSpineIdx, setActiveSpineIdx] = useState(0);
  const [slideIdx, setSlideIdx] = useState(0);
  const [packagingView, setPackagingView] = useState<"product" | "label">("product");
  const [modalProject, setModalProject] = useState<AccordionProject | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!modalProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalProject(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [modalProject]);

  // Merge CMS websites with 7MILES website so 7miles.co.in is always featured
  const websiteProjects: AccordionProject[] = useMemo(() => {
    const has7Miles = projects.some((p) =>
      (p.liveUrl || "").includes("7miles.co.in") || p.slug.includes("7miles")
    );
    const mapped: AccordionProject[] = projects.map((p, idx) => ({
      id: p.id,
      num: `0${idx + 1}`,
      spineLabel: `Project ${p.clientName || p.title}`,
      title: p.title,
      client: p.clientName || p.title,
      quoteOrSummary: p.summary || p.metricsHighlight || "",
      authorInitial: (p.clientName || p.title || "N").slice(0, 1).toUpperCase(),
      authorName: p.clientName || p.title,
      authorRole: p.metricsHighlight || "Live Website Build",
      whatWeDid: p.deliverables.slice(0, 3),
      liveUrl: p.liveUrl || undefined,
      spineGradient:
        idx % 3 === 0
          ? "from-[#1A070B] via-[#0C0709] to-[#060608]"
          : idx % 3 === 1
            ? "from-[#140609] via-[#0A0709] to-[#060608]"
            : "from-[#1F080C] via-[#0D0709] to-[#060608]",
      kind: "website",
      slides: (p.images.length > 0 ? p.images : ["/images/client-velaash.webp"]).map(
        (img, i) => ({
          image: img,
          label: `${p.title} Screen ${i + 1}`,
        })
      ),
    }));

    if (!has7Miles) {
      const sevenMiles = FALLBACK_WEBSITES[0];
      return [
        sevenMiles,
        ...mapped.map((m, i) => ({ ...m, num: `0${i + 2}` })),
      ];
    }
    return mapped.length > 0 ? mapped : FALLBACK_WEBSITES;
  }, [projects]);

  const deckItems: AccordionProject[] = useMemo(() => {
    switch (activeTab) {
      case "websites":
        return websiteProjects;
      case "reels":
        return REELS_PROJECTS;
      case "posters":
        return POSTER_PROJECTS;
      case "packaging":
        return PACKAGING_PROJECTS;
      case "ads":
        return ADS_PROJECTS;
    }
  }, [activeTab, websiteProjects]);

  const safeSpineIdx = activeSpineIdx >= deckItems.length ? 0 : activeSpineIdx;
  const activeItem = deckItems[safeSpineIdx] || deckItems[0];
  const safeSlideIdx =
    activeItem && slideIdx >= activeItem.slides.length ? 0 : slideIdx;
  const currentSlide = activeItem?.slides[safeSlideIdx];
  const hasLabel = Boolean(currentSlide?.labelImage);
  const effectiveView = hasLabel ? packagingView : "product";
  const displayedSlideImage =
    effectiveView === "label" && currentSlide?.labelImage
      ? currentSlide.labelImage
      : currentSlide?.image;

  function handleTabChange(tab: WorkTabId) {
    setActiveTab(tab);
    setActiveSpineIdx(0);
    setSlideIdx(0);
    setPackagingView("product");
  }

  function handleSelectSpine(idx: number) {
    setActiveSpineIdx(idx);
    setSlideIdx(0);
    setPackagingView("product");
  }

  function handleSelectSlide(idx: number) {
    setSlideIdx(idx);
    if (!activeItem?.slides[idx]?.labelImage) {
      setPackagingView("product");
    }
  }

  return (
    <div className="bg-[var(--ns-bg)]">
      {/* Compact Editorial Hero */}
      <section className="relative overflow-hidden border-b border-[var(--ns-border)] bg-[var(--ns-bg)] px-4 pt-24 pb-10 sm:px-8 lg:pt-28 lg:pb-12">
        <SignalGridBackdrop variant="grid" perspectiveFloor cornerHatch />
        <CornerDiagonalHatch position="bottom-left" className="opacity-55" />

        <div className="relative z-10 mx-auto max-w-[1360px]">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 border border-ns-accent/45 bg-[#090A0E] px-3.5 py-1 font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.24em] text-[#FF858D]">
                <span className="h-2 w-2 bg-ns-accent" />
                <span>Our Portfolio · Selected Brand Work</span>
              </span>
              <h1 className="mt-4 text-4xl font-semibold leading-[1.03] tracking-[-0.035em] text-[var(--ns-text-primary)] sm:text-6xl lg:text-[4.15rem]">
                See the work.{" "}
                <span className="font-editorial font-normal italic text-ns-accent-soft">
                  Built to get brands chosen.
                </span>
              </h1>
              <p className="mt-5 max-w-[58ch] text-sm leading-relaxed text-[var(--ns-text-secondary)] sm:text-base">
                Explore live D2C websites, brand reels, campaign posters, 7-SKU packaging systems, and verified Meta Ads results engineered by NextStep.
              </p>
              <a
                href="#work-deck"
                className="mt-7 inline-flex h-11 items-center gap-2 rounded-lg border border-ns-accent bg-ns-accent px-6 text-xs font-semibold uppercase tracking-[0.08em] text-ns-accent-ink transition hover:border-white hover:bg-white hover:text-[#090A0E]"
              >
                <span>Explore the work deck</span>
                <ArrowDown className="h-3.5 w-3.5" />
              </a>
            </div>
            <div className="relative lg:col-span-5">
              <div className="relative mx-auto flex max-w-[420px] flex-col items-center justify-end">
                <div
                  aria-hidden="true"
                  className="font-display-pdf pointer-events-none select-none text-center text-[4.5rem] leading-none tracking-[0.16em] text-[var(--ns-text-primary)]/16 sm:text-[6rem]"
                >
                  PORTFOLIO
                </div>
                <img
                  src="/images/catalogue/mascots-device-heads.webp"
                  alt="NextStep four-discipline creative, engineering, cinema camera, and analytics squad"
                  width={934}
                  height={1078}
                  decoding="async"
                  fetchPriority="high"
                  className="relative z-10 -mt-10 h-auto w-[76%] max-w-[320px] object-contain drop-shadow-[0_24px_40px_rgba(189,22,34,0.34)] sm:-mt-14"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Signature Interactive Horizontal Expanding Accordion Deck (Single-Screen Fitted) */}
      <section
        id="work-deck"
        className="relative scroll-mt-16 overflow-hidden border-b border-[var(--ns-border)] bg-[var(--ns-bg-alt)] px-4 py-8 sm:px-8 lg:flex lg:min-h-[calc(100svh-64px)] lg:flex-col lg:justify-center lg:py-9"
      >
        <SectionAtmosphere texture="carbon" glow="top-right" horizonTop intensity="medium" />

        <div className="relative z-10 mx-auto w-full max-w-[1360px]">
          <Reveal className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-[var(--ns-text-primary)] sm:text-4xl">
                See the work. Hear it from the client.
              </h2>
            </div>

            {/* Category Filter Pills (NextStep Obsidian + Crimson active ring) */}
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              {WORK_TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleTabChange(tab.id)}
                    className={`relative rounded-full px-4 py-1.5 text-xs font-semibold transition sm:px-4.5 sm:text-[13px] ${
                      isActive
                        ? "text-white"
                        : "border border-white/10 bg-[#09090C]/70 text-[var(--ns-text-secondary)] hover:border-ns-accent/45 hover:text-white"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="work-tab-ring"
                        transition={{ duration: 0.25, ease: NS_EASE }}
                        className="absolute inset-0 rounded-full border border-ns-accent bg-ns-accent/18 shadow-[0_0_20px_-4px_rgba(var(--ns-accent-rgb),0.6)]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* Desktop Horizontal Expanding Accordion Deck (lg+) — Fits One Laptop Screen */}
          <div className="hidden gap-3 lg:flex lg:h-[500px] xl:h-[540px]">
            {deckItems.map((item, idx) => {
              const isExpanded = idx === safeSpineIdx;

              if (!isExpanded) {
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectSpine(idx)}
                    className="group relative flex w-14 shrink-0 flex-col items-center justify-between overflow-hidden rounded-[20px] border border-white/12 bg-gradient-to-b from-[#14070A] via-[#0B090B] to-[#060608] py-5 transition-all duration-300 hover:w-[72px] hover:border-ns-accent/70 hover:from-[#2A080E] xl:w-16"
                  >
                    <span className="font-mono-tabular text-xs font-semibold text-[#FF858D]/85 group-hover:text-[#FF858D]">
                      {item.num}
                    </span>
                    <span className="whitespace-nowrap text-[13px] font-medium tracking-wide text-white/80 [writing-mode:vertical-rl] rotate-180 group-hover:text-white">
                      {item.spineLabel}
                    </span>
                  </button>
                );
              }

              return (
                <motion.div
                  key={item.id}
                  layout
                  transition={{ duration: 0.36, ease: NS_EASE }}
                  className="relative flex flex-1 flex-col justify-between overflow-hidden rounded-[24px] border border-ns-accent/35 bg-gradient-to-br from-[#1C060A] via-[#0B0709] to-[#050507] p-5 shadow-[0_28px_70px_-28px_rgba(0,0,0,0.9)] xl:p-6"
                >
                  {/* Subtle Crimson Ambient Glow Behind Visual Stage */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-20 -left-16 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(189,22,34,0.22),transparent_70%)]"
                  />

                  {/* Top Bar */}
                  <div className="relative z-10 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-medium text-white/95">
                        {item.spineLabel}
                      </span>
                      <span className="font-mono-tabular text-xs font-semibold text-[#FF858D]">
                        {item.num}
                      </span>
                    </div>
                    <span className="font-mono-tabular text-[10px] uppercase tracking-[0.2em] text-white/60">
                      {item.client}
                    </span>
                  </div>

                  {/* Main 2-Column Expanded Stage */}
                  <div className="relative z-10 mt-3 grid min-h-0 flex-1 grid-cols-12 items-center gap-5">
                    {/* Left: Visual / Browser / Reel / Poster Stage */}
                    <div className="col-span-7 flex h-full min-h-0 flex-col items-center justify-center">
                      {item.kind === "website" && currentSlide && (
                        <div className="w-full max-w-[640px] overflow-hidden rounded-xl border border-white/15 bg-[#090A0E] shadow-[0_20px_50px_-20px_rgba(0,0,0,0.9)]">
                          <div className="flex items-center justify-between border-b border-white/10 bg-[#121318] px-3.5 py-1.5">
                            <div className="flex items-center gap-1.5">
                              <span className="h-2.5 w-2.5 rounded-full bg-ns-accent/70" />
                              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                            </div>
                            <span className="font-mono-tabular text-[10px] text-white/65">
                              {item.liveUrl?.replace(/^https?:\/\//, "").replace(/\/$/, "") || "nextstepblr.in"}
                            </span>
                            <span className="w-8" />
                          </div>
                          <div className="aspect-[16/10] max-h-[340px] w-full overflow-hidden bg-[#090A0E] xl:max-h-[375px]">
                            <img
                              src={currentSlide.image}
                              alt={currentSlide.label}
                              className={`h-full w-full ${
                                currentSlide.image.includes("7miles-web")
                                  ? "bg-white object-contain"
                                  : "object-cover object-top"
                              }`}
                            />
                          </div>
                        </div>
                      )}

                      {item.kind === "reel" && item.videoUrl && (
                        <div className="relative flex h-full items-center justify-center">
                          <div className="relative h-[395px] overflow-hidden rounded-[24px] border border-ns-accent/40 bg-black shadow-[0_20px_50px_-20px_rgba(189,22,34,0.45)] xl:h-[430px]">
                            <video
                              key={item.videoUrl}
                              src={item.videoUrl}
                              poster={item.posterUrl}
                              controls
                              playsInline
                              preload="metadata"
                              className="h-full aspect-[9/16] object-cover"
                            />
                          </div>
                        </div>
                      )}

                      {(item.kind === "gallery" || item.kind === "packaging") && currentSlide && (
                        <div className="flex h-full w-full flex-col items-center justify-center">
                          <div
                            className={`relative flex min-h-0 flex-1 w-full items-center justify-center overflow-hidden rounded-2xl border border-white/12 p-3 ${
                              item.kind === "packaging" ? "bg-white" : "bg-black/50"
                            }`}
                          >
                            {/* Option B: Product ⇄ Label Toggle Pill */}
                            {item.kind === "packaging" && hasLabel && (
                              <div className="absolute top-3 right-3 z-20 inline-flex items-center rounded-full border border-black/15 bg-[#090A0E]/90 p-0.5 shadow-md backdrop-blur-sm">
                                <button
                                  type="button"
                                  onClick={() => setPackagingView("product")}
                                  className={`rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-wider transition ${
                                    effectiveView === "product"
                                      ? "bg-ns-accent text-white"
                                      : "text-white/75 hover:text-white"
                                  }`}
                                >
                                  Product
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setPackagingView("label")}
                                  className={`rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-wider transition ${
                                    effectiveView === "label"
                                      ? "bg-ns-accent text-white"
                                      : "text-white/75 hover:text-white"
                                  }`}
                                >
                                  Label
                                </button>
                              </div>
                            )}

                            <AnimatePresence mode="wait">
                              <motion.img
                                key={displayedSlideImage}
                                src={displayedSlideImage}
                                alt={
                                  effectiveView === "label"
                                    ? `${currentSlide.label} wrap label`
                                    : currentSlide.label
                                }
                                initial={{ opacity: 0, scale: 0.97 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.98 }}
                                transition={{ duration: 0.22, ease: NS_EASE }}
                                className="max-h-full max-w-full rounded-xl object-contain"
                              />
                            </AnimatePresence>
                          </div>

                          {/* Bottom Thumbnail Switcher (1/N) */}
                          {item.slides.length > 1 && (
                            <div className="mt-3 flex shrink-0 items-center gap-2">
                              {item.slides.map((sl, sIdx) => (
                                <button
                                  key={sl.image}
                                  type="button"
                                  onClick={() => handleSelectSlide(sIdx)}
                                  aria-label={sl.label}
                                  className={`relative h-10 w-10 overflow-hidden rounded-lg border p-0.5 transition xl:h-11 xl:w-11 ${
                                    item.kind === "packaging" ? "bg-white" : "bg-black/70"
                                  } ${
                                    sIdx === safeSlideIdx
                                      ? "scale-105 border-ns-accent ring-1 ring-ns-accent"
                                      : "border-white/15 opacity-55 hover:opacity-100"
                                  }`}
                                >
                                  <img
                                    src={sl.image}
                                    alt={sl.label}
                                    className="h-full w-full rounded object-cover"
                                  />
                                  {sl.labelImage && (
                                    <span
                                      aria-hidden="true"
                                      className="absolute right-0.5 bottom-0.5 h-1.5 w-1.5 rounded-full bg-ns-accent"
                                    />
                                  )}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Right: Frosted Obsidian Glass Details Panel */}
                    <div className="col-span-5 flex h-full flex-col justify-between rounded-2xl border border-white/12 bg-[#070709]/80 p-5 backdrop-blur-md xl:p-6">
                      <div>
                        <h3 className="text-xl font-semibold leading-tight text-white xl:text-2xl">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs font-medium text-[#FF858D]">
                          {item.client}
                        </p>

                        <p className="mt-4 text-xs leading-relaxed text-[#D4D6DA] xl:text-sm">
                          {item.quoteOrSummary}
                        </p>

                        <div className="mt-4 flex items-center gap-3">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ns-accent/40 bg-ns-accent/15 font-mono-tabular text-xs font-bold text-white">
                            {item.authorInitial}
                          </span>
                          <div className="leading-tight">
                            <div className="text-xs font-semibold text-white">
                              {item.authorName}
                            </div>
                            <div className="text-[11px] text-white/60">
                              {item.authorRole}
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 border-t border-white/10 pt-3.5">
                        <div className="text-[10px] font-medium uppercase tracking-wider text-white/50">
                          What we did
                        </div>
                        <div className="mt-1 text-xs font-medium text-white/90">
                          {item.whatWeDid.join(" · ")}
                        </div>

                        <div className="mt-4 flex flex-wrap items-center gap-4">
                          <button
                            type="button"
                            onClick={() => setModalProject(item)}
                            className="inline-flex h-9 items-center justify-center rounded-full border border-ns-accent bg-[#0D0608] px-5 text-xs font-semibold text-white shadow-[0_0_24px_-4px_rgba(var(--ns-accent-rgb),0.7)] transition hover:bg-ns-accent"
                          >
                            Know more
                          </button>

                          {item.liveUrl && (
                            <a
                              href={item.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/85 underline underline-offset-4 transition hover:text-ns-accent-soft"
                            >
                              <span>See it live</span>
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          )}
                        </div>

                        {item.slides.length > 1 && (
                          <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2.5 text-[11px] text-white/70">
                            <button
                              type="button"
                              onClick={() =>
                                handleSelectSlide(
                                  (safeSlideIdx - 1 + item.slides.length) %
                                    item.slides.length
                                )
                              }
                              className="transition hover:text-white"
                            >
                              Previous
                            </button>
                            <span className="font-mono-tabular">
                              {safeSlideIdx + 1} / {item.slides.length}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                handleSelectSlide((safeSlideIdx + 1) % item.slides.length)
                              }
                              className="transition hover:text-white"
                            >
                              Next
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Mobile / Tablet Vertical Accordion (< 1024px) */}
          <div className="space-y-3 lg:hidden">
            {deckItems.map((item, idx) => {
              const isExpanded = idx === safeSpineIdx;
              const mobSlide = item.slides[isExpanded ? safeSlideIdx : 0];
              return (
                <div
                  key={`mob-${item.id}`}
                  className={`overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br ${item.spineGradient}`}
                >
                  <button
                    type="button"
                    onClick={() => handleSelectSpine(idx)}
                    className="flex w-full items-center justify-between px-5 py-4 text-left"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono-tabular text-xs font-bold text-[#FF858D]">
                        {item.num}
                      </span>
                      <span className="text-sm font-semibold text-white">
                        {item.spineLabel}
                      </span>
                    </div>
                    <span className="font-mono-tabular text-[10px] uppercase tracking-wider text-white/70">
                      {isExpanded ? "Open" : "View"}
                    </span>
                  </button>

                  {isExpanded && (
                    <div className="space-y-4 border-t border-white/10 p-4">
                      {item.kind === "reel" && item.videoUrl ? (
                        <video
                          src={item.videoUrl}
                          poster={item.posterUrl}
                          controls
                          playsInline
                          preload="metadata"
                          className="mx-auto aspect-[9/16] max-h-[380px] rounded-xl bg-black"
                        />
                      ) : (
                        mobSlide && (
                          <div
                            className={`relative overflow-hidden rounded-xl border border-white/12 p-2 ${
                              item.kind === "packaging" ? "bg-white" : "bg-black/50"
                            }`}
                          >
                            {item.kind === "packaging" && mobSlide.labelImage && (
                              <div className="mb-2 flex justify-center">
                                <div className="inline-flex items-center rounded-full bg-[#090A0E] p-0.5">
                                  <button
                                    type="button"
                                    onClick={() => setPackagingView("product")}
                                    className={`rounded-full px-3 py-1 text-[10px] font-semibold uppercase ${
                                      effectiveView === "product"
                                        ? "bg-ns-accent text-white"
                                        : "text-white/75"
                                    }`}
                                  >
                                    Product
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setPackagingView("label")}
                                    className={`rounded-full px-3 py-1 text-[10px] font-semibold uppercase ${
                                      effectiveView === "label"
                                        ? "bg-ns-accent text-white"
                                        : "text-white/75"
                                    }`}
                                  >
                                    Label
                                  </button>
                                </div>
                              </div>
                            )}
                            <img
                              src={
                                effectiveView === "label" && mobSlide.labelImage
                                  ? mobSlide.labelImage
                                  : mobSlide.image
                              }
                              alt={mobSlide.label}
                              className="mx-auto max-h-[300px] w-full rounded-lg object-contain"
                            />
                          </div>
                        )
                      )}

                      {item.slides.length > 1 && (
                        <div className="flex flex-wrap justify-center gap-2">
                          {item.slides.map((sl, sIdx) => (
                            <button
                              key={sl.image}
                              type="button"
                              onClick={() => setSlideIdx(sIdx)}
                              className={`h-10 w-10 overflow-hidden rounded-md border ${
                                sIdx === safeSlideIdx
                                  ? "border-ns-accent"
                                  : "border-white/15 opacity-60"
                              }`}
                            >
                              <img
                                src={sl.image}
                                alt={sl.label}
                                className="h-full w-full object-cover"
                              />
                            </button>
                          ))}
                        </div>
                      )}

                      <div className="rounded-xl border border-white/12 bg-black/55 p-4">
                        <h3 className="text-lg font-semibold text-white">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-[#E5E7EB]">
                          {item.quoteOrSummary}
                        </p>
                        <div className="mt-3 text-[11px] text-white/70">
                          {item.whatWeDid.join(" · ")}
                        </div>
                        <div className="mt-4 flex flex-wrap items-center gap-3">
                          <button
                            type="button"
                            onClick={() => setModalProject(item)}
                            className="inline-flex h-9 items-center rounded-full border border-ns-accent bg-ns-accent px-5 text-xs font-semibold text-white"
                          >
                            Know more
                          </button>
                          {item.liveUrl && (
                            <a
                              href={item.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-semibold text-white underline underline-offset-4"
                            >
                              <span>See it live</span>
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Lightbox Modal for "Know more" (Portal to document.body for exact viewport centering) */}
      {mounted &&
        modalProject &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${modalProject.title} preview`}
            onClick={() => setModalProject(null)}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-6"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[90vh] w-full max-w-[780px] flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#090A0E] shadow-2xl"
            >
              <div className="flex shrink-0 items-center justify-between border-b border-white/12 px-5 py-3.5">
                <div>
                  <div className="font-mono-tabular text-[10px] font-bold uppercase tracking-wider text-[#FF858D]">
                    {modalProject.num} · {modalProject.client}
                  </div>
                  <div className="text-sm font-semibold text-white">
                    {modalProject.title}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setModalProject(null)}
                  aria-label="Close modal"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 text-white hover:border-ns-accent hover:bg-ns-accent"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div
                className={`flex min-h-0 flex-1 items-center justify-center overflow-auto p-4 ${
                  modalProject.kind === "packaging" ? "bg-white" : "bg-black"
                }`}
              >
                {modalProject.kind === "reel" && modalProject.videoUrl ? (
                  <video
                    src={modalProject.videoUrl}
                    poster={modalProject.posterUrl}
                    controls
                    autoPlay
                    playsInline
                    className="mx-auto aspect-[9/16] max-h-[64vh] rounded-xl"
                  />
                ) : (
                  <img
                    src={(() => {
                      const slide =
                        modalProject.slides[
                          safeSlideIdx < modalProject.slides.length ? safeSlideIdx : 0
                        ];
                      if (effectiveView === "label" && slide?.labelImage) {
                        return slide.labelImage;
                      }
                      return slide?.image;
                    })()}
                    alt={modalProject.title}
                    className="mx-auto max-h-[62vh] w-full rounded-xl object-contain"
                  />
                )}
              </div>
              <div className="flex shrink-0 flex-wrap items-center justify-between gap-4 border-t border-white/12 px-5 py-4">
                <p className="max-w-[54ch] text-xs leading-relaxed text-[#D4D6DA]">
                  {modalProject.quoteOrSummary}
                </p>
                {modalProject.liveUrl && (
                  <a
                    href={modalProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-9 items-center gap-2 rounded-full bg-ns-accent px-5 text-xs font-semibold text-white transition hover:bg-white hover:text-[#090A0E]"
                  >
                    <span>Visit Live Site</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* How We Deliver Client Launches */}
      <section className="relative overflow-hidden border-b border-[var(--ns-border)] bg-[var(--ns-bg)] px-4 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-[1360px]">
          <div className="flex flex-col justify-between gap-4 border-b border-[var(--ns-border)] pb-6 sm:flex-row sm:items-end">
            <div>
              <div className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.22em] text-ns-accent-soft">
                How We Work With Clients
              </div>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--ns-text-primary)] sm:text-4xl">
                From first brief to a live, revenue-ready platform.
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-xs font-semibold text-ns-accent-soft transition hover:text-white"
            >
              <span>Explore all 7 service disciplines</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {DELIVERY_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-[var(--ns-border)] bg-[var(--ns-surface)] p-6 transition hover:border-ns-accent/55"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-8 items-center border border-ns-accent/45 bg-ns-accent/10 px-3 font-mono-tabular text-xs font-bold text-ns-accent-soft">
                    STEP {item.step}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-ns-accent" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-[var(--ns-text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--ns-text-secondary)] sm:text-sm">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CosmicCtaSection
        headline="Want results like these for your brand?"
        subheadline="Book a 20-minute strategy session with our founders and engineering leads."
        ctaLabel="Start a project"
        ctaHref="/contact"
      />
    </div>
  );
}
