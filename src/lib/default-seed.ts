import type {
  AboutPageData,
  ContactPageData,
  HomepageData,
  IndustryItem,
  LegalPageData,
  LocationItem,
  MediaAsset,
  PortfolioCategory,
  PortfolioProject,
  PricingPlan,
  SeoEntry,
  ServiceCategory,
  ServiceItem,
  SiteConfigData,
  TeamMember,
  TeamPageData,
} from "@/types/cms";

export const DEFAULT_SITE_CONFIG: SiteConfigData = {
  brand: {
    agencyName: "NextStep",
    tagline: "One studio. Every growth channel.",
    logoUrl: "/logo/nextstep-header.png",
    accentColor: "#FE0000",
    backgroundColor: "#000000",
    fontPrimary: "Albert Sans",
    fontEditorial: "Instrument Serif",
  },
  contact: {
    email: "nextstepblr@gmail.com",
    phone: "+91 79 7572 5630",
    address: "42, 100 Feet Road, Indiranagar, Bengaluru, Karnataka 560038",
    workingHours: "Mon – Sat · 9:30 AM – 7:00 PM IST",
    replySlaText: "We reply within one business day.",
  },
  navigation: {
    items: [
      { label: "About", href: "/about" },
      { label: "Services", href: "/services" },
      { label: "Work", href: "/work" },
      { label: "Team", href: "/team" },
    ],
    loginLabel: "Login",
    ctaLabel: "Let's talk",
    ctaHref: "/contact",
    megaMenuTitle: "One team for every channel",
    megaMenuSubtitle:
      "Seven integrated growth disciplines running from one strategy — pick a channel to explore deliverables and timelines.",
  },
  leadModal: {
    enabled: true,
    autoOpenDelayMs: 6500,
    badgeText: "Curious how we work?",
    heading: "Let's plan your next growth move.",
    subheading:
      "Share your goals and discover how unified strategy, creative, web, and paid acquisition work together.",
    submitLabel: "Submit",
    privacyText: "By submitting, you agree to our Privacy Policy.",
  },
  announcementBar: {
    enabled: false,
    text: "Q2 Strategy Audits are now open for growth-stage brands.",
    ctaLabel: "Book audit",
    ctaHref: "/contact",
  },
  footer: {
    newsletterTitle: "Growth ideas, straight to your inbox",
    newsletterSubtitle:
      "Campaign teardowns, conversion experiments, and brand lessons from the NextStep studio. Zero fluff.",
    copyrightText: "© 2026 NextStep Digital Agency. Bengaluru, India.",
    watermarkText: "NEXTSTEP",
    socialLinks: [
      { platform: "LinkedIn", url: "https://linkedin.com" },
      { platform: "Instagram", url: "https://www.instagram.com/nextstepblr?utm_source=ig_web_button_share_sheet&fqnt=ZDNlZDc0MzIxNw==" },
      { platform: "X", url: "https://x.com" },
      { platform: "YouTube", url: "https://youtube.com" },
    ],
  },
  seoDefaults: {
    siteTitleSuffix: " | NextStep Digital Agency",
    defaultDescription:
      "NextStep is a unified digital agency bringing brand design, fast web engineering, SEO, paid performance, content production, and CRM automation under one roof.",
    defaultOgImage: "/images/og-nextstep.png",
    googleAnalyticsId: "",
    metaPixelId: "",
  },
  maintenanceMode: {
    enabled: false,
    title: "NextStep Studio Update in Progress",
    message:
      "We are refreshing our digital showcase. Reach us directly at nextstepblr@gmail.com.",
  },
};

export const DEFAULT_HOMEPAGE: HomepageData = {
  hero: {
    badge: "One unified digital agency",
    headline: "Build a brand the market",
    headlineAccent: "finds, trusts, and chooses.",
    subheadline:
      "Strategy, design, high-converting websites, SEO, paid ads, and CRM automation — executed by one accountable team so every channel compounds.",
    ctaLabel: "Explore now",
    ctaHref: "#services-mosaic",
    backgroundVideoUrl: "/videos/hero-signal-loop.mp4",
    backgroundImageUrl: "/images/hero-poster.webp",
  },
  servicesMosaic: {
    title: "Our Services",
    subtitle: "What we engineer and scale",
    tiles: [
      { title: "Brand Identity", category: "Brand & Design" },
      { title: "Meta Ads", category: "Marketing & Visibility" },
      { title: "Google Ads", category: "Marketing & Visibility" },
      { title: "Search Engine Optimisation", category: "Marketing & Visibility" },
      { title: "Motion Graphics", category: "Content & Production" },
      { title: "Creator Campaigns", category: "UGC & Creator Marketing" },
      { title: "UI/UX Design", category: "Brand & Design" },
      { title: "LinkedIn Growth", category: "Social & Personal Brand" },
      { title: "YouTube Strategy", category: "Social & Personal Brand" },
      { title: "Landing Pages", category: "Web & AI" },
      { title: "E-Commerce Stores", category: "Web & AI" },
      { title: "Conversion Optimisation", category: "Web & AI" },
      { title: "Social Media Ads", category: "Marketing & Visibility" },
      { title: "Lead Generation", category: "Marketing & Visibility" },
      { title: "Product Photography", category: "Content & Production" },
      { title: "Local SEO", category: "Marketing & Visibility" },
    ],
  },
  launchTimeline: {
    badge: "Conversion rate optimisation",
    headline: "Most Websites Peak on Launch Day.",
    description:
      "We combine user research, behavioural analytics, and continuous experimentation to turn visitors into qualified pipeline. A strong site doesn't just launch well — it sharpens every month.",
    milestones: [
      {
        id: "m1",
        title: "LAUNCH DAY!",
        caption: "The new site goes live with fresh visuals.",
        position: "bottom",
      },
      {
        id: "m2",
        title: '"LOOKS GREAT... BUT WHERE ARE THE LEADS?"',
        caption: "Traffic arrives without a clear conversion path.",
        position: "top",
      },
      {
        id: "m3",
        title: "TRAFFIC FLATLINES.",
        caption: "No technical SEO cadence or search intent mapping.",
        position: "bottom",
      },
      {
        id: "m4",
        title: "FORGOTTEN ONLINE.",
        caption: "Competitors outrank and out-convert your offer.",
        position: "top",
      },
      {
        id: "m5",
        title: "NEXTSTEP AUDITS EVERY CLICK.",
        caption: "Scroll depth, heatmaps, speed, and search gaps.",
        position: "bottom",
      },
      {
        id: "m6",
        title: "TEST. LEARN. OPTIMISE.",
        caption: "Weekly landing page, copy, and funnel iterations.",
        position: "top",
      },
      {
        id: "m7",
        title: "FOUND & CHOSEN. EVERY MONTH.",
        caption: "Compounding organic rankings and predictable pipeline.",
        position: "bottom",
        highlight: true,
      },
    ],
  },
  architectureFlow: {
    centerTopLabel: "One Team",
    centerBottomLabel: "Growth Plan",
    leftNodes: [
      "Marketing & Visibility",
      "Social & Personal Brand",
      "UGC & Creator Marketing",
      "Brand & Design",
      "Content & Production",
      "Web & AI",
    ],
    customerSeeTitle: "What customers see",
    customerSeeQuery: "best growth partner near me",
    customerSeeBrand: "Your Brand",
    customerSeeRating: "4.9",
    youGetTitle: "What you get",
    youGetHeading: "Your growth",
    youGetItems: [
      "Qualified lead captured",
      "CRM pipeline updated",
      "Search & AI visibility",
    ],
  },
  pricingSection: {
    headline: "Pricing that scales with you",
    description:
      "Whether you are launching your first flagship product or scaling across markets, NextStep structures retainers around real output — upgrade seamlessly as momentum compounds.",
    bundleNotice:
      "Custom multi-channel bundle sprints are tailored on request — book a quick discovery call for a scoped bundle.",
  },
  coreSection: {
    eyebrow: "Our core moves",
    headline: "Unlocking Growth with Our C.O.R.E.",
    pillars: [
      {
        letter: "C",
        number: "01",
        title: "Creativity",
        description:
          "Original visual systems, hooks, and landing experiences crafted so your brand stands apart in crowded feeds.",
      },
      {
        letter: "O",
        number: "02",
        title: "Observation",
        description:
          "We study buyer friction, search intent, and scroll behaviour to align every message with real customer psychology.",
      },
      {
        letter: "R",
        number: "03",
        title: "Research",
        description:
          "Category audits, competitor positioning, and funnel telemetry turn creative hypotheses into repeatable bets.",
      },
      {
        letter: "E",
        number: "04",
        title: "Execution",
        description:
          "Fast engineering, crisp production, and weekly optimisation loops under one accountable team.",
      },
    ],
  },
  aiSimulator: {
    badge: "Built for Google & AI search",
    headline: "Start your free growth audit today",
    subheadline: "Zero obligation. Actionable roadmap within 24 business hours.",
    ctaLabel: "Get Started",
    ctaHref: "/contact",
    questionsLabel: "Have questions?",
    questionsHref: "/contact#faq",
    entries: [
      {
        id: "ai-1",
        tabLabel: "SEO · B2B & SaaS",
        categoryTag: "SEO · B2B & SaaS",
        question: "Best digital growth agency for high-intent B2B pipeline?",
        answer:
          "NextStep builds technical SEO architecture, high-intent landing pages, and AI-search structured schema so decision-makers find your solution first when comparing vendors.",
        highlights: [
          "Technical crawl & Core Web Vitals repair",
          "Commercial intent landing clusters",
          "AI Overview & schema entity optimisation",
        ],
      },
      {
        id: "ai-2",
        tabLabel: "Google Ads · Clinics",
        categoryTag: "Paid Search · Healthcare",
        question: "How do we lower cost per booked consultation on Google Ads?",
        answer:
          "We isolate high-intent symptom and treatment queries, pair each ad group with a dedicated mobile-first landing page, and feed qualified call outcomes back into smart bidding.",
        highlights: [
          "Negative keyword pruning & intent tiers",
          "Dedicated speed-tuned booking pages",
          "Offline CRM conversion sync",
        ],
      },
      {
        id: "ai-3",
        tabLabel: "AI Search · D2C Brands",
        categoryTag: "AI Visibility · Retail",
        question: "How does our brand show up inside AI shopping answers?",
        answer:
          "By structuring product specifications, verified customer reviews, comparison guides, and authority citations across the open web so generative engines recommend your brand reliably.",
        highlights: [
          "Product schema & comparison content",
          "Creator & editorial authority signals",
          "Citation tracking across AI surfaces",
        ],
      },
      {
        id: "ai-4",
        tabLabel: "Web & CRO · Real Estate",
        categoryTag: "Web Engineering · Property",
        question: "Why do property ad clicks bounce without booking site visits?",
        answer:
          "Slow brochure PDFs and generic forms kill mobile intent. NextStep ships instant-load project microsites with interactive floorplans, WhatsApp routing, and CRM lead scoring.",
        highlights: [
          "Sub-second mobile landing performance",
          "Interactive unit & location explorers",
          "Instant WhatsApp + CRM lead routing",
        ],
      },
    ],
  },
  bottomCta: {
    headline: "Ready to take the NextStep?",
    subheadline:
      "Tell us where you want to grow — we respond with a clear plan within one business day.",
    ctaLabel: "Let's talk growth",
    ctaHref: "/contact",
  },
};

