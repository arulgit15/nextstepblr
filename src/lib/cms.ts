import crypto from "node:crypto";
import { getDb } from "@/lib/db/sqlite-db";
import type {
  AboutPageData,
  CmsBackup,
  ContactPageData,
  DashboardOverview,
  HomepageData,
  IndustryItem,
  LeadRecord,
  LeadStatus,
  LegalPageData,
  LocationItem,
  MediaAsset,
  NewsletterSubscriber,
  PortfolioCategory,
  PortfolioProject,
  PricingPlan,
  PublishStatus,
  SeoEntry,
  ServiceCategory,
  ServiceItem,
  SiteConfigData,
  TeamMember,
  TeamPageData,
} from "@/types/cms";

function safeParse<T>(json: string, fallback: T): T {
  try {
    return JSON.parse(json) as T;
  } catch {
    return fallback;
  }
}

// ============================================================================
// Site Config (Draft / Published)
// ============================================================================
export function getSiteConfig(options?: { draft?: boolean }): {
  data: SiteConfigData;
  hasUnpublishedChanges: boolean;
  updatedAt: string;
  publishedAt: string;
} {
  const db = getDb();
  const row = db
    .prepare(
      `SELECT published_data, draft_data, has_unpublished_changes, updated_at, published_at
       FROM site_config WHERE id = 'default'`
    )
    .get() as {
    published_data: string;
    draft_data: string;
    has_unpublished_changes: number;
    updated_at: string;
    published_at: string;
  };

  const data = options?.draft
    ? JSON.parse(row.draft_data)
    : JSON.parse(row.published_data);

  return {
    data,
    hasUnpublishedChanges: Boolean(row.has_unpublished_changes),
    updatedAt: row.updated_at,
    publishedAt: row.published_at,
  };
}

export function saveSiteConfig(data: SiteConfigData, publishNow = true) {
  const db = getDb();
  const now = new Date().toISOString();
  const json = JSON.stringify(data);
  if (publishNow) {
    db.prepare(
      `UPDATE site_config
       SET draft_data = ?, published_data = ?, has_unpublished_changes = 0, updated_at = ?, published_at = ?
       WHERE id = 'default'`
    ).run(json, json, now, now);
  } else {
    db.prepare(
      `UPDATE site_config
       SET draft_data = ?, has_unpublished_changes = 1, updated_at = ?
       WHERE id = 'default'`
    ).run(json, now);
  }
}

export function publishSiteConfig() {
  const db = getDb();
  const now = new Date().toISOString();
  db.prepare(
    `UPDATE site_config
     SET published_data = draft_data, has_unpublished_changes = 0, published_at = ?
     WHERE id = 'default'`
  ).run(now);
}

// ============================================================================
// CMS Pages (home, about, team, legal)
// ============================================================================
export function getCmsPage<T>(
  slug: string,
  options?: { draft?: boolean }
): {
  slug: string;
  title: string;
  data: T;
  hasUnpublishedChanges: boolean;
  status: PublishStatus;
  updatedAt: string;
  publishedAt: string;
} | null {
  const db = getDb();
  const row = db
    .prepare(
      `SELECT slug, title, published_data, draft_data, has_unpublished_changes, status, updated_at, published_at
       FROM cms_pages WHERE slug = ?`
    )
    .get(slug) as
    | {
        slug: string;
        title: string;
        published_data: string;
        draft_data: string;
        has_unpublished_changes: number;
        status: PublishStatus;
        updated_at: string;
        published_at: string;
      }
    | undefined;

  if (!row) return null;

  return {
    slug: row.slug,
    title: row.title,
    data: (options?.draft
      ? JSON.parse(row.draft_data)
      : JSON.parse(row.published_data)) as T,
    hasUnpublishedChanges: Boolean(row.has_unpublished_changes),
    status: row.status,
    updatedAt: row.updated_at,
    publishedAt: row.published_at,
  };
}

export function saveCmsPage<T>(slug: string, data: T, publishNow = true) {
  const db = getDb();
  const now = new Date().toISOString();
  const json = JSON.stringify(data);
  const title = slug.charAt(0).toUpperCase() + slug.slice(1) + " Page";
  if (publishNow) {
    db.prepare(
      `INSERT INTO cms_pages (slug, title, published_data, draft_data, has_unpublished_changes, status, updated_at, published_at)
       VALUES (?, ?, ?, ?, 0, 'published', ?, ?)
       ON CONFLICT(slug) DO UPDATE SET
         draft_data = excluded.draft_data,
         published_data = excluded.published_data,
         has_unpublished_changes = 0,
         status = 'published',
         updated_at = excluded.updated_at,
         published_at = excluded.published_at`
    ).run(slug, title, json, json, now, now);
  } else {
    db.prepare(
      `INSERT INTO cms_pages (slug, title, published_data, draft_data, has_unpublished_changes, status, updated_at, published_at)
       VALUES (?, ?, ?, ?, 1, 'published', ?, ?)
       ON CONFLICT(slug) DO UPDATE SET
         draft_data = excluded.draft_data,
         has_unpublished_changes = 1,
         updated_at = excluded.updated_at`
    ).run(slug, title, json, json, now, now);
  }
}

