import type {
  AboutPageData,
  BlogPost,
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
    tagline: "Design, websites, SEO & ads — built by one team.",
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
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
      { label: "Services", href: "/services" },
      { label: "Work", href: "/work" },
      { label: "Blog", href: "/blog" },
      { label: "Team", href: "/team" },
      { label: "Contact", href: "/contact" },
    ],
    loginLabel: "Login",
    ctaLabel: "Let's talk",
    ctaHref: "/contact",
    megaMenuTitle: "Everything you need to grow online",
    megaMenuSubtitle:
      "Design, technology, search, paid campaigns, and CRM workflows aligned by one Bengaluru studio for Indian and global businesses.",
  },
  leadModal: {
    enabled: true,
    autoOpenDelayMs: 6500,
    badgeText: "Start a conversation",
    heading: "Tell us what you want to build or grow.",
    subheading:
      "Whether you need a new business website, e-commerce store, Google SEO, or Meta/Google ad campaigns, we will share a clear, practical plan.",
    submitLabel: "Submit enquiry",
    privacyText: "By submitting, you agree to our Privacy Policy.",
  },
  announcementBar: {
    enabled: false,
    text: "Now booking website and growth sprints.",
    ctaLabel: "Book a call",
    ctaHref: "/contact",
  },
  footer: {
    newsletterTitle: "Practical digital updates, once in a while",
    newsletterSubtitle:
      "Clear insights on fast websites, Google rankings, local SEO, and lead generation from our Bengaluru team.",
    copyrightText: "© 2026 NextStep Digital Agency. Bengaluru, India.",
    watermarkText: "NEXTSTEP",
    socialLinks: [
      { platform: "Instagram", url: "https://www.instagram.com/nextstepblr?utm_source=ig_web_button_share_sheet&fqnt=ZDNlZDc0MzIxNw==" },
    ],
  },
  seoDefaults: {
    siteTitleSuffix: " | NextStep Digital Agency",
    defaultDescription:
      "NextStep is a Bengaluru-based digital studio building websites, e-commerce platforms, branding, SEO, paid ads, and CRM workflows for businesses in India and worldwide.",
    defaultOgImage: "/images/og-nextstep.png",
    googleAnalyticsId: "",
    metaPixelId: "",
  },
  maintenanceMode: {
    enabled: false,
    title: "NextStep Studio Update in Progress",
    message:
      "We are updating our digital studio showcase. Contact us at nextstepblr@gmail.com.",
  },
};