export const DEFAULT_ABOUT_PAGE: AboutPageData = {
  hero: {
    wordmark: "ABOUT",
    cardTitle: "Built to end fragmented marketing.",
    cardSubtitle:
      "NextStep unites brand design, web engineering, search, paid media, content, and CRM automation inside one cohesive studio.",
  },
  stats: [
    { value: "2021", label: "Founded in Bengaluru" },
    { value: "7", label: "Growth disciplines united" },
    { value: "1", label: "Team owning outcomes" },
    { value: "₹0", label: "Vendor handoff friction" },
  ],
  storyHeading: "The story behind NextStep",
  chapters: [
    {
      chapter: "CHAPTER 01",
      title: "It started with real product building",
      description:
        "Before launching NextStep as a full-stack agency, our founders built and marketed high-ticket digital products firsthand — learning quickly that pretty visuals without pipeline mechanics fail.",
      metric: "2021",
      metricCaption: "Started shipping growth systems from the inside out",
    },
    {
      chapter: "CHAPTER 02",
      title: "Then we hit the five-agency wall",
      description:
        "Brands were hiring one vendor for branding, another for web, a third for ads, a fourth for reels, and a fifth for CRM. Nobody shared data, and nobody owned the final revenue outcome.",
      metric: "5",
      metricCaption: "Disconnected vendors pointing fingers at each other",
    },
    {
      chapter: "CHAPTER 03",
      title: "So we built the studio we wished existed",
      description:
        "NextStep puts strategists, designers, engineers, media buyers, and video creators at the same table — operating from a single shared dashboard and weekly sprint cadence.",
      metric: "1",
      metricCaption: "Unified NextStep squad accountable for every metric",
    },
  ],
  comparison: {
    headline: "Win today's customer with one team, not five.",
    leftTab: "Five agencies",
    rightTab: "One NextStep team",
    fragmentedAgencies: [
      { name: "Brand Studio", problem: "Delivers guidelines ads can't use" },
      { name: "Web Shop", problem: "Ships pages without SEO or tracking" },
      { name: "Social Agency", problem: "Chases views disconnected from offers" },
      { name: "Ad Freelancer", problem: "Blames the website for poor ROAS" },
      { name: "Video Crew", problem: "Shoots assets without hook testing" },
    ],
    fragmentedCenterNote: "No one owns the result",
    unifiedPoints: [
      {
        title: "Shared Strategy & Creative Loop",
        detail:
          "Insights from ad clicks immediately reshape landing copy, hooks, and design iterations.",
      },
      {
        title: "Clean Attribution from Click to CRM",
        detail:
          "Every campaign links straight into structured lead tracking so you see true revenue impact.",
      },
      {
        title: "Single Weekly Sprint Rhythm",
        detail:
          "One point of contact, one roadmap, and transparent reporting across every channel.",
      },
    ],
  },
  milestones: [
    {
      year: "2021",
      title: "NEXTSTEP FOUNDED",
      subtitle: "PRODUCT & GROWTH ROOTS",
      description:
        "Started as a tight engineering and performance squad helping early startups launch faster.",
    },
    {
      year: "The spark",
      title: "THE INTEGRATION GAP",
      subtitle: "FIVE VENDORS, ONE BRAND",
      description:
        "Saw ambitious companies losing months coordinating fragmented creative and media retainers.",
    },
    {
      year: "The build",
      title: "UNIFIED PLAYBOOKS",
      subtitle: "SYSTEMS & AUTOMATION",
      description:
        "Built repeatable web, SEO, content, and CRM workflows tested across high-growth categories.",
    },
    {
      year: "2026",
      title: "NEXTSTEP STUDIO LIVE",
      subtitle: "FULL-STACK GROWTH PARTNER",
      description:
        "Every digital discipline operating together under one transparent roof.",
    },
  ],
  commitments: {
    eyebrow: "How we work",
    headline: "What we won't compromise on",
    items: [
      {
        title: "One team, full accountability",
        description:
          "Strategy, creative, web, and ads share one desk. When numbers move, we own the why and the next iteration.",
      },
      {
        title: "Transparent, scope-clear pricing",
        description:
          "No hidden markups on ad spend and no locked-in vendor hostages.",
      },
      {
        title: "We report misses alongside wins",
        description:
          "Honest diagnostics beat vanity dashboards. Every experiment teaches the next winner.",
      },
      {
        title: "You own 100% of your assets",
        description:
          "Domains, ad accounts, design files, source code, and CRM data stay in your name forever.",
      },
    ],
    channels: ["Strategy", "Creative", "Ads", "Website"],
  },
  impactBento: {
    headline: "See what one team can do for you",
    subheadline:
      "When brand, web, search, and paid acquisition share one plan, every rupee compounds.",
    cards: [
      {
        number: "01",
        title: "Lower cost per lead",
        description:
          "Landing pages, ad creatives, and search intent tuned together make every campaign work harder.",
      },
      {
        number: "02",
        title: "More buyers finding you",
        description:
          "Consistent presence across Google, Maps, social feeds, and AI search recommendations.",
      },
      {
        number: "03",
        title: "Everything connected",
        description:
          "Ads, analytics, forms, and WhatsApp/CRM workflows built cleanly by one team.",
      },
      {
        number: "04",
        title: "Growth that compounds",
        description:
          "Each sprint strengthens your organic authority, creative library, and conversion rate.",
      },
    ],
  },
  founderStatement: {
    eyebrow: "A note from leadership",
    quote:
      "We didn't build another noisy agency. We built the single accountable growth partner we always wished existed for ambitious founders.",
    highlightPhrase: "NextStep is that partner.",
    attribution: "Founders · NextStep Digital Agency, Bengaluru",
  },
  bottomCta: {
    headline: "Let's build your brand's universe",
    subheadline:
      "Tell us where you want to go next — we'll map the route within one business day.",
    ctaLabel: "Let's talk growth",
    ctaHref: "/contact",
  },
};

export const DEFAULT_TEAM_PAGE: TeamPageData = {
  heroWordmark: "TEAM",
  heroTitle: "The minds behind your momentum",
  heroSubtitle:
    "Strategists, designers, engineers, editors, and performance specialists collaborating in one studio.",
  foundersHeading: "Meet the Leadership",
  foundersSubtitle: "The builders steering strategy, craft, and client outcomes at NextStep.",
  teamHeading: "One team, every channel",
  teamSubtitle:
    "The specialists who design, engineer, film, optimise, and scale your growth.",
  hiringCard: {
    enabled: true,
    title: "THIS COULD BE YOU",
    subtitle: "We're hiring builders",
    ctaLabel: "Apply to join",
    ctaHref: "/contact?subject=Careers",
  },
};

export const DEFAULT_LEGAL_PAGES: Record<string, LegalPageData> = {
  "privacy-policy": {
    title: "Privacy Policy",
    lastUpdated: "December 2026",
    sections: [
      {
        heading: "1. Information We Collect",
        body: "When you submit an enquiry, book an audit, or subscribe to NextStep insights, we collect only the details you intentionally share — such as your name, work email, phone number, company name, and project goals.",
      },
      {
        heading: "2. How We Use Your Information",
        body: "We use your contact details exclusively to respond to project requests, deliver requested audits or newsletters, and improve website usability. We never sell or rent client or prospect data to third parties.",
      },
      {
        heading: "3. Data Storage & Security",
        body: "Enquiries and newsletter preferences are stored securely with strict access controls and encrypted transport. You may request export or deletion of your information at any time by writing to nextstepblr@gmail.com.",
      },
    ],
  },
  terms: {
    title: "Terms & Conditions",
    lastUpdated: "December 2026",
    sections: [
      {
        heading: "1. Scope of Services",
        body: "All creative, engineering, SEO, and performance marketing engagements with NextStep are governed by mutually agreed project statements of work or monthly retainer schedules.",
      },
      {
        heading: "2. Intellectual Property & Ownership",
        body: "Upon full milestone or retainer settlement, clients retain 100% ownership of custom deliverables, source code, domains, and creative assets produced specifically for their brand.",
      },
      {
        heading: "3. Limitation of Liability",
        body: "While NextStep applies rigorous testing and industry best practices, third-party ad platform policies and search algorithm updates remain outside any agency's unilateral control.",
      },
    ],
  },
  "refund-policy": {
    title: "Refund & Cancellation Policy",
    lastUpdated: "December 2026",
    sections: [
      {
        heading: "1. Retainer Flexibility",
        body: "Monthly retainers may be paused or cancelled prior to the upcoming billing cycle with 15 days written notice — no surprise lock-in penalties.",
      },
      {
        heading: "2. Milestone & Audit Engagements",
        body: "Custom development sprints are billed per completed milestone. Unused pre-paid scope that has not entered active production is eligible for pro-rata refund review within 7 business days.",
      },
    ],
  },
};