export function publishCmsPage(slug: string) {
  const db = getDb();
  const now = new Date().toISOString();
  db.prepare(
    `UPDATE cms_pages
     SET published_data = draft_data, has_unpublished_changes = 0, status = 'published', published_at = ?
     WHERE slug = ?`
  ).run(now, slug);
}

import { DEFAULT_CONTACT_PAGE } from "@/lib/default-seed";

export function getHomePage(draft = false) {
  return getCmsPage<HomepageData>("home", { draft })!;
}
export function getAboutPage(draft = false) {
  return getCmsPage<AboutPageData>("about", { draft })!;
}
export function getTeamPage(draft = false) {
  return getCmsPage<TeamPageData>("team", { draft })!;
}
export function getContactPage(draft = false) {
  const existing = getCmsPage<ContactPageData>("contact", { draft });
  if (existing) return existing;
  return {
    slug: "contact",
    title: "Contact Page",
    data: DEFAULT_CONTACT_PAGE,
    hasUnpublishedChanges: false,
    status: "published" as PublishStatus,
    updatedAt: new Date().toISOString(),
    publishedAt: new Date().toISOString(),
  };
}
export function getLegalPage(slug: string, draft = false) {
  return getCmsPage<LegalPageData>(slug, { draft });
}

// ============================================================================
// Service Categories & Services
// ============================================================================
export function listServiceCategories(includeHidden = false): ServiceCategory[] {
  const db = getDb();
  const sql = includeHidden
    ? `SELECT * FROM service_categories ORDER BY sort_order ASC`
    : `SELECT * FROM service_categories WHERE is_published = 1 ORDER BY sort_order ASC`;
  const rows = db.prepare(sql).all() as {
    id: string;
    slug: string;
    name: string;
    short_description: string;
    icon: string;
    sort_order: number;
    is_published: number;
  }[];
  return rows.map((r) => ({
    id: r.id,
    slug: r.slug,
    name: r.name,
    shortDescription: r.short_description,
    icon: r.icon,
    sortOrder: r.sort_order,
    isPublished: Boolean(r.is_published),
  }));
}

export function upsertServiceCategory(
  input: Omit<ServiceCategory, "id"> & { id?: string }
): ServiceCategory {
  const db = getDb();
  const id = input.id || `cat-${crypto.randomUUID().slice(0, 8)}`;
  const existing = db
    .prepare(`SELECT id FROM service_categories WHERE id = ?`)
    .get(id);
  if (existing) {
    db.prepare(
      `UPDATE service_categories SET slug = ?, name = ?, short_description = ?, icon = ?, sort_order = ?, is_published = ? WHERE id = ?`
    ).run(
      input.slug,
      input.name,
      input.shortDescription,
      input.icon,
      input.sortOrder,
      input.isPublished ? 1 : 0,
      id
    );
  } else {
    db.prepare(
      `INSERT INTO service_categories (id, slug, name, short_description, icon, sort_order, is_published)
       VALUES (?, ?, ?, ?, ?, ?, ?)`
    ).run(
      id,
      input.slug,
      input.name,
      input.shortDescription,
      input.icon,
      input.sortOrder,
      input.isPublished ? 1 : 0
    );
  }
  return { ...input, id };
}

export function deleteServiceCategory(id: string) {
  const db = getDb();
  db.prepare(`DELETE FROM service_categories WHERE id = ?`).run(id);
}

function mapServiceRow(r: Record<string, unknown>): ServiceItem {
  return {
    id: String(r.id),
    categoryId: String(r.category_id || ""),
    categoryName: r.category_name ? String(r.category_name) : undefined,
    slug: String(r.slug),
    title: String(r.title),
    tagline: String(r.tagline || ""),
    shortDescription: String(r.short_description || ""),
    heroBadge: String(r.hero_badge || ""),
    imageUrl: r.image_url ? String(r.image_url) : null,
    problemTitle: String(r.problem_title || "The Problem"),
    problemDescription: String(r.problem_description || ""),
    whatItIs: String(r.what_it_is || ""),
    timelineExpectation: String(r.timeline_expectation || ""),
    deliverables: safeParse(String(r.deliverables || "[]"), []),
    processSteps: safeParse(String(r.process_steps || "[]"), []),
    monthlyMetrics: safeParse(String(r.monthly_metrics || "[]"), []),
    industriesServed: safeParse(String(r.industries_served || "[]"), []),
    faqs: safeParse(String(r.faqs || "[]"), []),
    seoTitle: String(r.seo_title || ""),
    seoDescription: String(r.seo_description || ""),
    isFeatured: Boolean(r.is_featured),
    status: (r.status as PublishStatus) || "published",
    sortOrder: Number(r.sort_order || 0),
  };
}

export function listServices(includeDrafts = false): ServiceItem[] {
  const db = getDb();
  const where = includeDrafts ? "" : "WHERE s.status = 'published'";
  const rows = db
    .prepare(
      `SELECT s.*, c.name as category_name
       FROM services s
       LEFT JOIN service_categories c ON s.category_id = c.id
       ${where}
       ORDER BY s.sort_order ASC`
    )
    .all() as Record<string, unknown>[];
  return rows.map(mapServiceRow);
}

