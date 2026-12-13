export type AdminRole = "super_admin" | "admin" | "editor" | "viewer";

export type PublishStatus = "draft" | "published";

export type LeadStatus =
  | "New"
  | "Contacted"
  | "Qualified"
  | "Closed"
  | "Not Interested";

export interface AdminUser {
  id: string;
  email: string;
  fullName: string;
  role: AdminRole;
  isActive: boolean;
  createdAt: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  platform: string;
  url: string;
}

export interface SiteConfigData {
  brand: {
    agencyName: string;
    tagline: string;
    logoUrl: string;
    accentColor: string;
    backgroundColor: string;
    fontPrimary: string;
    fontEditorial: string;
  };
  contact: {
    email: string;
    phone: string;
    address: string;
    workingHours: string;
    replySlaText: string;
  };
  navigation: {
    items: NavItem[];
    loginLabel: string;
    ctaLabel: string;
    ctaHref: string;
    megaMenuTitle: string;
    megaMenuSubtitle: string;
  };
  leadModal: {
    enabled: boolean;
    autoOpenDelayMs: number;
    badgeText: string;
    heading: string;
    subheading: string;
    submitLabel: string;
    privacyText: string;
  };
  announcementBar: {
    enabled: boolean;
    text: string;
    ctaLabel: string;
    ctaHref: string;
  };
  footer: {
    newsletterTitle: string;
    newsletterSubtitle: string;
    copyrightText: string;
    watermarkText: string;
    socialLinks: SocialLink[];
  };
  seoDefaults: {
    siteTitleSuffix: string;
    defaultDescription: string;
    defaultOgImage: string;
    googleAnalyticsId: string;
    metaPixelId: string;
  };
  maintenanceMode: {
    enabled: boolean;
    title: string;
    message: string;
  };
}

export interface TimelineMilestone {
  id: string;
  title: string;
  caption: string;
  position: "top" | "bottom";
  highlight?: boolean;
}

export interface CorePillar {
  letter: string;
  number: string;
  title: string;
  description: string;
}

export interface TrustedBrandItem {
  id: string;
  name: string;
  logoUrl?: string;
}

export interface HomepageData {
  hero: {
    badge: string;
    headline: string;
    headlineAccent: string;
    subheadline: string;
    ctaLabel: string;
    ctaHref: string;
    backgroundVideoUrl: string;
    backgroundImageUrl: string;
  };
  trustedBrandsLabel?: string;
  trustedBrands?: TrustedBrandItem[];
  tickerItems?: string[];
  stuckSection?: {
    eyebrow: string;
    headline: string;
    headlineAccent: string;
    problemBody: string;
    solutionBody: string;
    leftCardTitle: string;
    leftCardItems: string[];
    rightCardTitle: string;
    rightLoopSteps: string[];
  };
  servicesMosaic: {
    title: string;
    subtitle: string;
    tiles: { title: string; category: string }[];
  };
  launchTimeline: {
    badge: string;
    headline: string;
    description: string;
    ctaLabel?: string;
    ctaHref?: string;
    milestones: TimelineMilestone[];
  };
  pricingSection: {
    headline: string;
    description: string;
    bundleNotice: string;
  };
  coreSection: {
    eyebrow: string;
    headline: string;
    pillars: CorePillar[];
  };
  bottomCta: {
    headline: string;
    subheadline: string;
    ctaLabel: string;
    ctaHref: string;
  };
}

export interface AboutPageData {
  hero: {
    wordmark: string;
    cardTitle: string;
    cardSubtitle: string;
  };
  stats: { value: string; label: string }[];
  storyHeading: string;
  chronicle?: {
    eyebrow: string;
    lead: string;
    paragraphs: string[];
    closing: string;
  };
  corePillars?: {
    eyebrow: string;
    headline: string;
    items: { number: string; title: string; description: string }[];
  };
  rulebook?: {
    eyebrow: string;
    headline: string;
    rules: { code: string; title: string; description: string }[];
  };
  chapters: {
    chapter: string;
    title: string;
    description: string;
    metric: string;
    metricCaption: string;
  }[];
  comparison: {
    headline: string;
    leftTab: string;
    rightTab: string;
    fragmentedAgencies: { name: string; problem: string }[];
    fragmentedCenterNote: string;
    unifiedPoints: { title: string; detail: string }[];
  };
  milestones: {
    year: string;
    title: string;
    subtitle: string;
    description: string;
  }[];
  commitments: {
    eyebrow: string;
    headline: string;
    items: { title: string; description: string }[];
    channels: string[];
  };
  impactBento: {
    headline: string;
    subheadline: string;
    cards: { number: string; title: string; description: string }[];
  };
  founderStatement: {
    eyebrow: string;
    quote: string;
    highlightPhrase: string;
    attribution: string;
  };
  bottomCta: {
    headline: string;
    subheadline: string;
    ctaLabel: string;
    ctaHref: string;
  };
}

export interface TeamPageData {
  heroWordmark: string;
  heroTitle: string;
  heroSubtitle: string;
  foundersHeading: string;
  foundersSubtitle: string;
  teamHeading: string;
  teamSubtitle: string;
  hiringCard: {
    enabled: boolean;
    title: string;
    subtitle: string;
    ctaLabel: string;
    ctaHref: string;
  };
}