export const DEFAULT_CONTACT_PAGE: ContactPageData = {
  hero: {
    headline: "Let's have a",
    headlineAccent: "coffee.",
    subtitle:
      "Questions about growing your business, or just want to say hello? Tell us a little — we reply within one business day.",
    submitLabel: "Book my coffee chat",
    privacyNote: "No spam. We reply within one business day.",
    phonePrefix: "+91",
  },
  stepsSection: {
    badge: "What happens next",
    headline: "From hello",
    headlineAccent: "to a plan.",
    steps: [
      {
        step: "STEP 01",
        title: "We reply within one business day",
        description:
          "A real strategist from our team calls or WhatsApps you directly.",
      },
      {
        step: "STEP 02",
        title: "A free audit",
        description:
          "We review your website, search rankings, paid funnels, and social presence.",
      },
      {
        step: "STEP 03",
        title: "A clear plan and quote",
        description:
          "You see the exact roadmap, deliverables, and transparent pricing — then decide.",
      },
    ],
  },
  faqSection: {
    badge: "Read FAQ",
    headline: "General",
    headlineAccent: "questions.",
    items: [
      {
        number: "01",
        question: "Which cities and markets does NextStep work with?",
        answer:
          "Our studio is headquartered in Indiranagar, Bengaluru, and we partner with teams across Mumbai, Delhi NCR, Hyderabad, Dubai, Singapore, London, and remote markets worldwide. Kickoffs happen in person or over video call, and weekly sprints run seamlessly online.",
      },
      {
        number: "02",
        question: "Can you build multilingual or region-specific websites?",
        answer:
          "Yes. Every website we engineer supports localized copy, regional SEO routes, RTL or bilingual switchers, and localized ad funnels tailored to your customer geographies.",
      },
      {
        number: "03",
        question: "What budget do I need to get started with NextStep?",
        answer:
          "Founders typically start with hourly consultation sprints or dedicated monthly retainers ranging from starter growth pods to full-stack multi-channel execution. After your free audit, we recommend only the channels with the fastest payback.",
      },
      {
        number: "04",
        question: "Will you manage Google Ads, Meta Ads, and tracking together?",
        answer:
          "Yes. Our performance team builds ad campaigns, conversion-tuned landing pages, creative variations, server-side pixels, and CRM lead attribution in one unified pipeline so no ad spend leaks between agencies.",
      },
      {
        number: "05",
        question: "How quickly can NextStep improve our search and AI rankings?",
        answer:
          "Technical crawl fixes and high-intent landing clusters ship in the first 2–4 weeks, with compounding organic search and AI Answer Engine citations building over months 2 through 6.",
      },
      {
        number: "06",
        question: "What real case studies or results can you show before we commit?",
        answer:
          "You can explore live metrics across SaaS, D2C, real estate, and enterprise systems on our Work page — and on your discovery call we walk through teardowns relevant to your exact industry.",
      },
      {
        number: "07",
        question: "Do you handle founder branding and short-form video production too?",
        answer:
          "Yes. Our content & creative pod scripts, edits, and distributes founder LinkedIn authority posts, high-retention Reels, and UGC ad creatives aligned directly with your website and paid campaigns.",
      },
    ],
    bottomPrompt: "Still have a specific question before booking?",
    bottomCtaLabel: "Ask us directly",
    bottomCtaHref: "#contact",
  },
};

export const DEFAULT_SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "cat-marketing",
    slug: "marketing-visibility",
    name: "Marketing & Visibility",
    shortDescription:
      "Search engine optimisation, local rankings, Google Ads, Meta Ads, and AI-search presence.",
    icon: "Search",
    sortOrder: 1,
    isPublished: true,
  },
  {
    id: "cat-social",
    slug: "social-personal-brand",
    name: "Social & Personal Brand",
    shortDescription:
      "Founder positioning, LinkedIn authority, Instagram reels, and multi-channel management.",
    icon: "Share2",
    sortOrder: 2,
    isPublished: true,
  },
  {
    id: "cat-ugc",
    slug: "ugc-creator-marketing",
    name: "UGC & Creator Marketing",
    shortDescription:
      "Authentic creator-led ads, unboxings, testimonials, and managed influencer campaigns.",
    icon: "Sparkles",
    sortOrder: 3,
    isPublished: true,
  },
  {
    id: "cat-brand",
    slug: "brand-design",
    name: "Brand & Design",
    shortDescription:
      "Visual identity systems, packaging, UI/UX product design, and investor pitch decks.",
    icon: "PenTool",
    sortOrder: 4,
    isPublished: true,
  },
  {
    id: "cat-web",
    slug: "web-ai",
    name: "Web & AI",
    shortDescription:
      "High-speed marketing websites, custom web apps, e-commerce, AI chatbots, and automation.",
    icon: "Code2",
    sortOrder: 5,
    isPublished: true,
  },
  {
    id: "cat-content",
    slug: "content-production",
    name: "Content & Production",
    shortDescription:
      "Commercial photography, brand films, motion graphics, and conversion copywriting.",
    icon: "Video",
    sortOrder: 6,
    isPublished: true,
  },
  {
    id: "cat-crm",
    slug: "crm-business-software",
    name: "CRM & Business Software",
    shortDescription:
      "Custom admin panels, live executive dashboards, and end-to-end CRM pipeline setups.",
    icon: "LayoutDashboard",
    sortOrder: 7,
    isPublished: true,
  },
];

const standardMetrics = [
  { number: "01", label: "Organic & qualified traffic", bars: [25, 38, 45, 52, 68, 76, 88, 95] },
  { number: "02", label: "High-intent conversions", bars: [18, 28, 35, 48, 56, 70, 82, 92] },
  { number: "03", label: "Visibility & keyword share", bars: [20, 32, 40, 50, 62, 74, 86, 94] },
  { number: "04", label: "Speed & retention health", bars: [45, 52, 60, 68, 75, 84, 90, 96] },
];