export const DEFAULT_HOMEPAGE: HomepageData = {
  hero: {
    badge: "Bengaluru Studio · Serving India & Global Clients",
    headline: "Websites, branding, and marketing —",
    headlineAccent: "built by one team.",
    subheadline:
      "We design clear brand identities, engineer fast websites, improve Google visibility, manage ad campaigns, and build CRM workflows — so you work with one reliable team instead of chasing separate freelancers.",
    ctaLabel: "See our services",
    ctaHref: "#services-mosaic",
    backgroundVideoUrl: "/videos/hero-signal-loop.mp4",
    backgroundImageUrl: "/images/hero-poster.webp",
  },
  servicesMosaic: {
    title: "Services Built to Connect",
    subtitle: "Branding, websites, SEO, paid ads, video, and software working under one plan",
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
      { title: "Business Websites", category: "Web & AI" },
      { title: "E-Commerce Stores", category: "Web & AI" },
      { title: "Landing Pages", category: "Web & AI" },
      { title: "Social Media Ads", category: "Marketing & Visibility" },
      { title: "Lead Generation", category: "Marketing & Visibility" },
      { title: "Product Visuals", category: "Content & Production" },
      { title: "Google Maps & Local SEO", category: "Marketing & Visibility" },
    ],
  },
  launchTimeline: {
    badge: "Complete Digital Workflow",
    headline: "How One Team Turns Visits Into Real Enquiries",
    description:
      "Launching a website is just step one. We connect fast website engineering, Google SEO, targeted ads, and WhatsApp/CRM follow-ups so your online presence works reliably every day.",
    milestones: [
      {
        id: "m1",
        title: "Clear Brand & Fast Mobile Website",
        caption:
          "Pages built cleanly for mobile and desktop users so customers immediately understand your offer, pricing, and trust signals.",
        position: "bottom",
      },
      {
        id: "m2",
        title: "Google Search & Local SEO Setup",
        caption:
          "Structured headings, fast loading, clean metadata, and location/service pages so buyers searching for your services find you organically.",
        position: "top",
      },
      {
        id: "m3",
        title: "Targeted Google & Meta Campaigns",
        caption:
          "Paid search and social ads directed to focused landing pages matched directly to what the buyer clicked for.",
        position: "bottom",
      },
      {
        id: "m4",
        title: "WhatsApp, Call & CRM Lead Tracking",
        caption:
          "Every form enquiry, call click, and campaign lead lands cleanly in your dashboard with zero manual spreadsheet mess.",
        position: "top",
        highlight: true,
      },
    ],
  },
  architectureFlow: {
    centerTopLabel: "Connected Channels",
    centerBottomLabel: "One Studio Desk",
    leftNodes: [
      "Web & E-Commerce",
      "SEO & Google Maps",
      "Google & Meta Ads",
      "Brand & UI/UX",
      "Content & Video",
      "CRM & Automation",
    ],
    customerSeeTitle: "What your customer sees",
    customerSeeQuery: "Clear offer, fast website, easy call or WhatsApp contact",
    customerSeeBrand: "Your Business Storefront",
    customerSeeRating: "Mobile Ready",
    youGetTitle: "What your business gets",
    youGetHeading: "One connected system",
    youGetItems: [
      "Every website enquiry saved cleanly",
      "Google SEO & ads running in sync",
      "Full ownership of code and domains",
    ],
  },
  pricingSection: {
    headline: "Straightforward plans for your stage",
    description:
      "Pick flexible hourly studio support, a monthly growth retainer, or a one-time Website + Brand launch sprint tailored to your requirements.",
    bundleNotice:
      "Need a custom scope for multiple websites, software, or regional campaigns? Share your brief and we'll send a clear quote.",
  },
  coreSection: {
    eyebrow: "How we work",
    headline: "Four straightforward standards we follow",
    pillars: [
      {
        letter: "01",
        number: "01",
        title: "Understand Before Designing",
        description:
          "Before picking fonts or running ads, we understand your customers, margins, city/global buyers, and what actually drives enquiries.",
      },
      {
        letter: "02",
        number: "02",
        title: "Speed & Clean Code First",
        description:
          "Every website is built cleanly for fast mobile loading — even on slower 4G connections — so visitors never bounce waiting for heavy animations.",
      },
      {
        letter: "03",
        number: "03",
        title: "Honest Updates, Plain English",
        description:
          "We share clear progress and straightforward numbers without hiding weak results behind complicated agency jargon.",
      },
      {
        letter: "04",
        number: "04",
        title: "100% Ownership Stays With You",
        description:
          "Your domain, hosting, ad accounts, design files, and website source code stay directly in your control.",
      },
    ],
  },
  aiSimulator: {
    badge: "Built for Google & AI Search",
    headline: "See how we plan different business goals",
    subheadline: "Select a common business requirement below to preview how NextStep structures websites, SEO, and lead capture.",
    ctaLabel: "Discuss your project",
    ctaHref: "/contact",
    questionsLabel: "Have questions?",
    questionsHref: "/contact#faq",
    entries: [
      {
        id: "ai-1",
        tabLabel: "E-Commerce Stores",
        categoryTag: "Web & Storefronts · Retail",
        question: "How do we make an online store easier to browse and buy from?",
        answer:
          "We organize product categories clearly, keep mobile product pages fast, simplify UPI/card checkout navigation, and structure product metadata so Google indexes every collection cleanly.",
        highlights: [
          "Fast mobile category & product filters",
          "Clean SEO titles & product structured schema",
          "Clear WhatsApp / support integration",
        ],
      },
      {
        id: "ai-2",
        tabLabel: "Real Estate & Projects",
        categoryTag: "Property Portals · Local SEO",
        question: "How can buyers trust our property layouts and book visits online?",
        answer:
          "Instead of slow PDF downloads, we build fast project pages showing location highlights, DTCP/approval badges clearly, plot/villa specs, and direct phone or WhatsApp enquiry buttons.",
        highlights: [
          "Approval badges & location highlights up front",
          "Fast-loading property project pages",
          "Direct call, WhatsApp & CRM lead routing",
        ],
      },
      {
        id: "ai-3",
        tabLabel: "B2B & Service Firms",
        categoryTag: "Web + Google Search",
        question: "What makes a service company website bring better enquiries?",
        answer:
          "Dedicated pages for each core service and city/market, clear proof of past work, fast load times, and a straightforward enquiry form that connects straight to your team.",
        highlights: [
          "Dedicated service & regional landing pages",
          "Structured schema for Google & AI search",
          "Fast enquiry flow without friction",
        ],
      },
      {
        id: "ai-4",
        tabLabel: "Custom Portals & Platforms",
        categoryTag: "Full-Stack Engineering",
        question: "Can NextStep build bilingual or multi-user web platforms?",
        answer:
          "Yes. Our engineering team builds custom dashboards, bilingual English/regional language portals, citizen platforms, and internal CRM tools tailored cleanly to your exact workflow.",
        highlights: [
          "Bilingual / multi-language frontend support",
          "Clean role-based admin panels & databases",
          "Reliable cloud hosting & performance tuning",
        ],
      },
    ],
  },
  bottomCta: {
    headline: "Have a website, brand, or marketing project in mind?",
    subheadline:
      "Tell us what you are planning — our Bengaluru studio will review your goals and get back within one business day.",
    ctaLabel: "Let's talk",
    ctaHref: "/contact",
  },
};