export interface LegalPageData {
  title: string;
  lastUpdated: string;
  sections: { heading: string; body: string }[];
}

export interface ContactStepItem {
  step: string;
  title: string;
  description: string;
}

export interface ContactFaqItem {
  number: string;
  question: string;
  answer: string;
}

export interface ContactPageData {
  hero: {
    headline: string;
    headlineAccent: string;
    subtitle: string;
    submitLabel: string;
    privacyNote: string;
    phonePrefix: string;
  };
  stepsSection: {
    badge: string;
    headline: string;
    headlineAccent: string;
    steps: ContactStepItem[];
  };
  faqSection: {
    badge: string;
    headline: string;
    headlineAccent: string;
    items: ContactFaqItem[];
    bottomPrompt: string;
    bottomCtaLabel: string;
    bottomCtaHref: string;
  };
}

export interface ServiceCategory {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  icon: string;
  sortOrder: number;
  isPublished: boolean;
}

export interface ServiceDeliverable {
  number: string;
  title: string;
  description: string;
}

export interface ServiceProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceMetric {
  number: string;
  label: string;
  bars: number[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ServiceItem {
  id: string;
  categoryId: string;
  categoryName?: string;
  slug: string;
  title: string;
  tagline: string;
  shortDescription: string;
  heroBadge: string;
  imageUrl: string | null;
  problemTitle: string;
  problemDescription: string;
  whatItIs: string;
  timelineExpectation: string;
  deliverables: ServiceDeliverable[];
  processSteps: ServiceProcessStep[];
  monthlyMetrics: ServiceMetric[];
  industriesServed: string[];
  faqs: FaqItem[];
  seoTitle: string;
  seoDescription: string;
  isFeatured: boolean;
  status: PublishStatus;
  sortOrder: number;
}

export interface PortfolioCategory {
  id: string;
  slug: string;
  name: string;
  sortOrder: number;
}

export interface PortfolioProject {
  id: string;
  categoryId: string;
  categoryName?: string;
  slug: string;
  title: string;
  clientName: string;
  summary: string;
  deliverables: string[];
  metricsHighlight: string;
  images: string[];
  videoUrl: string | null;
  testimonialQuote: string;
  testimonialAuthor: string;
  testimonialRole: string;
  liveUrl: string | null;
  isFeatured: boolean;
  status: PublishStatus;
  sortOrder: number;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  hoverSticker: string;
  photoUrl: string | null;
  isFounder: boolean;
  linkedinUrl: string | null;
  status: PublishStatus;
  sortOrder: number;
}

export type PricingBillingType =
  | "monthly"
  | "website"
  | "creative"
  | "videography"
  | "hourly"
  | "bundle";

export interface PricingPlan {
  id: string;
  billingType: PricingBillingType;
  name: string;
  subtitle: string;
  priceLabel: string;
  pricePeriod: string;
  billingNote: string;
  badge: string;
  ctaLabel: string;
  ctaHref: string;
  features: string[];
  isHighlighted: boolean;
  isVisible: boolean;
  sortOrder: number;
}

export interface IndustryItem {
  id: string;
  slug: string;
  name: string;
  headline: string;
  description: string;
  challenges: string[];
  solutions: string[];
  seoTitle: string;
  seoDescription: string;
  status: PublishStatus;
  sortOrder: number;
}

export interface SeoEntry {
  path: string;
  title: string;
  description: string;
  ogImage: string | null;
  canonicalUrl: string | null;
  robots: string;
  structuredData: string;
  updatedAt: string;
}

export interface MediaAsset {
  id: string;
  fileName: string;
  url: string;
  mimeType: string;
  sizeBytes: number;
  folder: string;
  altText: string;
  createdAt: string;
}

export interface LeadRecord {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  serviceInterest: string;
  message: string;
  source: string;
  status: LeadStatus;
  internalNotes: string;
  createdAt: string;
  updatedAt: string;
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  source: string;
  status: "active" | "unsubscribed";
  createdAt: string;
}

export interface CmsBackup {
  id: string;
  label: string;
  createdBy: string;
  createdAt: string;
  snapshot: Record<string, unknown>;
}

export interface DashboardOverview {
  totalLeads: number;
  newLeads: number;
  contactedLeads: number;
  qualifiedLeads: number;
  closedLeads: number;
  newsletterSubscribers: number;
  publishedServices: number;
  totalServices: number;
  publishedProjects: number;
  totalProjects: number;
  teamMembersCount: number;
  mediaCount: number;
  publishedBlogPosts?: number;
  totalBlogPosts?: number;
  hasUnpublishedSiteConfig: boolean;
  hasUnpublishedPages: string[];
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  contentMarkdown: string;
  coverImageUrl: string | null;
  coverImageAlt: string;
  category: string;
  tags: string[];
  authorName: string;
  authorRole: string;
  readingTimeMinutes: number;
  focusKeyword: string;
  seoTitle: string;
  seoDescription: string;
  canonicalUrl: string;
  ogImage: string | null;
  faqs: FaqItem[];
  isFeatured: boolean;
  status: PublishStatus;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
}