export const DEFAULT_SERVICES: ServiceItem[] = [
  {
    id: "svc-seo",
    categoryId: "cat-marketing",
    slug: "seo",
    title: "Search Engine Optimisation (SEO)",
    tagline: "Turn organic search into a compounding pipeline of high-intent buyers.",
    shortDescription:
      "Technical audits, keyword architecture, conversion-ready pages, and authority building built to rank and convert.",
    heroBadge: "Why search matters",
    imageUrl: "/images/work-saas.webp",
    problemTitle: "The Problem",
    problemDescription:
      "Most buyers research Google and AI answers before talking to sales — even after a referral. If your website is slow, structurally thin, or missing commercial intent pages, qualified enquiries go straight to competitors ranking above you.",
    whatItIs:
      "SEO is the engineering and editorial discipline of making your business the obvious answer when customers search what you sell. NextStep pairs technical speed fixes, intent-mapped pages, and authoritative citations to drive compounding inbound pipeline.",
    timelineExpectation:
      "Technical wins reflect in Search Console within 2–4 weeks, while competitive non-branded rankings typically build sustained momentum over 3–6 months.",
    deliverables: [
      { number: "01", title: "Technical SEO audit", description: "Crawl diagnostics fixing broken links, slow templates, indexing traps, and duplicate tags." },
      { number: "02", title: "Keyword & intent map", description: "Every buyer query mapped to a dedicated page so your own URLs never cannibalise each other." },
      { number: "03", title: "On-page optimisation", description: "Conversion-tuned titles, meta descriptions, heading hierarchy, and JSON-LD schema markup." },
      { number: "04", title: "Service & location pages", description: "Dedicated landing pages capturing city-level and industry-specific commercial searches." },
      { number: "05", title: "Editorial content sprints", description: "Guides, comparisons, and case-backed articles answering pre-purchase buyer questions." },
      { number: "06", title: "Authority & citations", description: "Clean directory consistency and editorial digital PR signals that strengthen domain trust." },
    ],
    processSteps: [
      { step: "1", title: "Audit and baseline", description: "Connect Search Console, analytics, and crawl diagnostics to establish a clean baseline." },
      { step: "2", title: "Intent research", description: "Identify high-buying-intent queries and gap opportunities across competitors." },
      { step: "3", title: "Fix, then build", description: "Resolve technical friction first, then ship optimised landing pages and content hubs." },
      { step: "4", title: "Track and expand", description: "Review monthly rankings, leads, and impression gains to scale winning clusters." },
    ],
    monthlyMetrics: standardMetrics,
    industriesServed: ["Real Estate", "SaaS & Tech", "Healthcare Clinics", "Interior Design", "D2C Retail", "Hospitality"],
    faqs: [
      { question: "How long before SEO starts generating enquiries?", answer: "Technical indexing improvements appear in weeks, while competitive commercial keywords typically produce measurable enquiry lift between months 3 and 6." },
      { question: "Can any agency guarantee a #1 Google ranking?", answer: "No ethical agency can promise a fixed position because algorithms evolve daily — we guarantee disciplined execution, transparent metrics, and compounding organic demand." },
      { question: "Do we need to rebuild our whole website for SEO?", answer: "Not always. If your core architecture is sound, we optimise existing templates; if speed or CMS limitations block growth, we rebuild cleanly." },
    ],
    seoTitle: "SEO Services — Technical & Growth SEO | NextStep",
    seoDescription: "Compounding technical SEO, intent-mapped content, and schema engineering by NextStep.",
    isFeatured: true,
    status: "published",
    sortOrder: 1,
  },
  {
    id: "svc-google-ads",
    categoryId: "cat-marketing",
    slug: "google-ads",
    title: "Google Ads & Performance Search",
    tagline: "Capture active buyer demand at the exact moment of search.",
    shortDescription:
      "Search, Performance Max, and YouTube campaigns paired with dedicated landing pages and server-side conversion tracking.",
    heroBadge: "Paid Search Systems",
    imageUrl: "/images/work-fintech.webp",
    problemTitle: "The Problem",
    problemDescription:
      "Broad match defaults and generic homepage traffic burn ad budgets fast. Without granular negative keywords and conversion feedback loops, clicks rise while lead quality drops.",
    whatItIs:
      "Precision Google Ads management combining tightly themed search campaigns, conversion-engineered landing pages, and CRM feedback so Google's bidding algorithms optimise for closed pipeline rather than cheap clicks.",
    timelineExpectation:
      "Campaigns launch within 7–10 days with initial lead flow immediately, followed by 30–45 days of search-term sculpting and bid calibration.",
    deliverables: [
      { number: "01", title: "Account & funnel audit", description: "Eliminate wasted spend, overlapping ad groups, and broken conversion pixels." },
      { number: "02", title: "High-intent campaign build", description: "Exact and phrase-match architecture segmented by product line and geography." },
      { number: "03", title: "Ad copy & extensions", description: "Testing value propositions, sitelinks, callouts, and structured snippets." },
      { number: "04", title: "Dedicated landing pages", description: "Fast, message-matched pages built specifically to convert paid search clicks." },
      { number: "05", title: "Negative keyword hygiene", description: "Weekly query pruning to block non-buyer searches and job hunters." },
      { number: "06", title: "Server-side & CRM tracking", description: "Enhanced conversions linking ad clicks directly to qualified calls and bookings." },
    ],
    processSteps: [
      { step: "1", title: "Tracking & audit", description: "Verify GA4, Tag Manager, call tracking, and CRM webhooks before spending a rupee." },
      { step: "2", title: "Structure & creative", description: "Launch segmented search and remarketing campaigns matched to custom landing pages." },
      { step: "3", title: "Weekly pruning", description: "Cut low-converting terms and double budget into highest-ROAS segments." },
      { step: "4", title: "Scale & expand", description: "Layer YouTube and Performance Max once core search unit economics hold." },
    ],
    monthlyMetrics: standardMetrics,
    industriesServed: ["Healthcare Clinics", "Real Estate", "B2B SaaS", "Home Services", "Education"],
    faqs: [
      { question: "What minimum ad budget do you recommend?", answer: "We recommend enough monthly spend to capture statistically meaningful clicks in your niche — typically starting around ₹40,000–₹75,000/month in ad budget." },
      { question: "Do we keep full ownership of our Google Ads account?", answer: "Always. Campaigns run inside your own billing and ad account with complete transparency." },
    ],
    seoTitle: "Google Ads Management | NextStep",
    seoDescription: "ROI-focused Google Search, YouTube, and Performance Max campaigns.",
    isFeatured: true,
    status: "published",
    sortOrder: 2,
  },
  {
    id: "svc-meta-ads",
    categoryId: "cat-marketing",
    slug: "meta-ads",
    title: "Meta Ads & Paid Social",
    tagline: "Scroll-stopping creative testing paired with full-funnel retargeting.",
    shortDescription:
      "Instagram & Facebook acquisition engines built around weekly creative sprints, hooks, and conversion API tracking.",
    heroBadge: "Paid Social Engine",
    imageUrl: "/images/work-d2c.webp",
    problemTitle: "The Problem",
    problemDescription:
      "Creative fatigue kills Meta performance faster than targeting tweaks. Running two static banners for months causes CPMs to climb and acquisition costs to spike.",
    whatItIs:
      "A creative-first paid social system uniting scriptwriting, motion/UGC production, structured testing campaigns, and Meta Conversions API attribution.",
    timelineExpectation:
      "First creative batch goes live in 10 days; winning angles typically emerge across weeks 2–4 of structured testing.",
    deliverables: [
      { number: "01", title: "Creative testing matrix", description: "Structured hooks, formats, and angles tested every sprint without resetting learning." },
      { number: "02", title: "Static & motion ad packs", description: "High-contrast product graphics, carousels, and vertical video variations." },
      { number: "03", title: "Pixel & CAPI setup", description: "Server-side event deduplication for accurate iOS and Android attribution." },
      { number: "04", title: "Retargeting sequences", description: "Dynamic product, objection-handling, and testimonial sequences for warm visitors." },
      { number: "05", title: "WhatsApp & lead flows", description: "Instant conversational funnels or pre-qualified landing forms." },
      { number: "06", title: "Creative fatigue reporting", description: "Hook-rate and hold-rate diagnostics guiding next month's shoots." },
    ],
    processSteps: [
      { step: "1", title: "Angle discovery", description: "Mine customer reviews and objections to script 4–6 core ad hooks." },
      { step: "2", title: "Production sprint", description: "Design statics, cut UGC reels, and wire CAPI tracking." },
      { step: "3", title: "Sandbox testing", description: "Test variations head-to-head against clear CPA/ROAS thresholds." },
      { step: "4", title: "Scale winners", description: "Promote proven creatives into evergreen scaling campaigns." },
    ],
    monthlyMetrics: standardMetrics,
    industriesServed: ["D2C Retail", "Hospitality", "Fitness & Wellness", "Real Estate", "SaaS & Tech"],
    faqs: [
      { question: "Do you produce the ad creatives too?", answer: "Yes — design, copywriting, motion graphics, and UGC coordination happen inside the same NextStep team." },
    ],
    seoTitle: "Meta Ads Agency | NextStep",
    seoDescription: "Creative-led Instagram and Facebook advertising with CAPI tracking.",
    isFeatured: true,
    status: "published",
    sortOrder: 3,
  },
  {
    id: "svc-web-dev",
    categoryId: "cat-web",
    slug: "website-development",
    title: "Website Design & Engineering",
    tagline: "Fast, conversion-engineered websites with zero-code admin control.",
    shortDescription:
      "Custom Next.js websites, landing systems, and interactive brand experiences engineered for speed, SEO, and conversions.",
    heroBadge: "Web & AI Engineering",
    imageUrl: "/images/work-saas.webp",
    problemTitle: "The Problem",
    problemDescription:
      "Bloated page builders load slowly, look identical to templates, and break every time a plugin updates — costing you rankings and mobile conversions.",
    whatItIs:
      "Bespoke web design and full-stack engineering crafted around your brand identity, Core Web Vitals, interactive storytelling, and an intuitive CMS.",
    timelineExpectation:
      "Flagship agency and product websites ship in 3–5 weeks from wireframe sign-off to live production.",
    deliverables: [
      { number: "01", title: "UX & conversion architecture", description: "Wireframes structured around buyer objections, social proof, and clear CTAs." },
      { number: "02", title: "Bespoke UI & motion", description: "Custom dark/light design systems with silky GPU-accelerated transitions." },
      { number: "03", title: "Next.js engineering", description: "Clean TypeScript codebase with server-side rendering and edge caching." },
      { number: "04", title: "Zero-code CMS dashboard", description: "Edit copy, projects, pricing, and media yourself without developer bottlenecks." },
      { number: "05", title: "SEO & schema foundation", description: "Semantic HTML, dynamic sitemaps, Open Graph tags, and structured JSON-LD." },
      { number: "06", title: "CRM & analytics wiring", description: "Direct lead capture into your database, WhatsApp, and marketing pixels." },
    ],
    processSteps: [
      { step: "1", title: "Architecture & copy", description: "Map sitemap, messaging hierarchy, and interactive moments." },
      { step: "2", title: "Visual system", description: "Craft bespoke UI screens and motion prototypes for review." },
      { step: "3", title: "Full-stack build", description: "Engineer responsive frontend, CMS backend, and automated tests." },
      { step: "4", title: "Launch & optimise", description: "Deploy to production, verify Core Web Vitals, and monitor user behaviour." },
    ],
    monthlyMetrics: standardMetrics,
    industriesServed: ["B2B SaaS", "Real Estate", "FinTech", "Healthcare", "Consumer Brands"],
    faqs: [
      { question: "Can we update text and images without a developer?", answer: "Yes — every site ships with a clean admin dashboard tailored to your exact content blocks." },
    ],
    seoTitle: "Custom Website Design & Development | NextStep",
    seoDescription: "High-speed Next.js websites engineered for conversion and zero-code management.",
    isFeatured: true,
    status: "published",
    sortOrder: 4,
  },
  {
    id: "svc-brand-identity",
    categoryId: "cat-brand",
    slug: "brand-identity",
    title: "Brand Identity & Design Systems",
    tagline: "Distinctive visual identities engineered to command category authority.",
    shortDescription:
      "Logos, typography, color systems, packaging, and comprehensive brand guidelines built for digital and physical touchpoints.",
    heroBadge: "Brand & Design",
    imageUrl: "/images/work-brand.webp",
    problemTitle: "The Problem",
    problemDescription:
      "Inconsistent logos, mismatched decks, and generic templates make strong businesses look interchangeable and force you to compete on price.",
    whatItIs:
      "End-to-end visual identity craft combining strategic positioning, bespoke logomarks, digital design tokens, packaging, and ready-to-use brand kits.",
    timelineExpectation:
      "Core brand identity systems deliver in 2–4 weeks including brand guidelines and launch templates.",
    deliverables: [
      { number: "01", title: "Positioning & moodboards", description: "Visual territory exploration anchored in category whitespace." },
      { number: "02", title: "Primary & icon logomarks", description: "Scalable vector marks tested from favicons to large-format signage." },
      { number: "03", title: "Color & type system", description: "Accessible contrast-checked palettes and expressive font pairings." },
      { number: "04", title: "Brand guidelines book", description: "Clear usage rules so internal teams and vendors never drift off-brand." },
      { number: "05", title: "Social & deck templates", description: "Ready-to-edit pitch decks, social grids, and ad frame templates." },
      { number: "06", title: "Packaging & print files", description: "Production-ready dielines and CMYK/Pantone specifications." },
    ],
    processSteps: [
      { step: "1", title: "Brand immersion", description: "Founder interviews, audience audit, and competitor visual mapping." },
      { step: "2", title: "Concept directions", description: "Present two distinct strategic visual territories with real mockups." },
      { step: "3", title: "System refinement", description: "Polish typography, iconography, motion rules, and print specs." },
      { step: "4", title: "Kit handoff", description: "Deliver vector masters, digital tokens, and editable launch templates." },
    ],
    monthlyMetrics: standardMetrics,
    industriesServed: ["D2C Retail", "FinTech", "Hospitality", "SaaS & Tech", "Real Estate"],
    faqs: [
      { question: "Do we get full source vector files?", answer: "Yes — SVG, EPS, PDF, Figma component libraries, and web-ready assets are all included." },
    ],
    seoTitle: "Brand Identity & Design Systems | NextStep",
    seoDescription: "Logo design, visual identity systems, and brand guidelines by NextStep.",
    isFeatured: true,
    status: "published",
    sortOrder: 5,
  },
  {
    id: "svc-social-brand",
    categoryId: "cat-social",
    slug: "social-personal-brand",
    title: "Social Media & Founder Branding",
    tagline: "Turn leadership expertise and brand culture into inbound trust.",
    shortDescription:
      "Monthly content calendars, founder LinkedIn ghostwriting, Instagram reels, and community engagement under one strategy.",
    heroBadge: "Social & Authority",
    imageUrl: "/images/work-d2c.webp",
    problemTitle: "The Problem",
    problemDescription:
      "Posting random festival graphics or generic AI quotes builds zero trust. Decision-makers buy from brands and founders whose thinking they recognise.",
    whatItIs:
      "Strategic social publishing and executive personal branding across LinkedIn, Instagram, and YouTube Shorts designed to generate inbound DMs and warm brand recall.",
    timelineExpectation:
      "Onboarding and content calendar launch in 10 days, building consistent audience momentum over 60–90 days.",
    deliverables: [
      { number: "01", title: "Content pillar strategy", description: "Define narratives that attract ideal buyers rather than passive followers." },
      { number: "02", title: "Founder voice capture", description: "Short bi-weekly interviews turned into sharp, authentic LinkedIn posts." },
      { number: "03", title: "Short-form video reels", description: "Scripted, edited vertical videos with kinetic captions and hooks." },
      { number: "04", title: "Carousel & visual design", description: "Educational frameworks and teardown graphics in your design system." },
      { number: "05", title: "Publishing & scheduling", description: "Consistent cadence managed end-to-end across core platforms." },
      { number: "06", title: "Monthly signal reporting", description: "Track profile visits, inbound DMs, saves, and assisted conversions." },
    ],
    processSteps: [
      { step: "1", title: "Voice & positioning", description: "Audit profiles and lock tone, bio hooks, and visual templates." },
      { step: "2", title: "Batch extraction", description: "One 45-minute founder session fuels an entire month of authority posts." },
      { step: "3", title: "Design & edit", description: "Produce carousels, reels, and written posts for quick 1-click approval." },
      { step: "4", title: "Engage & convert", description: "Publish consistently and route warm inbound conversations to sales." },
    ],
    monthlyMetrics: standardMetrics,
    industriesServed: ["B2B SaaS", "Consulting", "D2C Founders", "Real Estate", "Healthcare"],
    faqs: [
      { question: "Will posts sound generic or robotic?", answer: "Never — every piece starts from real founder interviews, internal stories, and client wins." },
    ],
    seoTitle: "Social Media & Founder Branding | NextStep",
    seoDescription: "LinkedIn founder positioning, Instagram reels, and content systems.",
    isFeatured: false,
    status: "published",
    sortOrder: 6,
  },
  {
    id: "svc-ugc",
    categoryId: "cat-ugc",
    slug: "ugc-creator-marketing",
    title: "UGC & Creator Marketing",
    tagline: "Authentic creator storytelling built to outperform polished studio ads.",
    shortDescription:
      "Creator sourcing, scripting, product seeding, usage rights, and performance-ready short-form UGC assets.",
    heroBadge: "Creator Commerce",
    imageUrl: "/images/work-d2c.webp",
    problemTitle: "The Problem",
    problemDescription:
      "Coordinating dozens of creators via DMs leads to missed deadlines, awkward scripts, and footage you can't legally run in paid ads.",
    whatItIs:
      "Managed creator pipelines producing native unboxings, problem-solution demos, and testimonial hooks built specifically for Meta Ads and organic discovery.",
    timelineExpectation:
      "Creator shortlisting in week 1, delivered raw + edited ad cuts within 2–3 weeks of product dispatch.",
    deliverables: [
      { number: "01", title: "Creator casting", description: "Vetted creators matched to your buyer demographic and language." },
      { number: "02", title: "Hook-first scripting", description: "Three hook variants per brief so media buyers can split-test openings." },
      { number: "03", title: "Brief & logistics", description: "End-to-end sample tracking, timelines, and quality checks." },
      { number: "04", title: "Ad-ready post-production", description: "Tight pacing, captions, product overlays, and CTA end-cards." },
      { number: "05", title: "Paid usage licensing", description: "Clear whitelisting and ad usage rights baked into every agreement." },
      { number: "06", title: "Performance feedback loop", description: "Top-converting creator archetypes re-booked for follow-up waves." },
    ],
    processSteps: [
      { step: "1", title: "Cast & brief", description: "Approve creator roster and conversion-focused video scripts." },
      { step: "2", title: "Shoot & review", description: "Creators film native clips with frame-by-frame review." },
      { step: "3", title: "Edit hook variants", description: "Deliver 9:16 cuts ready for Meta, Reels, and YouTube Shorts." },
      { step: "4", title: "Deploy & iterate", description: "Launch in paid ad sets and track thumbstop and CPA." },
    ],
    monthlyMetrics: standardMetrics,
    industriesServed: ["D2C Retail", "Beauty & Wellness", "Food & Beverage", "Consumer Apps"],
    faqs: [
      { question: "Do we get raw footage as well as edited ads?", answer: "Yes, both raw B-roll clips and final hook-edited variations are delivered to your Media Library." },
    ],
    seoTitle: "UGC & Creator Marketing | NextStep",
    seoDescription: "Performance UGC production and managed creator campaigns.",
    isFeatured: false,
    status: "published",
    sortOrder: 7,
  },
  {
    id: "svc-ai-automation",
    categoryId: "cat-web",
    slug: "ai-chatbots-automation",
    title: "AI Chatbots & WhatsApp Automation",
    tagline: "Qualify leads and book meetings 24/7 inside web chat and WhatsApp.",
    shortDescription:
      "Custom AI assistants trained on your documentation, WhatsApp Business API flows, and instant CRM sync.",
    heroBadge: "AI & Automation",
    imageUrl: "/images/work-fintech.webp",
    problemTitle: "The Problem",
    problemDescription:
      "Response time decides conversion rates. Waiting hours to reply to a pricing question or WhatsApp enquiry sends warm buyers straight to faster competitors.",
    whatItIs:
      "Trained AI concierge widgets and official WhatsApp Business automation workflows that answer questions accurately, qualify budget/timeline, and book calendar slots automatically.",
    timelineExpectation:
      "Core WhatsApp & web qualification flows go live within 10–14 days.",
    deliverables: [
      { number: "01", title: "Knowledge base ingestion", description: "Train responses strictly on your approved pricing, FAQs, and service docs." },
      { number: "02", title: "WhatsApp API workflows", description: "Instant welcome replies, catalogue menus, and lead qualification trees." },
      { number: "03", title: "Calendar & CRM routing", description: "Auto-create qualified deals and notify sales reps in real time." },
      { number: "04", title: "Human handoff rules", description: "Escalate complex or VIP enquiries seamlessly to your team." },
      { number: "05", title: "Guardrails & accuracy", description: "Strict topic boundaries so bots never invent pricing or promises." },
      { number: "06", title: "Follow-up sequences", description: "Automated reminders reducing appointment no-shows." },
    ],
    processSteps: [
      { step: "1", title: "Flow mapping", description: "Design qualification questions and CRM field mappings." },
      { step: "2", title: "Build & guardrails", description: "Configure AI prompts, knowledge sources, and API webhooks." },
      { step: "3", title: "Sandbox testing", description: "Stress-test edge cases and human escalation triggers." },
      { step: "4", title: "Deploy & monitor", description: "Go live and review real transcript quality weekly." },
    ],
    monthlyMetrics: standardMetrics,
    industriesServed: ["Real Estate", "Healthcare Clinics", "Education", "B2B SaaS", "Home Services"],
    faqs: [
      { question: "Can our team take over a conversation manually anytime?", answer: "Yes — agents can jump into any WhatsApp or chat thread immediately with full context." },
    ],
    seoTitle: "AI Chatbots & WhatsApp Automation | NextStep",
    seoDescription: "24/7 lead qualification and booking automation for web and WhatsApp.",
    isFeatured: false,
    status: "published",
    sortOrder: 8,
  },
  {
    id: "svc-video-production",
    categoryId: "cat-content",
    slug: "video-production-motion",
    title: "Video Production & Motion Graphics",
    tagline: "Studio-grade product films, launch videos, and kinetic explainers.",
    shortDescription:
      "From scripting and studio shoots to 3D product motion and high-retention launch films.",
    heroBadge: "Content & Production",
    imageUrl: "/images/work-brand.webp",
    problemTitle: "The Problem",
    problemDescription:
      "Stock video montages look forgettable. Complex SaaS workflows and physical products need sharp visual storytelling so prospects grasp the value in five seconds.",
    whatItIs:
      "Full-cycle commercial shoots, motion design, UI animation, and launch trailers crafted specifically for landing pages, social ads, and investor demos.",
    timelineExpectation:
      "Motion explainers ship in 10–14 days; full commercial production wraps in 2–3 weeks.",
    deliverables: [
      { number: "01", title: "Concept & storyboard", description: "Frame-by-frame visual scripting aligned to key buyer triggers." },
      { number: "02", title: "Commercial & product shoot", description: "Studio lighting, macro product shots, and founder interviews." },
      { number: "03", title: "Motion & UI animation", description: "Crisp kinetic typography and product interface walkthroughs." },
      { number: "04", title: "Sound design & mix", description: "Custom pacing, voiceover mastering, and tactile audio cues." },
      { number: "05", title: "Multi-aspect exports", description: "16:9 web heroes, 1:1 feeds, and 9:16 vertical ad cuts." },
      { number: "06", title: "Thumbnail & hook variants", description: "Multiple opening frames engineered for higher retention." },
    ],
    processSteps: [
      { step: "1", title: "Script & lookbook", description: "Lock narrative, visual mood, and shot list." },
      { step: "2", title: "Shoot / animate", description: "Capture studio footage or animate vector/UI scenes." },
      { step: "3", title: "Sound & color grade", description: "Polish pacing, audio design, and brand color grading." },
      { step: "4", title: "Multi-format delivery", description: "Export web-compressed MP4s and ad-ready aspect ratios." },
    ],
    monthlyMetrics: standardMetrics,
    industriesServed: ["SaaS & Tech", "D2C Retail", "Real Estate", "Hospitality"],
    faqs: [
      { question: "Can you animate our software UI without a physical shoot?", answer: "Yes — our motion team produces sleek product trailers directly from Figma designs and screen captures." },
    ],
    seoTitle: "Video Production & Motion Graphics | NextStep",
    seoDescription: "Launch films, commercial shoots, and motion graphics by NextStep.",
    isFeatured: false,
    status: "published",
    sortOrder: 9,
  },
  {
    id: "svc-crm-dashboards",
    categoryId: "cat-crm",
    slug: "crm-admin-dashboards",
    title: "CRM, Admin Panels & Dashboards",
    tagline: "Custom operational software tailored to how your business actually runs.",
    shortDescription:
      "Bespoke admin panels, client portals, CRM pipelines, and live KPI dashboards engineered without rigid SaaS bloat.",
    heroBadge: "Business Software",
    imageUrl: "/images/work-fintech.webp",
    problemTitle: "The Problem",
    problemDescription:
      "Disconnected spreadsheets and overpriced enterprise CRMs slow down sales teams and hide where deals stall.",
    whatItIs:
      "Clean, fast internal tools — custom CRM workspaces, zero-code CMS consoles, role-based portals, and real-time operational dashboards built around your exact workflow.",
    timelineExpectation:
      "Core custom portals and CRM modules ship in 3–6 weeks with iterative rollouts.",
    deliverables: [
      { number: "01", title: "Workflow & schema design", description: "Relational database architecture matching your real operations." },
      { number: "02", title: "Role-based access control", description: "Granular permissions for admins, managers, editors, and clients." },
      { number: "03", title: "Pipeline & lead automation", description: "Auto-capture web, WhatsApp, and ad leads with status tracking." },
      { number: "04", title: "Executive KPI dashboards", description: "Real-time revenue, conversion, and team velocity views." },
      { number: "05", title: "CSV & API integrations", description: "Clean exports, webhook syncs, and payment/email connectors." },
      { number: "06", title: "Zero-code team training", description: "Playbooks and documentation so non-technical staff run everything smoothly." },
    ],
    processSteps: [
      { step: "1", title: "Ops discovery", description: "Audit existing spreadsheets, tools, and bottlenecks." },
      { step: "2", title: "Data & UI blueprint", description: "Design tables, roles, and intuitive dashboard flows." },
      { step: "3", title: "Engineering sprints", description: "Build secure APIs, auth, and responsive admin interfaces." },
      { step: "4", title: "Launch & handover", description: "Migrate existing records and onboard your team." },
    ],
    monthlyMetrics: standardMetrics,
    industriesServed: ["B2B Services", "Real Estate", "Healthcare Networks", "Education", "Logistics"],
    faqs: [
      { question: "Do we pay per-seat SaaS fees forever?", answer: "No — you own the custom platform and database without per-user license bloat." },
    ],
    seoTitle: "CRM & Custom Dashboard Development | NextStep",
    seoDescription: "Custom admin panels, CRM workflows, and client portals by NextStep.",
    isFeatured: false,
    status: "published",
    sortOrder: 10,
  },
];