export const DEFAULT_ABOUT_PAGE: AboutPageData = {
  hero: {
    wordmark: "ABOUT",
    cardTitle: "One Bengaluru team instead of juggling five vendors.",
    cardSubtitle:
      "NextStep combines branding, website development, SEO, paid ads, content production, and custom CRM software so your digital channels pull in the same direction.",
  },
  stats: [
    { value: "1 Team", label: "Design, tech & marketing together" },
    { value: "7 Groups", label: "Digital services in one place" },
    { value: "100%", label: "Assets & code in your name" },
    { value: "Bengaluru", label: "India HQ, serving global clients" },
  ],
  storyHeading: "Why we built NextStep",
  chapters: [
    {
      chapter: "PROBLEM 01",
      title: "Businesses waste time managing separate agencies",
      description:
        "Most companies hire one freelancer for branding, another team for the website, someone else for SEO, and another agency for ads. When leads slow down, each vendor blames the other.",
      metric: "Multi-vendor",
      metricCaption: "Confusion, repeated briefs, and broken tracking",
    },
    {
      chapter: "PROBLEM 02",
      title: "Good design needs solid search & marketing behind it",
      description:
        "A clean website without clear copy, fast mobile performance, or Google visibility won't convert visitors on its own. Marketing works best when developers and marketers work together from day one.",
      metric: "Connected",
      metricCaption: "Brand, speed, SEO, and enquiry capture built together",
    },
    {
      chapter: "OUR APPROACH",
      title: "Designers, developers & growth marketers at one desk",
      description:
        "At NextStep in Bengaluru, the people building your website sit right next to the team handling branding, search visibility, and lead generation — making execution faster and simpler for Indian and international clients.",
      metric: "NextStep",
      metricCaption: "Clear scope, direct communication, full ownership",
    },
  ],
  comparison: {
    headline: "Separate freelancers vs. one accountable team.",
    leftTab: "Separate Vendors",
    rightTab: "NextStep Studio",
    fragmentedAgencies: [
      { name: "Logo Freelancer", problem: "Sends static files with no web design system" },
      { name: "Web Developer", problem: "Builds pages without SEO or tracking setup" },
      { name: "Social Agency", problem: "Posts content disconnected from real offers" },
      { name: "Ad Buyer", problem: "Blames the website when clicks don't convert" },
      { name: "Video Editor", problem: "Edits reels without knowing the ad objective" },
    ],
    fragmentedCenterNote: "No one owns the full picture",
    unifiedPoints: [
      {
        title: "One Point of Communication",
        detail:
          "You talk to one core team instead of coordinating calls and handoffs across five separate groups.",
      },
      {
        title: "Clean Enquiry & Tracking Setup",
        detail:
          "Websites, Google search data, and enquiry forms or WhatsApp links are wired cleanly together.",
      },
      {
        title: "Clear Weekly Shipping Rhythm",
        detail:
          "Direct weekly progress updates, transparent deliverables, and source code you completely control.",
      },
    ],
  },
  milestones: [
    {
      year: "Step 01",
      title: "UNDERSTAND THE BUSINESS",
      subtitle: "AUDIT & GOALS",
      description:
        "We look closely at what you sell, your current website, your buyers in India or overseas, and where leads are leaking.",
    },
    {
      year: "Step 02",
      title: "DESIGN & BUILD CLEARLY",
      subtitle: "BRAND & FAST WEB",
      description:
        "Design clear visuals and engineer mobile-fast pages that visitors can understand and navigate effortlessly.",
    },
    {
      year: "Step 03",
      title: "LAUNCH SEARCH & CAMPAIGNS",
      subtitle: "SEO, ADS & CONTENT",
      description:
        "Set up Google SEO structure, analytics, local visibility, and targeted campaigns tailored to real buyers.",
    },
    {
      year: "Step 04",
      title: "REFINE FROM REAL DATA",
      subtitle: "ONGOING IMPROVEMENT",
      description:
        "Track real enquiries, tighten landing page clarity, and continuously improve what drives results.",
    },
  ],
  commitments: {
    eyebrow: "What you can expect",
    headline: "Clear principles we follow on every project",
    items: [
      {
        title: "Plain-English communication",
        description:
          "No hiding behind agency buzzwords. We explain what we are building, why it matters, and what it costs clearly.",
      },
      {
        title: "Honest scope & transparent pricing",
        description:
          "You know your deliverables, timeline, and retainer scope clearly up front before work begins.",
      },
      {
        title: "No fake numbers or inflated reports",
        description:
          "We share straightforward analytics and focus on real enquiries and usable metrics rather than vanity numbers.",
      },
      {
        title: "You own 100% of your assets",
        description:
          "Domains, source code, design files, ad accounts, and customer data remain in your company's name.",
      },
    ],
    channels: ["Brand Design", "Websites", "Google SEO", "Paid Campaigns"],
  },
  impactBento: {
    headline: "Built for businesses in India and worldwide",
    subheadline:
      "Practical digital execution engineered from Bengaluru — easy to work with, fast to load, and built for real buyers.",
    cards: [
      {
        number: "01",
        title: "Clearer online first impression",
        description:
          "Buyers see a modern, fast, organized website that reflects the true quality of your product or service.",
      },
      {
        number: "02",
        title: "Better visibility on Google",
        description:
          "Clean page structure, technical SEO, and location/service pages help nearby and global buyers find you.",
      },
      {
        number: "03",
        title: "Direct WhatsApp, call & CRM leads",
        description:
          "Enquiry forms, WhatsApp links, and campaign tracking work together so every prospect reaches your team smoothly.",
      },
      {
        number: "04",
        title: "Admin-friendly edits anytime",
        description:
          "Update copy, team members, work samples, and SEO tags through your clean CMS without waiting on developers.",
      },
    ],
  },
  founderStatement: {
    eyebrow: "Our commitment",
    quote:
      "We started NextStep so business owners don't have to manage five disconnected agencies just to get a strong brand, fast website, and reliable leads.",
    highlightPhrase: "Everything works better together.",
    attribution: "NextStep Studio · Indiranagar, Bengaluru",
  },
  bottomCta: {
    headline: "Let's discuss what your business needs next",
    subheadline:
      "Share your website, brand idea, or growth goal — we reply directly within one business day.",
    ctaLabel: "Contact NextStep",
    ctaHref: "/contact",
  },
};