export function getServiceBySlug(
  slug: string,
  includeDrafts = false
): ServiceItem | null {
  const db = getDb();
  const where = includeDrafts
    ? "WHERE s.slug = ?"
    : "WHERE s.slug = ? AND s.status = 'published'";
  const row = db
    .prepare(
      `SELECT s.*, c.name as category_name
       FROM services s
       LEFT JOIN service_categories c ON s.category_id = c.id
       ${where}`
    )
    .get(slug) as Record<string, unknown> | undefined;
  return row ? mapServiceRow(row) : null;
}

export function upsertService(
  input: Omit<ServiceItem, "id"> & { id?: string }
): ServiceItem {
  const db = getDb();
  const id = input.id || `svc-${crypto.randomUUID().slice(0, 8)}`;
  const existing = db.prepare(`SELECT id FROM services WHERE id = ?`).get(id);
  const args = [
    input.categoryId || null,
    input.slug,
    input.title,
    input.tagline,
    input.shortDescription,
    input.heroBadge,
    input.imageUrl,
    input.problemTitle,
    input.problemDescription,
    input.whatItIs,
    input.timelineExpectation,
    JSON.stringify(input.deliverables),
    JSON.stringify(input.processSteps),
    JSON.stringify(input.monthlyMetrics),
    JSON.stringify(input.industriesServed),
    JSON.stringify(input.faqs),
    input.seoTitle,
    input.seoDescription,
    input.isFeatured ? 1 : 0,
    input.status,
    input.sortOrder,
  ];

  if (existing) {
    db.prepare(
      `UPDATE services SET
        category_id = ?, slug = ?, title = ?, tagline = ?, short_description = ?, hero_badge = ?, image_url = ?,
        problem_title = ?, problem_description = ?, what_it_is = ?, timeline_expectation = ?,
        deliverables = ?, process_steps = ?, monthly_metrics = ?, industries_served = ?, faqs = ?,
        seo_title = ?, seo_description = ?, is_featured = ?, status = ?, sort_order = ?
       WHERE id = ?`
    ).run(...args, id);
  } else {
    db.prepare(
      `INSERT INTO services (
        id, category_id, slug, title, tagline, short_description, hero_badge, image_url,
        problem_title, problem_description, what_it_is, timeline_expectation,
        deliverables, process_steps, monthly_metrics, industries_served, faqs,
        seo_title, seo_description, is_featured, status, sort_order
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(id, ...args);
  }
  return getServiceBySlug(input.slug, true) || { ...input, id };
}

export function deleteService(id: string) {
  const db = getDb();
  db.prepare(`DELETE FROM services WHERE id = ?`).run(id);
}

// ============================================================================
// Portfolio Categories & Projects
// ============================================================================
export function listPortfolioCategories(): PortfolioCategory[] {
  const db = getDb();
  const rows = db
    .prepare(`SELECT * FROM portfolio_categories ORDER BY sort_order ASC`)
    .all() as { id: string; slug: string; name: string; sort_order: number }[];
  return rows.map((r) => ({
    id: r.id,
    slug: r.slug,
    name: r.name,
    sortOrder: r.sort_order,
  }));
}

export function upsertPortfolioCategory(
  input: Omit<PortfolioCategory, "id"> & { id?: string }
): PortfolioCategory {
  const db = getDb();
  const id = input.id || `pcat-${crypto.randomUUID().slice(0, 8)}`;
  const existing = db
    .prepare(`SELECT id FROM portfolio_categories WHERE id = ?`)
    .get(id);
  if (existing) {
    db.prepare(
      `UPDATE portfolio_categories SET slug = ?, name = ?, sort_order = ? WHERE id = ?`
    ).run(input.slug, input.name, input.sortOrder, id);
  } else {
    db.prepare(
      `INSERT INTO portfolio_categories (id, slug, name, sort_order) VALUES (?, ?, ?, ?)`
    ).run(id, input.slug, input.name, input.sortOrder);
  }
  return { ...input, id };
}

export function deletePortfolioCategory(id: string) {
  const db = getDb();
  db.prepare(`DELETE FROM portfolio_categories WHERE id = ?`).run(id);
}

function mapProjectRow(r: Record<string, unknown>): PortfolioProject {
  return {
    id: String(r.id),
    categoryId: String(r.category_id || ""),
    categoryName: r.category_name ? String(r.category_name) : undefined,
    slug: String(r.slug),
    title: String(r.title),
    clientName: String(r.client_name),
    summary: String(r.summary || ""),
    deliverables: safeParse(String(r.deliverables || "[]"), []),
    metricsHighlight: String(r.metrics_highlight || ""),
    images: safeParse(String(r.images || "[]"), []),
    videoUrl: r.video_url ? String(r.video_url) : null,
    testimonialQuote: String(r.testimonial_quote || ""),
    testimonialAuthor: String(r.testimonial_author || ""),
    testimonialRole: String(r.testimonial_role || ""),
    liveUrl: r.live_url ? String(r.live_url) : null,
    isFeatured: Boolean(r.is_featured),
    status: (r.status as PublishStatus) || "published",
    sortOrder: Number(r.sort_order || 0),
  };
}

export function listPortfolioProjects(includeDrafts = false): PortfolioProject[] {
  const db = getDb();
  const where = includeDrafts ? "" : "WHERE p.status = 'published'";
  const rows = db
    .prepare(
      `SELECT p.*, c.name as category_name
       FROM portfolio_projects p
       LEFT JOIN portfolio_categories c ON p.category_id = c.id
       ${where}
       ORDER BY p.sort_order ASC`
    )
    .all() as Record<string, unknown>[];
  return rows.map(mapProjectRow);
}

export function upsertPortfolioProject(
  input: Omit<PortfolioProject, "id"> & { id?: string }
): PortfolioProject {
  const db = getDb();
  const id = input.id || `proj-${crypto.randomUUID().slice(0, 8)}`;
  const existing = db
    .prepare(`SELECT id FROM portfolio_projects WHERE id = ?`)
    .get(id);
  const args = [
    input.categoryId || null,
    input.slug,
    input.title,
    input.clientName,
    input.summary,
    JSON.stringify(input.deliverables),
    input.metricsHighlight,
    JSON.stringify(input.images),
    input.videoUrl,
    input.testimonialQuote,
    input.testimonialAuthor,
    input.testimonialRole,
    input.liveUrl,
    input.isFeatured ? 1 : 0,
    input.status,
    input.sortOrder,
  ];
  if (existing) {
    db.prepare(
      `UPDATE portfolio_projects SET
        category_id = ?, slug = ?, title = ?, client_name = ?, summary = ?,
        deliverables = ?, metrics_highlight = ?, images = ?, video_url = ?,
        testimonial_quote = ?, testimonial_author = ?, testimonial_role = ?, live_url = ?,
        is_featured = ?, status = ?, sort_order = ?
       WHERE id = ?`
    ).run(...args, id);
  } else {
    db.prepare(
      `INSERT INTO portfolio_projects (
        id, category_id, slug, title, client_name, summary, deliverables, metrics_highlight,
        images, video_url, testimonial_quote, testimonial_author, testimonial_role, live_url,
        is_featured, status, sort_order
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(id, ...args);
  }
  return { ...input, id };
}

export function deletePortfolioProject(id: string) {
  const db = getDb();
  db.prepare(`DELETE FROM portfolio_projects WHERE id = ?`).run(id);
}

// ============================================================================
// Team Members
// ============================================================================
export function listTeamMembers(includeDrafts = false): TeamMember[] {
  const db = getDb();
  const where = includeDrafts ? "" : "WHERE status = 'published'";
  const rows = db
    .prepare(`SELECT * FROM team_members ${where} ORDER BY sort_order ASC`)
    .all() as Record<string, unknown>[];
  return rows.map((r) => ({
    id: String(r.id),
    name: String(r.name),
    role: String(r.role),
    bio: String(r.bio || ""),
    hoverSticker: String(r.hover_sticker || ""),
    photoUrl: r.photo_url ? String(r.photo_url) : null,
    isFounder: Boolean(r.is_founder),
    linkedinUrl: r.linkedin_url ? String(r.linkedin_url) : null,
    status: (r.status as PublishStatus) || "published",
    sortOrder: Number(r.sort_order || 0),
  }));
}

export function upsertTeamMember(
  input: Omit<TeamMember, "id"> & { id?: string }
): TeamMember {
  const db = getDb();
  const id = input.id || `tm-${crypto.randomUUID().slice(0, 8)}`;
  const existing = db
    .prepare(`SELECT id FROM team_members WHERE id = ?`)
    .get(id);
  const args = [
    input.name,
    input.role,
    input.bio,
    input.hoverSticker,
    input.photoUrl,
    input.isFounder ? 1 : 0,
    input.linkedinUrl,
    input.status,
    input.sortOrder,
  ];
  if (existing) {
    db.prepare(
      `UPDATE team_members SET
        name = ?, role = ?, bio = ?, hover_sticker = ?, photo_url = ?,
        is_founder = ?, linkedin_url = ?, status = ?, sort_order = ?
       WHERE id = ?`
    ).run(...args, id);
  } else {
    db.prepare(
      `INSERT INTO team_members (id, name, role, bio, hover_sticker, photo_url, is_founder, linkedin_url, status, sort_order)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(id, ...args);
  }
  return { ...input, id };
}

export function deleteTeamMember(id: string) {
  const db = getDb();
  db.prepare(`DELETE FROM team_members WHERE id = ?`).run(id);
}

// ============================================================================
// Pricing Plans
// ============================================================================
export function listPricingPlans(includeHidden = false): PricingPlan[] {
  const db = getDb();
  const where = includeHidden ? "" : "WHERE is_visible = 1";
  const rows = db
    .prepare(`SELECT * FROM pricing_plans ${where} ORDER BY sort_order ASC`)
    .all() as Record<string, unknown>[];
  return rows.map((r) => ({
    id: String(r.id),
    billingType: r.billing_type as PricingPlan["billingType"],
    name: String(r.name),
    subtitle: String(r.subtitle || ""),
    priceLabel: String(r.price_label),
    pricePeriod: String(r.price_period || ""),
    billingNote: String(r.billing_note || ""),
    badge: String(r.badge || ""),
    ctaLabel: String(r.cta_label || "Start plan"),
    ctaHref: String(r.cta_href || "/contact"),
    features: safeParse(String(r.features || "[]"), []),
    isHighlighted: Boolean(r.is_highlighted),
    isVisible: Boolean(r.is_visible),
    sortOrder: Number(r.sort_order || 0),
  }));
}

export function upsertPricingPlan(
  input: Omit<PricingPlan, "id"> & { id?: string }
): PricingPlan {
  const db = getDb();
  const id = input.id || `plan-${crypto.randomUUID().slice(0, 8)}`;
  const existing = db
    .prepare(`SELECT id FROM pricing_plans WHERE id = ?`)
    .get(id);
  const args = [
    input.billingType,
    input.name,
    input.subtitle,
    input.priceLabel,
    input.pricePeriod,
    input.billingNote,
    input.badge,
    input.ctaLabel,
    input.ctaHref,
    JSON.stringify(input.features),
    input.isHighlighted ? 1 : 0,
    input.isVisible ? 1 : 0,
    input.sortOrder,
  ];
  if (existing) {
    db.prepare(
      `UPDATE pricing_plans SET
        billing_type = ?, name = ?, subtitle = ?, price_label = ?, price_period = ?,
        billing_note = ?, badge = ?, cta_label = ?, cta_href = ?, features = ?,
        is_highlighted = ?, is_visible = ?, sort_order = ?
       WHERE id = ?`
    ).run(...args, id);
  } else {
    db.prepare(
      `INSERT INTO pricing_plans (
        id, billing_type, name, subtitle, price_label, price_period, billing_note,
        badge, cta_label, cta_href, features, is_highlighted, is_visible, sort_order
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(id, ...args);
  }
  return { ...input, id };
}

export function deletePricingPlan(id: string) {
  const db = getDb();
  db.prepare(`DELETE FROM pricing_plans WHERE id = ?`).run(id);
}

// ============================================================================
// Industries & Locations (Dynamic Programmatic SEO)
// ============================================================================
export function listIndustries(includeDrafts = false): IndustryItem[] {
  const db = getDb();
  const where = includeDrafts ? "" : "WHERE status = 'published'";
  const rows = db
    .prepare(`SELECT * FROM industries ${where} ORDER BY sort_order ASC`)
    .all() as Record<string, unknown>[];
  return rows.map((r) => ({
    id: String(r.id),
    slug: String(r.slug),
    name: String(r.name),
    headline: String(r.headline || ""),
    description: String(r.description || ""),
    challenges: safeParse(String(r.challenges || "[]"), []),
    solutions: safeParse(String(r.solutions || "[]"), []),
    seoTitle: String(r.seo_title || ""),
    seoDescription: String(r.seo_description || ""),
    status: (r.status as PublishStatus) || "published",
    sortOrder: Number(r.sort_order || 0),
  }));
}

export function getIndustryBySlug(slug: string): IndustryItem | null {
  return listIndustries(false).find((i) => i.slug === slug) || null;
}

export function upsertIndustry(
  input: Omit<IndustryItem, "id"> & { id?: string }
): IndustryItem {
  const db = getDb();
  const id = input.id || `ind-${crypto.randomUUID().slice(0, 8)}`;
  const existing = db.prepare(`SELECT id FROM industries WHERE id = ?`).get(id);
  const args = [
    input.slug,
    input.name,
    input.headline,
    input.description,
    JSON.stringify(input.challenges),
    JSON.stringify(input.solutions),
    input.seoTitle,
    input.seoDescription,
    input.status,
    input.sortOrder,
  ];
  if (existing) {
    db.prepare(
      `UPDATE industries SET slug = ?, name = ?, headline = ?, description = ?, challenges = ?, solutions = ?, seo_title = ?, seo_description = ?, status = ?, sort_order = ? WHERE id = ?`
    ).run(...args, id);
  } else {
    db.prepare(
      `INSERT INTO industries (id, slug, name, headline, description, challenges, solutions, seo_title, seo_description, status, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(id, ...args);
  }
  return { ...input, id };
}

export function deleteIndustry(id: string) {
  const db = getDb();
  db.prepare(`DELETE FROM industries WHERE id = ?`).run(id);
}

export function listLocations(includeDrafts = false): LocationItem[] {
  const db = getDb();
  const where = includeDrafts ? "" : "WHERE status = 'published'";
  const rows = db
    .prepare(`SELECT * FROM locations ${where} ORDER BY sort_order ASC`)
    .all() as Record<string, unknown>[];
  return rows.map((r) => ({
    id: String(r.id),
    slug: String(r.slug),
    city: String(r.city),
    regionGroup: String(r.region_group || "India"),
    headline: String(r.headline || ""),
    description: String(r.description || ""),
    highlights: safeParse(String(r.highlights || "[]"), []),
    seoTitle: String(r.seo_title || ""),
    seoDescription: String(r.seo_description || ""),
    status: (r.status as PublishStatus) || "published",
    sortOrder: Number(r.sort_order || 0),
  }));
}

export function getLocationBySlug(slug: string): LocationItem | null {
  return listLocations(false).find((l) => l.slug === slug) || null;
}

export function upsertLocation(
  input: Omit<LocationItem, "id"> & { id?: string }
): LocationItem {
  const db = getDb();
  const id = input.id || `loc-${crypto.randomUUID().slice(0, 8)}`;
  const existing = db.prepare(`SELECT id FROM locations WHERE id = ?`).get(id);
  const args = [
    input.slug,
    input.city,
    input.regionGroup,
    input.headline,
    input.description,
    JSON.stringify(input.highlights),
    input.seoTitle,
    input.seoDescription,
    input.status,
    input.sortOrder,
  ];
  if (existing) {
    db.prepare(
      `UPDATE locations SET slug = ?, city = ?, region_group = ?, headline = ?, description = ?, highlights = ?, seo_title = ?, seo_description = ?, status = ?, sort_order = ? WHERE id = ?`
    ).run(...args, id);
  } else {
    db.prepare(
      `INSERT INTO locations (id, slug, city, region_group, headline, description, highlights, seo_title, seo_description, status, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(id, ...args);
  }
  return { ...input, id };
}

export function deleteLocation(id: string) {
  const db = getDb();
  db.prepare(`DELETE FROM locations WHERE id = ?`).run(id);
}

// ============================================================================
// SEO Entries
// ============================================================================
export function listSeoEntries(): SeoEntry[] {
  const db = getDb();
  const rows = db
    .prepare(`SELECT * FROM seo_entries ORDER BY path ASC`)
    .all() as Record<string, unknown>[];
  return rows.map((r) => ({
    path: String(r.path),
    title: String(r.title),
    description: String(r.description || ""),
    ogImage: r.og_image ? String(r.og_image) : null,
    canonicalUrl: r.canonical_url ? String(r.canonical_url) : null,
    robots: String(r.robots || "index, follow"),
    structuredData: String(r.structured_data || ""),
    updatedAt: String(r.updated_at),
  }));
}

export function getSeoForPath(path: string): SeoEntry | null {
  const db = getDb();
  const row = db
    .prepare(`SELECT * FROM seo_entries WHERE path = ?`)
    .get(path) as Record<string, unknown> | undefined;
  if (!row) return null;
  return {
    path: String(row.path),
    title: String(row.title),
    description: String(row.description || ""),
    ogImage: row.og_image ? String(row.og_image) : null,
    canonicalUrl: row.canonical_url ? String(row.canonical_url) : null,
    robots: String(row.robots || "index, follow"),
    structuredData: String(row.structured_data || ""),
    updatedAt: String(row.updated_at),
  };
}

export function upsertSeoEntry(input: Omit<SeoEntry, "updatedAt">): SeoEntry {
  const db = getDb();
  const now = new Date().toISOString();
  const existing = db
    .prepare(`SELECT path FROM seo_entries WHERE path = ?`)
    .get(input.path);
  if (existing) {
    db.prepare(
      `UPDATE seo_entries SET title = ?, description = ?, og_image = ?, canonical_url = ?, robots = ?, structured_data = ?, updated_at = ? WHERE path = ?`
    ).run(
      input.title,
      input.description,
      input.ogImage,
      input.canonicalUrl,
      input.robots,
      input.structuredData,
      now,
      input.path
    );
  } else {
    db.prepare(
      `INSERT INTO seo_entries (path, title, description, og_image, canonical_url, robots, structured_data, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(
      input.path,
      input.title,
      input.description,
      input.ogImage,
      input.canonicalUrl,
      input.robots,
      input.structuredData,
      now
    );
  }
  return { ...input, updatedAt: now };
}

export function deleteSeoEntry(path: string) {
  const db = getDb();
  db.prepare(`DELETE FROM seo_entries WHERE path = ?`).run(path);
}

// ============================================================================
// Media Library
// ============================================================================
export function listMediaAssets(folder?: string): MediaAsset[] {
  const db = getDb();
  const rows = (
    folder && folder !== "all"
      ? db
          .prepare(
            `SELECT * FROM media_assets WHERE folder = ? ORDER BY created_at DESC`
          )
          .all(folder)
      : db.prepare(`SELECT * FROM media_assets ORDER BY created_at DESC`).all()
  ) as Record<string, unknown>[];

  return rows.map((r) => ({
    id: String(r.id),
    fileName: String(r.file_name),
    url: String(r.url),
    mimeType: String(r.mime_type),
    sizeBytes: Number(r.size_bytes || 0),
    folder: String(r.folder || "general"),
    altText: String(r.alt_text || ""),
    createdAt: String(r.created_at),
  }));
}

export function createMediaAsset(
  input: Omit<MediaAsset, "id" | "createdAt">
): MediaAsset {
  const db = getDb();
  const id = `med-${crypto.randomUUID().slice(0, 8)}`;
  const now = new Date().toISOString();
  db.prepare(
    `INSERT INTO media_assets (id, file_name, url, mime_type, size_bytes, folder, alt_text, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(
    id,
    input.fileName,
    input.url,
    input.mimeType,
    input.sizeBytes,
    input.folder,
    input.altText,
    now
  );
  return { ...input, id, createdAt: now };
}

export function updateMediaAsset(
  id: string,
  patch: { altText?: string; folder?: string; url?: string; fileName?: string }
) {
  const db = getDb();
  const current = db
    .prepare(`SELECT * FROM media_assets WHERE id = ?`)
    .get(id) as Record<string, unknown> | undefined;
  if (!current) return null;

  db.prepare(
    `UPDATE media_assets SET alt_text = ?, folder = ?, url = ?, file_name = ? WHERE id = ?`
  ).run(
    patch.altText ?? String(current.alt_text),
    patch.folder ?? String(current.folder),
    patch.url ?? String(current.url),
    patch.fileName ?? String(current.file_name),
    id
  );
  return db.prepare(`SELECT * FROM media_assets WHERE id = ?`).get(id);
}

export function deleteMediaAsset(id: string): MediaAsset | null {
  const db = getDb();
  const row = db
    .prepare(`SELECT * FROM media_assets WHERE id = ?`)
    .get(id) as Record<string, unknown> | undefined;
  if (!row) return null;
  db.prepare(`DELETE FROM media_assets WHERE id = ?`).run(id);
  return {
    id: String(row.id),
    fileName: String(row.file_name),
    url: String(row.url),
    mimeType: String(row.mime_type),
    sizeBytes: Number(row.size_bytes || 0),
    folder: String(row.folder || "general"),
    altText: String(row.alt_text || ""),
    createdAt: String(row.created_at),
  };
}

// ============================================================================
// Leads CRM & Newsletter
// ============================================================================
export function createLead(input: {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  serviceInterest?: string;
  message?: string;
  source?: string;
}): LeadRecord {
  const db = getDb();
  const cleanEmail = input.email.trim().toLowerCase();
  const cleanSource = input.source || "modal";
  const cleanMessage = (input.message || "").trim();

  // Duplicate double-click / repeat submission guard within 60 seconds
  const recentCutoff = new Date(Date.now() - 60_000).toISOString();
  const dup = db
    .prepare(
      `SELECT * FROM leads WHERE email = ? AND source = ? AND message = ? AND created_at >= ? ORDER BY created_at DESC LIMIT 1`
    )
    .get(cleanEmail, cleanSource, cleanMessage, recentCutoff) as
    | Record<string, unknown>
    | undefined;

  if (dup) {
    return {
      id: String(dup.id),
      name: String(dup.name),
      email: String(dup.email),
      phone: String(dup.phone || ""),
      company: String(dup.company || ""),
      serviceInterest: String(dup.service_interest || ""),
      message: String(dup.message || ""),
      source: String(dup.source || "modal"),
      status: dup.status as LeadStatus,
      internalNotes: String(dup.internal_notes || ""),
      createdAt: String(dup.created_at),
      updatedAt: String(dup.updated_at),
    };
  }

  const id = `lead-${crypto.randomUUID().slice(0, 8)}`;
  const now = new Date().toISOString();
  db.prepare(
    `INSERT INTO leads (id, name, email, phone, company, service_interest, message, source, status, internal_notes, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'New', '', ?, ?)`
  ).run(
    id,
    input.name.trim(),
    cleanEmail,
    (input.phone || "").trim(),
    (input.company || "").trim(),
    (input.serviceInterest || "").trim(),
    cleanMessage,
    cleanSource,
    now,
    now
  );

  return {
    id,
    name: input.name.trim(),
    email: cleanEmail,
    phone: (input.phone || "").trim(),
    company: (input.company || "").trim(),
    serviceInterest: (input.serviceInterest || "").trim(),
    message: cleanMessage,
    source: cleanSource,
    status: "New",
    internalNotes: "",
    createdAt: now,
    updatedAt: now,
  };
}

export function listLeads(filter?: {
  status?: string;
  search?: string;
}): LeadRecord[] {
  const db = getDb();
  let rows = db
    .prepare(`SELECT * FROM leads ORDER BY created_at DESC`)
    .all() as Record<string, unknown>[];

  if (filter?.status && filter.status !== "All") {
    rows = rows.filter((r) => r.status === filter.status);
  }
  if (filter?.search) {
    const q = filter.search.toLowerCase();
    rows = rows.filter(
      (r) =>
        String(r.name).toLowerCase().includes(q) ||
        String(r.email).toLowerCase().includes(q) ||
        String(r.phone).toLowerCase().includes(q) ||
        String(r.company).toLowerCase().includes(q)
    );
  }

  return rows.map((r) => ({
    id: String(r.id),
    name: String(r.name),
    email: String(r.email),
    phone: String(r.phone || ""),
    company: String(r.company || ""),
    serviceInterest: String(r.service_interest || ""),
    message: String(r.message || ""),
    source: String(r.source || "modal"),
    status: r.status as LeadStatus,
    internalNotes: String(r.internal_notes || ""),
    createdAt: String(r.created_at),
    updatedAt: String(r.updated_at),
  }));
}

export function updateLead(
  id: string,
  patch: { status?: LeadStatus; internalNotes?: string }
) {
  const db = getDb();
  const now = new Date().toISOString();
  const row = db.prepare(`SELECT * FROM leads WHERE id = ?`).get(id) as
    | Record<string, unknown>
    | undefined;
  if (!row) return null;

  db.prepare(
    `UPDATE leads SET status = ?, internal_notes = ?, updated_at = ? WHERE id = ?`
  ).run(
    patch.status ?? String(row.status),
    patch.internalNotes ?? String(row.internal_notes || ""),
    now,
    id
  );
  return listLeads().find((l) => l.id === id) || null;
}

export function deleteLead(id: string) {
  const db = getDb();
  db.prepare(`DELETE FROM leads WHERE id = ?`).run(id);
}

export function addNewsletterSubscriber(
  email: string,
  source = "footer"
): NewsletterSubscriber {
  const db = getDb();
  const cleanEmail = email.trim().toLowerCase();
  const existing = db
    .prepare(`SELECT * FROM newsletter_subscribers WHERE email = ?`)
    .get(cleanEmail) as Record<string, unknown> | undefined;

  if (existing) {
    db.prepare(
      `UPDATE newsletter_subscribers SET status = 'active' WHERE id = ?`
    ).run(String(existing.id));
    return {
      id: String(existing.id),
      email: cleanEmail,
      source: String(existing.source),
      status: "active",
      createdAt: String(existing.created_at),
    };
  }

  const id = `sub-${crypto.randomUUID().slice(0, 8)}`;
  const now = new Date().toISOString();
  db.prepare(
    `INSERT INTO newsletter_subscribers (id, email, source, status, created_at) VALUES (?, ?, ?, 'active', ?)`
  ).run(id, cleanEmail, source, now);

  return { id, email: cleanEmail, source, status: "active", createdAt: now };
}

export function listNewsletterSubscribers(): NewsletterSubscriber[] {
  const db = getDb();
  const rows = db
    .prepare(`SELECT * FROM newsletter_subscribers ORDER BY created_at DESC`)
    .all() as Record<string, unknown>[];
  return rows.map((r) => ({
    id: String(r.id),
    email: String(r.email),
    source: String(r.source || "footer"),
    status: (r.status as "active" | "unsubscribed") || "active",
    createdAt: String(r.created_at),
  }));
}

export function deleteNewsletterSubscriber(id: string) {
  const db = getDb();
  db.prepare(`DELETE FROM newsletter_subscribers WHERE id = ?`).run(id);
}

// ============================================================================
// Dashboard Overview + Backups
// ============================================================================
export function getDashboardOverview(): DashboardOverview {
  const db = getDb();
  const leads = listLeads();
  const subs = listNewsletterSubscribers().filter((s) => s.status === "active");
  const services = listServices(true);
  const projects = listPortfolioProjects(true);
  const team = listTeamMembers(true);
  const media = listMediaAssets();
  const site = getSiteConfig({ draft: true });

  const draftPages = db
    .prepare(
      `SELECT slug FROM cms_pages WHERE has_unpublished_changes = 1`
    )
    .all() as { slug: string }[];

  return {
    totalLeads: leads.length,
    newLeads: leads.filter((l) => l.status === "New").length,
    contactedLeads: leads.filter((l) => l.status === "Contacted").length,
    qualifiedLeads: leads.filter((l) => l.status === "Qualified").length,
    closedLeads: leads.filter((l) => l.status === "Closed").length,
    newsletterSubscribers: subs.length,
    publishedServices: services.filter((s) => s.status === "published").length,
    totalServices: services.length,
    publishedProjects: projects.filter((p) => p.status === "published").length,
    totalProjects: projects.length,
    teamMembersCount: team.length,
    mediaCount: media.length,
    hasUnpublishedSiteConfig: site.hasUnpublishedChanges,
    hasUnpublishedPages: draftPages.map((p) => p.slug),
  };
}

export function createBackupSnapshot(label: string, createdBy: string): CmsBackup {
  const db = getDb();
  const id = `bak-${crypto.randomUUID().slice(0, 8)}`;
  const now = new Date().toISOString();

  const snapshot = {
    siteConfig: getSiteConfig({ draft: true }).data,
    homePage: getHomePage(true).data,
    aboutPage: getAboutPage(true).data,
    teamPage: getTeamPage(true).data,
    serviceCategories: listServiceCategories(true),
    services: listServices(true),
    portfolioCategories: listPortfolioCategories(),
    portfolioProjects: listPortfolioProjects(true),
    teamMembers: listTeamMembers(true),
    pricingPlans: listPricingPlans(true),
    industries: listIndustries(true),
    locations: listLocations(true),
    seoEntries: listSeoEntries(),
  };

  db.prepare(
    `INSERT INTO cms_backups (id, label, created_by, snapshot, created_at) VALUES (?, ?, ?, ?, ?)`
  ).run(id, label, createdBy, JSON.stringify(snapshot), now);

  return { id, label, createdBy, createdAt: now, snapshot };
}

export function listBackups(): CmsBackup[] {
  const db = getDb();
  const rows = db
    .prepare(`SELECT * FROM cms_backups ORDER BY created_at DESC LIMIT 20`)
    .all() as Record<string, unknown>[];
  return rows.map((r) => ({
    id: String(r.id),
    label: String(r.label),
    createdBy: String(r.created_by),
    createdAt: String(r.created_at),
    snapshot: safeParse(String(r.snapshot || "{}"), {}),
  }));
}

export function restoreBackupSnapshot(backupId: string): boolean {
  const db = getDb();
  const row = db
    .prepare(`SELECT snapshot FROM cms_backups WHERE id = ?`)
    .get(backupId) as { snapshot: string } | undefined;
  if (!row) return false;

  const snap = JSON.parse(row.snapshot) as {
    siteConfig?: SiteConfigData;
    homePage?: HomepageData;
    aboutPage?: AboutPageData;
    teamPage?: TeamPageData;
  };

  if (snap.siteConfig) saveSiteConfig(snap.siteConfig, true);
  if (snap.homePage) saveCmsPage("home", snap.homePage, true);
  if (snap.aboutPage) saveCmsPage("about", snap.aboutPage, true);
  if (snap.teamPage) saveCmsPage("team", snap.teamPage, true);
  return true;
}