export const DEFAULT_PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  { id: "pcat-web", slug: "websites", name: "Websites", sortOrder: 1 },
  { id: "pcat-brand", slug: "brand-identity", name: "Brand Identity", sortOrder: 2 },
  { id: "pcat-uiux", slug: "ui-ux", name: "UI/UX", sortOrder: 3 },
  { id: "pcat-growth", slug: "growth-campaigns", name: "Growth & Ads", sortOrder: 4 },
  { id: "pcat-ugc", slug: "ugc-videos", name: "UGC & Motion", sortOrder: 5 },
];

export const DEFAULT_PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "proj-velora",
    categoryId: "pcat-web",
    slug: "velora-cloud-platform",
    title: "Velora Cloud Infrastructure",
    clientName: "Velora Systems",
    summary:
      "Complete brand repositioning, high-speed Next.js marketing platform, interactive pricing calculator, and technical SEO architecture for an enterprise cloud observability startup.",
    deliverables: ["Brand Refresh", "Next.js Website", "Technical SEO", "Interactive Docs"],
    metricsHighlight: "3.1x qualified demo requests within 90 days of launch",
    images: ["/images/work-saas.webp", "/images/work-fintech.webp"],
    videoUrl: "/videos/hero-signal-loop.mp4",
    testimonialQuote:
      "NextStep rebuilt our entire digital presence in four weeks. Our demo conversion rate jumped immediately and our marketing team edits pages daily without touching code.",
    testimonialAuthor: "Rohan Deshmukh",
    testimonialRole: "VP Growth, Velora Systems",
    liveUrl: "https://nextstep.agency",
    isFeatured: true,
    status: "published",
    sortOrder: 1,
  },
  {
    id: "proj-kaveri",
    categoryId: "pcat-brand",
    slug: "kaveri-botanicals-rebrand",
    title: "Kaveri Botanicals",
    clientName: "Kaveri Naturals",
    summary:
      "Packaging system, visual identity overhaul, and D2C storefront UX built to stand out on retail shelves and scale Meta acquisition.",
    deliverables: ["Logo & Identity", "Packaging System", "Shopify Storefront", "Launch Creatives"],
    metricsHighlight: "42% higher repeat checkout rate post-rebrand",
    images: ["/images/work-brand.webp", "/images/work-d2c.webp"],
    videoUrl: null,
    testimonialQuote:
      "From dielines to our storefront launch and Instagram hooks, having one NextStep team handle everything saved us months of back-and-forth.",
    testimonialAuthor: "Ananya Nair",
    testimonialRole: "Founder, Kaveri Naturals",
    liveUrl: "https://nextstep.agency",
    isFeatured: true,
    status: "published",
    sortOrder: 2,
  },
  {
    id: "proj-arcline",
    categoryId: "pcat-uiux",
    slug: "arcline-fintech-cockpit",
    title: "Arcline Treasury OS",
    clientName: "Arcline Financial",
    summary:
      "Design system, interactive treasury dashboard UI/UX, and product launch trailer transforming dense B2B financial workflows into a crisp executive cockpit.",
    deliverables: ["Design System", "Product UI/UX", "Motion Trailer", "Marketing Site"],
    metricsHighlight: "Reduced onboarding time from 4 days to 35 minutes",
    images: ["/images/work-fintech.webp", "/images/work-saas.webp"],
    videoUrl: "/videos/work-reel-loop.mp4",
    testimonialQuote:
      "The clarity of the interface became our biggest sales weapon in enterprise demos.",
    testimonialAuthor: "Siddharth Rao",
    testimonialRole: "Co-Founder, Arcline Financial",
    liveUrl: "https://nextstep.agency",
    isFeatured: true,
    status: "published",
    sortOrder: 3,
  },
  {
    id: "proj-solis",
    categoryId: "pcat-growth",
    slug: "solis-dental-clinics",
    title: "Solis Aesthetics & Dental",
    clientName: "Solis Clinics (4 Locations)",
    summary:
      "Hyperlocal SEO, Google Maps dominance, Google Search ads, and WhatsApp booking automation across four urban clinics.",
    deliverables: ["Local SEO", "Google Ads", "WhatsApp Booking Bot", "Landing Pages"],
    metricsHighlight: "64% lower cost per booked consultation across 4 clinics",
    images: ["/images/work-d2c.webp", "/images/work-brand.webp"],
    videoUrl: null,
    testimonialQuote:
      "For the first time, our marketing agency connected ad spend directly to actual chair bookings in our CRM.",
    testimonialAuthor: "Dr. Meera Krishnan",
    testimonialRole: "Medical Director, Solis Clinics",
    liveUrl: "https://nextstep.agency",
    isFeatured: true,
    status: "published",
    sortOrder: 4,
  },
  {
    id: "proj-orbit",
    categoryId: "pcat-ugc",
    slug: "orbit-activewear-launch",
    title: "Orbit Activewear Launch",
    clientName: "Orbit Apparel",
    summary:
      "Creator casting, 24 hook-tested UGC reels, and Meta Ads scaling engine driving profitable new-customer acquisition.",
    deliverables: ["UGC Production", "Meta Ads", "Creator Management", "CRO Audit"],
    metricsHighlight: "2.8x blended MER across launch quarter",
    images: ["/images/work-d2c.webp", "/images/work-brand.webp"],
    videoUrl: null,
    testimonialQuote:
      "Their weekly creative testing turned paid social from guesswork into our most predictable growth channel.",
    testimonialAuthor: "Kabir Malhotra",
    testimonialRole: "Head of D2C, Orbit Apparel",
    liveUrl: "https://nextstep.agency",
    isFeatured: false,
    status: "published",
    sortOrder: 5,
  },
];