export const DEFAULT_TEAM_PAGE: TeamPageData = {
  heroWordmark: "TEAM",
  heroTitle: "The people building your project",
  heroSubtitle:
    "Designers, developers, strategists, and marketers collaborating from Bengaluru on your brand and website.",
  foundersHeading: "Leadership",
  foundersSubtitle: "Steering product quality, design clarity, and client delivery at NextStep.",
  teamHeading: "Our Core Team",
  teamSubtitle:
    "Meet the builders behind NextStep's websites, branding, search, and marketing campaigns.",
  hiringCard: {
    enabled: true,
    title: "WORK WITH US",
    subtitle: "We welcome skilled designers, engineers & marketers",
    ctaLabel: "Get in touch",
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
    headline: "Let's talk about",
    headlineAccent: "your project.",
    subtitle:
      "Need a business website, e-commerce store, Google SEO, or marketing support? Share a quick brief and our Bengaluru team will respond within one business day.",
    submitLabel: "Send project brief",
    privacyNote: "Zero spam. Direct reply within one business day.",
    phonePrefix: "+91",
  },
  stepsSection: {
    badge: "What happens next",
    headline: "From hello",
    headlineAccent: "to a clear plan.",
    steps: [
      {
        step: "STEP 01",
        title: "Direct reply within one business day",
        description:
          "Someone from our core team calls, emails, or messages you on WhatsApp to understand your goals.",
      },
      {
        step: "STEP 02",
        title: "Honest review of your current setup",
        description:
          "We review your existing website, Google search presence, speed, and lead capture flow.",
      },
      {
        step: "STEP 03",
        title: "Clear deliverables & pricing proposal",
        description:
          "You receive an easy-to-read scope, timeline, and budget breakdown before committing.",
      },
    ],
  },
  faqSection: {
    badge: "Read FAQ",
    headline: "Common",
    headlineAccent: "questions.",
    items: [
      {
        number: "01",
        question: "Which cities and countries do you work with?",
        answer:
          "Our studio is based in Indiranagar, Bengaluru. We work directly with businesses across Tamil Nadu, Karnataka, Maharashtra, Delhi NCR, and pan-India — as well as international clients in Dubai, Singapore, UK, US, and remote markets worldwide.",
      },
      {
        number: "02",
        question: "Can you build regional Indian language or multi-language websites?",
        answer:
          "Yes. We build fast English and bilingual/regional-language websites and web applications (such as Tamil, Hindi, Kannada, and international locales) tailored to your audience.",
      },
      {
        number: "03",
        question: "How is pricing structured for Indian and international clients?",
        answer:
          "You can choose flexible hourly studio support, monthly marketing/engineering retainers, or a fixed-price Website + Brand launch package depending on your goals and stage.",
      },
      {
        number: "04",
        question: "Can NextStep handle both the website and Google/Meta ads together?",
        answer:
          "Yes. Keeping design, development, SEO, and paid ads with one team prevents tracking leaks and speeds up updates whenever you want to test new offers.",
      },
      {
        number: "05",
        question: "What does your SEO work cover (on-page, technical, and off-page)?",
        answer:
          "We clean up page speed, mobile layout, clean heading hierarchy, XML sitemaps, schema markup (JSON-LD), Google Business Profile local authority, and shareable OpenGraph/citation signals.",
      },
      {
        number: "06",
        question: "Can we see live websites built for recent clients?",
        answer:
          "Yes — visit our Work page to explore live builds across e-commerce (velaash.in), real estate (yourchoiceproperties.in), and civic platforms (vizhitn.in).",
      },
      {
        number: "07",
        question: "Will I be able to edit text, images, and team members myself later?",
        answer:
          "Yes. Projects can include a clean password-protected admin CMS so your team can update copy, portfolio work, pricing, SEO tags, and team portraits anytime without writing code.",
      },
    ],
    bottomPrompt: "Have another question before sharing your brief?",
    bottomCtaLabel: "Write to us",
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
    id: "proj-velaash",
    categoryId: "pcat-web",
    slug: "velaash-ecommerce",
    title: "Velaash",
    clientName: "Velaash",
    summary:
      "Online shopping storefront for men's and women's clothing alongside traditional pooja and brass essentials, organized for easy everyday browsing on mobile and desktop.",
    deliverables: ["Website Design & Engineering", "E-Commerce Storefront UI", "SEO Structure"],
    metricsHighlight: "",
    images: ["/images/client-velaash.webp"],
    videoUrl: null,
    testimonialQuote: "",
    testimonialAuthor: "",
    testimonialRole: "",
    liveUrl: "https://velaash.in/",
    isFeatured: true,
    status: "published",
    sortOrder: 1,
  },
  {
    id: "proj-yourchoice",
    categoryId: "pcat-web",
    slug: "your-choice-properties",
    title: "Your Choice Properties",
    clientName: "Your Choice Properties",
    summary:
      "Real estate portal showcasing DTCP-approved residential plots, gated community layouts, and custom villas across Namakkal and Paramathi Velur with clear buyer enquiry flows.",
    deliverables: ["Property Website Build", "Local SEO Setup", "Enquiry Lead Capture"],
    metricsHighlight: "",
    images: ["/images/client-yourchoice.webp"],
    videoUrl: null,
    testimonialQuote: "",
    testimonialAuthor: "",
    testimonialRole: "",
    liveUrl: "https://yourchoiceproperties.in/",
    isFeatured: true,
    status: "published",
    sortOrder: 2,
  },
  {
    id: "proj-vizhitn",
    categoryId: "pcat-web",
    slug: "vizhitn-civic-platform",
    title: "VizhiTN",
    clientName: "VizhiTN",
    summary:
      "Bilingual Tamil and English civic web platform built for Tamil Nadu citizens to report civic issues, follow live local alerts, track complaints, and view official updates.",
    deliverables: ["Full-Stack Web Platform", "Bilingual English & Tamil UI", "Alert & Complaint Flow"],
    metricsHighlight: "",
    images: ["/images/client-vizhitn.webp"],
    videoUrl: null,
    testimonialQuote: "",
    testimonialAuthor: "",
    testimonialRole: "",
    liveUrl: "https://vizhitn.in/",
    isFeatured: true,
    status: "published",
    sortOrder: 3,
  },
];