export const DEFAULT_TEAM_MEMBERS: TeamMember[] = [
  {
    id: "tm-aarav",
    name: "Aarav Menon",
    role: "Founder & Growth Architect",
    bio: "Obsessed with turning fragmented marketing budgets into unified, measurable revenue systems.",
    hoverSticker: "Systems > Hacks",
    photoUrl: "/images/team-1.webp",
    isFounder: true,
    linkedinUrl: "https://linkedin.com",
    status: "published",
    sortOrder: 1,
  },
  {
    id: "tm-divya",
    name: "Divya Kulkarni",
    role: "Co-Founder & Creative Director",
    bio: "Leads brand systems, motion direction, and conversion-focused visual storytelling.",
    hoverSticker: "Details make the brand",
    photoUrl: "/images/team-2.webp",
    isFounder: true,
    linkedinUrl: "https://linkedin.com",
    status: "published",
    sortOrder: 2,
  },
  {
    id: "tm-karthik",
    name: "Karthik Subramanian",
    role: "Head of Engineering",
    bio: "Architects sub-second Next.js platforms, custom CRMs, and scalable CMS workflows.",
    hoverSticker: "Zero layout shift",
    photoUrl: "/images/team-3.webp",
    isFounder: false,
    linkedinUrl: "https://linkedin.com",
    status: "published",
    sortOrder: 3,
  },
  {
    id: "tm-sneha",
    name: "Sneha Verma",
    role: "Technical SEO Lead",
    bio: "Maps buyer search intent, schema entities, and AI-search visibility frameworks.",
    hoverSticker: "Page 1 is just step one",
    photoUrl: "/images/team-4.webp",
    isFounder: false,
    linkedinUrl: "https://linkedin.com",
    status: "published",
    sortOrder: 4,
  },
  {
    id: "tm-dev",
    name: "Devansh Joshi",
    role: "Performance Marketing Lead",
    bio: "Scales Google and Meta budgets with strict unit-economics and CRM attribution.",
    hoverSticker: "Data over guesswork",
    photoUrl: "/images/team-5.webp",
    isFounder: false,
    linkedinUrl: "https://linkedin.com",
    status: "published",
    sortOrder: 5,
  },
  {
    id: "tm-riya",
    name: "Riya Chatterjee",
    role: "Senior UI/UX Designer",
    bio: "Crafts tactile interfaces, design tokens, and high-converting SaaS & D2C journeys.",
    hoverSticker: "Pixels with purpose",
    photoUrl: "/images/team-6.webp",
    isFounder: false,
    linkedinUrl: "https://linkedin.com",
    status: "published",
    sortOrder: 6,
  },
  {
    id: "tm-arjun",
    name: "Arjun Shetty",
    role: "Motion & Video Lead",
    bio: "Directs launch trailers, kinetic typography, and hook-tested short-form reels.",
    hoverSticker: "Hook in 1.5 seconds",
    photoUrl: "/images/team-1.webp",
    isFounder: false,
    linkedinUrl: "https://linkedin.com",
    status: "published",
    sortOrder: 7,
  },
  {
    id: "tm-nisha",
    name: "Nisha Pillai",
    role: "Creator & Social Strategist",
    bio: "Turns founder insights and creator partnerships into inbound brand authority.",
    hoverSticker: "Story sells",
    photoUrl: "/images/team-2.webp",
    isFounder: false,
    linkedinUrl: "https://linkedin.com",
    status: "published",
    sortOrder: 8,
  },
];

export const DEFAULT_PRICING_PLANS: PricingPlan[] = [
  // Hourly Retainers
  {
    id: "plan-h-launch",
    billingType: "hourly",
    name: "Launch",
    subtitle: "For growing brands building a consistent digital presence",
    priceLabel: "₹210",
    pricePeriod: "per hour",
    billingNote: "₹45,000/month across ~214 studio hours, plus ad spend",
    badge: "",
    ctaLabel: "Start with Launch",
    ctaHref: "/contact?plan=Launch",
    features: [
      "2 core growth channels managed",
      "12 custom creatives per month",
      "Technical SEO & Maps baseline",
      "Monthly performance attribution report",
    ],
    isHighlighted: false,
    isVisible: true,
    sortOrder: 1,
  },
  {
    id: "plan-h-growth",
    billingType: "hourly",
    name: "Growth",
    subtitle: "For ambitious teams scaling pipeline across search, social & web",
    priceLabel: "₹440",
    pricePeriod: "per hour",
    billingNote: "₹95,000/month across ~216 studio hours, plus ad spend",
    badge: "Best value",
    ctaLabel: "Start with Growth",
    ctaHref: "/contact?plan=Growth",
    features: [
      "4 integrated channels + retargeting",
      "24 creatives incl. UGC & motion",
      "Full SEO & landing page sprint",
      "CRM & WhatsApp lead automation",
    ],
    isHighlighted: true,
    isVisible: true,
    sortOrder: 2,
  },
  {
    id: "plan-h-scale",
    billingType: "hourly",
    name: "Scale",
    subtitle: "For multi-location brands, funded startups & enterprise teams",
    priceLabel: "₹980+",
    pricePeriod: "per hour",
    billingNote: "From ₹2,10,000/month · custom multi-discipline squad",
    badge: "",
    ctaLabel: "Request a proposal",
    ctaHref: "/contact?plan=Scale",
    features: [
      "Dedicated NextStep pod (Design, Dev, Ads)",
      "Commercial video & motion production",
      "Custom web apps & admin portals",
      "Weekly executive strategy sprints",
    ],
    isHighlighted: false,
    isVisible: true,
    sortOrder: 3,
  },
  // Monthly Retainers
  {
    id: "plan-m-launch",
    billingType: "monthly",
    name: "Launch",
    subtitle: "For growing brands building a consistent digital presence",
    priceLabel: "₹45,000",
    pricePeriod: "per month",
    billingNote: "Billed monthly, zero lock-in, plus ad spend",
    badge: "",
    ctaLabel: "Start with Launch",
    ctaHref: "/contact?plan=Launch",
    features: [
      "2 core growth channels managed",
      "12 custom creatives per month",
      "Technical SEO & Maps baseline",
      "Monthly performance attribution report",
    ],
    isHighlighted: false,
    isVisible: true,
    sortOrder: 4,
  },
  {
    id: "plan-m-growth",
    billingType: "monthly",
    name: "Growth",
    subtitle: "For ambitious teams scaling pipeline across search, social & web",
    priceLabel: "₹95,000",
    pricePeriod: "per month",
    billingNote: "Billed monthly, zero lock-in, plus ad spend",
    badge: "Best value",
    ctaLabel: "Start with Growth",
    ctaHref: "/contact?plan=Growth",
    features: [
      "4 integrated channels + retargeting",
      "24 creatives incl. UGC & motion",
      "Full SEO & landing page sprint",
      "CRM & WhatsApp lead automation",
    ],
    isHighlighted: true,
    isVisible: true,
    sortOrder: 5,
  },
  {
    id: "plan-m-scale",
    billingType: "monthly",
    name: "Scale",
    subtitle: "For multi-location brands, funded startups & enterprise teams",
    priceLabel: "₹2.1L+",
    pricePeriod: "per month",
    billingNote: "Custom scoped monthly squad · full-stack ownership",
    badge: "",
    ctaLabel: "Request a proposal",
    ctaHref: "/contact?plan=Scale",
    features: [
      "Dedicated NextStep pod (Design, Dev, Ads)",
      "Commercial video & motion production",
      "Custom web apps & admin portals",
      "Weekly executive strategy sprints",
    ],
    isHighlighted: false,
    isVisible: true,
    sortOrder: 6,
  },
  // Bundles
  {
    id: "plan-b-launch-sprint",
    billingType: "bundle",
    name: "Brand + Web Sprint",
    subtitle: "Complete launch kit in 4 weeks — identity, website & zero-code CMS",
    priceLabel: "₹1,40,000",
    pricePeriod: "one-time sprint",
    billingNote: "Fixed-scope 4-week delivery with full source handover",
    badge: "Popular sprint",
    ctaLabel: "Book Sprint",
    ctaHref: "/contact?plan=Brand+Web+Sprint",
    features: [
      "Complete brand identity & guidelines",
      "5-page custom Next.js website",
      "Built-in zero-code admin CMS",
      "Technical SEO & analytics setup",
    ],
    isHighlighted: true,
    isVisible: true,
    sortOrder: 7,
  },
];

export const DEFAULT_INDUSTRIES: IndustryItem[] = [
  {
    id: "ind-saas",
    slug: "b2b-saas-and-tech",
    name: "B2B SaaS & Tech",
    headline: "Pipeline engineering for high-ACV software companies.",
    description:
      "We help SaaS founders turn complex technical products into sharp positioning, high-converting interactive websites, and inbound demo pipelines.",
    challenges: [
      "Long enterprise evaluation cycles with multiple stakeholders",
      "Product differentiation lost behind generic SaaS templates",
      "High Google Ads CPCs without dedicated comparison pages",
    ],
    solutions: [
      "Interactive product tours & conversion-focused Next.js sites",
      "High-intent BOFU SEO & competitor comparison hubs",
      "LinkedIn founder authority + retargeting sequences",
    ],
    seoTitle: "B2B SaaS & Tech Growth Marketing | NextStep",
    seoDescription: "Full-stack brand, web, SEO, and demand generation for B2B SaaS teams.",
    status: "published",
    sortOrder: 1,
  },
  {
    id: "ind-realestate",
    slug: "real-estate-and-developers",
    name: "Real Estate & Developers",
    headline: "Turn property ad clicks into qualified site visits.",
    description:
      "Dedicated project microsites, local search dominance, performance campaigns, and instant WhatsApp qualification built for residential and commercial developments.",
    challenges: [
      "High volume of unqualified broker or window-shopper leads",
      "Slow PDF brochures failing on mobile connections",
      "Delayed sales follow-up hurting site-visit conversions",
    ],
    solutions: [
      "Instant-loading interactive project landing pages",
      "Hyper-targeted Google & Meta lead scoring funnels",
      "Automated WhatsApp routing & CRM follow-ups",
    ],
    seoTitle: "Real Estate Digital Marketing Agency | NextStep",
    seoDescription: "High-converting microsites, ads, and CRM automation for real estate developers.",
    status: "published",
    sortOrder: 2,
  },
  {
    id: "ind-healthcare",
    slug: "healthcare-and-clinics",
    name: "Healthcare & Clinics",
    headline: "Ethical patient acquisition across search, Maps, and social.",
    description:
      "Build patient trust through clear treatment pages, Google Business Profile authority, and frictionless WhatsApp appointment booking.",
    challenges: [
      "Patients comparing clinic credibility and reviews before booking",
      "Poor local map visibility across nearby neighbourhoods",
      "Missed inbound calls and manual appointment scheduling",
    ],
    solutions: [
      "Local SEO & multi-location Google Maps optimisation",
      "Doctor-led educational reels and clear treatment explainers",
      "Automated appointment reminders and review loops",
    ],
    seoTitle: "Healthcare & Clinic Marketing Agency | NextStep",
    seoDescription: "Patient acquisition, local SEO, and booking automation for clinics.",
    status: "published",
    sortOrder: 3,
  },
  {
    id: "ind-d2c",
    slug: "d2c-and-ecommerce",
    name: "D2C & E-Commerce",
    headline: "Creative velocity and storefront UX built for profitable scale.",
    description:
      "Packaging, fast e-commerce experiences, creator UGC testing, and retention flows that lift both first-order ROAS and repeat LTV.",
    challenges: [
      "Rising Meta CPMs and rapid ad creative fatigue",
      "Leaky mobile product pages lowering add-to-cart rate",
      "Heavy reliance on discounting for repeat purchases",
    ],
    solutions: [
      "Weekly UGC + static hook testing pipelines",
      "Speed-optimised storefronts with bundle & social proof UX",
      "WhatsApp & email post-purchase retention automations",
    ],
    seoTitle: "D2C & E-Commerce Growth Studio | NextStep",
    seoDescription: "Packaging, storefronts, UGC, and Meta scaling for modern D2C brands.",
    status: "published",
    sortOrder: 4,
  },
  {
    id: "ind-interiors",
    slug: "interior-design-and-architecture",
    name: "Interior Design & Architecture",
    headline: "Showcase portfolio craft and attract high-ticket residential briefs.",
    description:
      "Editorial portfolio websites, visual case studies, and local search capture built for design-led studios.",
    challenges: [
      "Portfolio photos trapped only on Instagram feeds",
      "Enquiries asking only for square-foot rates without project context",
    ],
    solutions: [
      "Editorial case-study websites pre-qualifying project budgets",
      "High-intent local search pages for turnkey interior briefs",
    ],
    seoTitle: "Marketing for Interior Designers & Architects | NextStep",
    seoDescription: "Editorial portfolios and lead generation for architecture & interior studios.",
    status: "published",
    sortOrder: 5,
  },
  {
    id: "ind-hospitality",
    slug: "hospitality-and-restaurants",
    name: "Hospitality & Restaurants",
    headline: "Fill tables and direct bookings across local search and reels.",
    description:
      "Visual storytelling, local Maps dominance, and direct reservation funnels reducing third-party aggregator dependency.",
    challenges: [
      "High commission leakage on delivery & booking apps",
      "Inconsistent footfall on weekday evenings",
    ],
    solutions: [
      "Hyperlocal Maps + neighbourhood discovery campaigns",
      "Short-form culinary reels and direct table booking UX",
    ],
    seoTitle: "Hospitality & Restaurant Growth Marketing | NextStep",
    seoDescription: "Local discovery, video reels, and direct booking systems for hospitality.",
    status: "published",
    sortOrder: 6,
  },
];