export const DEFAULT_TEAM_MEMBERS: TeamMember[] = [];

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
    id: "med-client-velaash",
    fileName: "client-velaash.webp",
    url: "/images/client-velaash.webp",
    mimeType: "image/webp",
    sizeBytes: 94190,
    folder: "portfolio",
    altText: "Velaash e-commerce website showcase preview",
    createdAt: "2026-12-04T02:30:00.000Z",
  },
  {
    id: "med-client-yourchoice",
    fileName: "client-yourchoice.webp",
    url: "/images/client-yourchoice.webp",
    mimeType: "image/webp",
    sizeBytes: 102070,
    folder: "portfolio",
    altText: "Your Choice Properties real estate portal preview",
    createdAt: "2026-12-04T02:30:00.000Z",
  },
  {
    id: "med-client-vizhitn",
    fileName: "client-vizhitn.webp",
    url: "/images/client-vizhitn.webp",
    mimeType: "image/webp",
    sizeBytes: 120284,
    folder: "portfolio",
    altText: "VizhiTN Tamil Nadu civic reporting platform preview",
    createdAt: "2026-12-04T02:30:00.000Z",
  },
  {
    id: "med-1",
    fileName: "work-saas.webp",
    url: "/images/work-saas.webp",
    mimeType: "image/webp",
    sizeBytes: 36934,
    folder: "portfolio",
    altText: "SaaS & web analytics studio visual",
    createdAt: "2026-11-15T10:00:00.000Z",
  },
  {
    id: "med-2",
    fileName: "work-fintech.webp",
    url: "/images/work-fintech.webp",
    mimeType: "image/webp",
    sizeBytes: 93040,
    folder: "portfolio",
    altText: "Product dashboard and UI/UX dark theme visual",
    createdAt: "2026-11-16T10:00:00.000Z",
  },
  {
    id: "med-3",
    fileName: "work-brand.webp",
    url: "/images/work-brand.webp",
    mimeType: "image/webp",
    sizeBytes: 147874,
    folder: "portfolio",
    altText: "Brand identity and print collateral studio visual",
    createdAt: "2026-11-17T10:00:00.000Z",
  },
  {
    id: "med-4",
    fileName: "work-d2c.webp",
    url: "/images/work-d2c.webp",
    mimeType: "image/webp",
    sizeBytes: 18668,
    folder: "portfolio",
    altText: "Product photography and e-commerce lighting study",
    createdAt: "2026-11-18T10:00:00.000Z",
  },
];