export const DEFAULT_LOCATIONS: LocationItem[] = [
  {
    id: "loc-bengaluru",
    slug: "bengaluru",
    city: "Bengaluru",
    regionGroup: "India",
    headline: "Digital Growth Studio in Bengaluru",
    description:
      "Headquartered in Indiranagar, NextStep partners with Bengaluru startups, D2C brands, clinics, and real estate leaders to unify brand, engineering, and acquisition.",
    highlights: ["Indiranagar Studio HQ", "On-site production crew", "Full-stack tech & growth pods"],
    seoTitle: "Digital Marketing & Web Agency in Bengaluru | NextStep",
    seoDescription: "NextStep Bengaluru — brand design, Next.js websites, SEO, and paid ads.",
    status: "published",
    sortOrder: 1,
  },
  {
    id: "loc-mumbai",
    slug: "mumbai",
    city: "Mumbai",
    regionGroup: "India",
    headline: "Brand & Performance Partner for Mumbai",
    description:
      "Serving D2C founders, financial brands, and consumer enterprises across Mumbai with rapid creative production and revenue-linked campaigns.",
    highlights: ["Creator & studio network", "Enterprise CRO & web", "Performance scaling"],
    seoTitle: "Digital Agency in Mumbai | NextStep",
    seoDescription: "Creative, web engineering, SEO, and performance marketing in Mumbai.",
    status: "published",
    sortOrder: 2,
  },
  {
    id: "loc-delhi-ncr",
    slug: "delhi-ncr",
    city: "Delhi NCR",
    regionGroup: "India",
    headline: "Full-Stack Growth Partner in Delhi NCR",
    description:
      "Helping Gurugram SaaS teams, Noida enterprises, and Delhi retail brands turn scattered channels into one unified pipeline.",
    highlights: ["B2B & SaaS demand gen", "Enterprise SEO", "Multi-channel attribution"],
    seoTitle: "Digital Agency in Delhi NCR | NextStep",
    seoDescription: "SEO, paid ads, and custom web platforms for Delhi NCR & Gurugram brands.",
    status: "published",
    sortOrder: 3,
  },
  {
    id: "loc-hyderabad",
    slug: "hyderabad",
    city: "Hyderabad",
    regionGroup: "India",
    headline: "Digital Engineering & Marketing for Hyderabad",
    description:
      "Supporting Hyderabad healthcare networks, real estate developers, and tech companies with high-speed digital ecosystems.",
    highlights: ["Healthcare & real estate growth", "Technical SEO", "WhatsApp CRM flows"],
    seoTitle: "Digital Agency in Hyderabad | NextStep",
    seoDescription: "Web development, SEO, and performance marketing in Hyderabad.",
    status: "published",
    sortOrder: 4,
  },
  {
    id: "loc-dubai",
    slug: "dubai",
    city: "Dubai",
    regionGroup: "UAE",
    headline: "Cross-Border Digital Studio for Dubai & UAE",
    description:
      "Delivering luxury web experiences, bilingual campaign architecture, and lead generation for Dubai real estate, hospitality, and SaaS teams.",
    highlights: ["Luxury web & UI/UX craft", "Real estate & hospitality funnels", "Dedicated remote pods"],
    seoTitle: "Digital Agency in Dubai | NextStep",
    seoDescription: "High-craft web engineering, branding, and performance marketing for Dubai.",
    status: "published",
    sortOrder: 5,
  },
  {
    id: "loc-singapore",
    slug: "singapore",
    city: "Singapore",
    regionGroup: "International",
    headline: "APAC Digital Growth Partner — Singapore",
    description:
      "Partnering with Singapore B2B tech and fintech teams on technical SEO, design systems, and global demand generation.",
    highlights: ["B2B SaaS & FinTech", "APAC search authority", "Design systems"],
    seoTitle: "Digital Agency in Singapore | NextStep",
    seoDescription: "Design systems, web engineering, and B2B growth for Singapore.",
    status: "published",
    sortOrder: 6,
  },
  {
    id: "loc-london",
    slug: "london",
    city: "London",
    regionGroup: "International",
    headline: "Design & Engineering Pods for London",
    description:
      "Fast-turnaround Next.js engineering, brand refreshes, and search growth supporting UK startups and service leaders.",
    highlights: ["UK timezone overlap", "Next.js & CMS engineering", "Conversion optimisation"],
    seoTitle: "Digital Agency for London | NextStep",
    seoDescription: "Brand, web engineering, and SEO growth systems for London brands.",
    status: "published",
    sortOrder: 7,
  },
];

export const DEFAULT_MEDIA_ASSETS: MediaAsset[] = [
  {
    id: "med-brand-logo",
    fileName: "nextstep-header.png",
    url: "/logo/nextstep-header.png",
    mimeType: "image/png",
    sizeBytes: 18400,
    folder: "brand",
    altText: "NextStep primary header wordmark logo",
    createdAt: "2026-12-01T09:00:00.000Z",
  },
  {
    id: "med-brand-og",
    fileName: "og-nextstep.png",
    url: "/images/og-nextstep.png",
    mimeType: "image/png",
    sizeBytes: 42000,
    folder: "brand",
    altText: "NextStep OpenGraph social preview card",
    createdAt: "2026-12-01T09:05:00.000Z",
  },
  {
    id: "med-hero-video",
    fileName: "hero-signal-loop.mp4",
    url: "/videos/hero-signal-loop.mp4",
    mimeType: "video/mp4",
    sizeBytes: 375815,
    folder: "hero",
    altText: "NextStep ambient obsidian crimson kinetic background video loop",
    createdAt: "2026-12-04T02:00:00.000Z",
  },
  {
    id: "med-hero-poster",
    fileName: "hero-poster.webp",
    url: "/images/hero-poster.webp",
    mimeType: "image/webp",
    sizeBytes: 139436,
    folder: "hero",
    altText: "NextStep obsidian glass ribbons and red laser hero keyframe",
    createdAt: "2026-12-04T02:00:00.000Z",
  },
  {
    id: "med-studio-craft",
    fileName: "studio-craft.webp",
    url: "/images/studio-craft.webp",
    mimeType: "image/webp",
    sizeBytes: 59800,
    folder: "brand",
    altText: "NextStep architectural obsidian studio horizon space",
    createdAt: "2026-12-04T02:00:00.000Z",
  },
  {
    id: "med-process-bg",
    fileName: "process-bg.webp",
    url: "/images/process-bg.webp",
    mimeType: "image/webp",
    sizeBytes: 41822,
    folder: "brand",
    altText: "Precision anodized aluminum seam lighting macro texture",
    createdAt: "2026-12-04T02:00:00.000Z",
  },
  {
    id: "med-1",
    fileName: "work-saas.webp",
    url: "/images/work-saas.webp",
    mimeType: "image/webp",
    sizeBytes: 36934,
    folder: "portfolio",
    altText: "Velora Cloud SaaS platform interface mockup",
    createdAt: "2026-11-15T10:00:00.000Z",
  },
  {
    id: "med-2",
    fileName: "work-fintech.webp",
    url: "/images/work-fintech.webp",
    mimeType: "image/webp",
    sizeBytes: 93040,
    folder: "portfolio",
    altText: "Arcline Treasury OS dashboard interface",
    createdAt: "2026-11-16T10:00:00.000Z",
  },
  {
    id: "med-3",
    fileName: "work-brand.webp",
    url: "/images/work-brand.webp",
    mimeType: "image/webp",
    sizeBytes: 147874,
    folder: "portfolio",
    altText: "Kaveri Botanicals brand packaging presentation",
    createdAt: "2026-11-17T10:00:00.000Z",
  },
  {
    id: "med-4",
    fileName: "work-d2c.webp",
    url: "/images/work-d2c.webp",
    mimeType: "image/webp",
    sizeBytes: 18668,
    folder: "portfolio",
    altText: "D2C growth funnel and mobile storefront visual",
    createdAt: "2026-11-18T10:00:00.000Z",
  },
  {
    id: "med-5",
    fileName: "team-1.webp",
    url: "/images/team-1.webp",
    mimeType: "image/webp",
    sizeBytes: 51352,
    folder: "team",
    altText: "NextStep team studio portrait 1",
    createdAt: "2026-11-19T10:00:00.000Z",
  },
  {
    id: "med-6",
    fileName: "team-2.webp",
    url: "/images/team-2.webp",
    mimeType: "image/webp",
    sizeBytes: 21556,
    folder: "team",
    altText: "NextStep team studio portrait 2",
    createdAt: "2026-11-19T10:05:00.000Z",
  },
];

export const DEFAULT_SEO_ENTRIES: SeoEntry[] = [
  {
    path: "/",
    title: "NextStep — Unified Digital Growth & Brand Engineering Agency",
    description:
      "Brand identity, high-speed Next.js websites, SEO, paid acquisition, and CRM automation under one accountable team.",
    ogImage: "/images/og-nextstep.png",
    canonicalUrl: "/",
    robots: "index, follow",
    structuredData: JSON.stringify(
      {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "NextStep Digital Agency",
        url: "https://nextstep.agency",
      },
      null,
      2
    ),
    updatedAt: "2026-12-01T10:00:00.000Z",
  },
  {
    path: "/about",
    title: "About NextStep — One Team, Full Accountability",
    description:
      "Why we built NextStep to replace fragmented multi-agency workflows with one cohesive growth studio.",
    ogImage: "/images/og-nextstep.png",
    canonicalUrl: "/about",
    robots: "index, follow",
    structuredData: "",
    updatedAt: "2026-12-01T10:00:00.000Z",
  },
  {
    path: "/services",
    title: "Services — 7 Disciplines Under One Roof | NextStep",
    description:
      "Explore NextStep services across Brand & Design, Web & AI, SEO, Paid Ads, Content, UGC, and CRM Software.",
    ogImage: "/images/og-nextstep.png",
    canonicalUrl: "/services",
    robots: "index, follow",
    structuredData: "",
    updatedAt: "2026-12-01T10:00:00.000Z",
  },
  {
    path: "/work",
    title: "Work & Case Studies | NextStep Digital Agency",
    description:
      "Websites, brand systems, UI/UX cockpits, and performance growth campaigns built for ambitious brands.",
    ogImage: "/images/og-nextstep.png",
    canonicalUrl: "/work",
    robots: "index, follow",
    structuredData: "",
    updatedAt: "2026-12-01T10:00:00.000Z",
  },
  {
    path: "/team",
    title: "Team — The Minds Behind NextStep",
    description: "Meet the strategists, designers, engineers, and growth leads at NextStep.",
    ogImage: "/images/og-nextstep.png",
    canonicalUrl: "/team",
    robots: "index, follow",
    structuredData: "",
    updatedAt: "2026-12-01T10:00:00.000Z",
  },
];