export const DEFAULT_SEO_ENTRIES: SeoEntry[] = [
  {
    path: "/",
    title: "NextStep — Websites, Branding, SEO & Digital Marketing Studio | Bengaluru",
    description:
      "NextStep helps businesses in India and worldwide grow with clean brand identity, fast websites, technical & local SEO, paid ads, and CRM automation under one team.",
    ogImage: "/images/og-nextstep.png",
    canonicalUrl: "/",
    robots: "index, follow",
    structuredData: "",
    updatedAt: "2026-12-04T02:30:00.000Z",
  },
  {
    path: "/about",
    title: "About NextStep — Bengaluru Digital Studio Working Across India & Global Markets",
    description:
      "Learn how NextStep brings design, website engineering, SEO, paid campaigns, and CRM tools together under one transparent Bengaluru team.",
    ogImage: "/images/og-nextstep.png",
    canonicalUrl: "/about",
    robots: "index, follow",
    structuredData: "",
    updatedAt: "2026-12-04T02:30:00.000Z",
  },
  {
    path: "/services",
    title: "Services — Web Development, Branding, SEO, Paid Ads & CRM | NextStep",
    description:
      "Explore practical services across Brand & Design, Website Engineering, SEO & Google Maps, Google & Meta Ads, Video Content, and Custom CRM Systems.",
    ogImage: "/images/og-nextstep.png",
    canonicalUrl: "/services",
    robots: "index, follow",
    structuredData: "",
    updatedAt: "2026-12-04T02:30:00.000Z",
  },
  {
    path: "/work",
    title: "Client Work — Velaash, Your Choice Properties & VizhiTN | NextStep",
    description:
      "Explore live client websites and web platforms engineered by NextStep across e-commerce, real estate, and civic technology.",
    ogImage: "/images/og-nextstep.png",
    canonicalUrl: "/work",
    robots: "index, follow",
    structuredData: "",
    updatedAt: "2026-12-04T02:30:00.000Z",
  },
  {
    path: "/team",
    title: "Team — NextStep Digital Studio Bengaluru",
    description: "Meet the designers, engineers, and digital specialists behind NextStep.",
    ogImage: "/images/og-nextstep.png",
    canonicalUrl: "/team",
    robots: "index, follow",
    structuredData: "",
    updatedAt: "2026-12-04T02:30:00.000Z",
  },
  {
    path: "/blog",
    title: "Blog & Practical Digital Guides | NextStep Digital Agency",
    description:
      "Plain-English guides on website engineering, branding, technical & local SEO, paid advertising, and digital growth for Indian and global businesses.",
    ogImage: "/images/og-nextstep.png",
    canonicalUrl: "/blog",
    robots: "index, follow",
    structuredData: "",
    updatedAt: "2026-12-04T03:15:00.000Z",
  },
];

export const DEFAULT_BLOG_POSTS: BlogPost[] = [];
