import crypto from "node:crypto";
import { cache } from "react";
import { unstable_cache } from "next/cache";
import { getDb } from "@/lib/db/sqlite-db";
import { getReadySupabase } from "@/lib/db/supabase-backend";
import { DEFAULT_CONTACT_PAGE, DEFAULT_SITE_CONFIG } from "@/lib/default-seed";
import type {
  AboutPageData,
  BlogPost,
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

function cachedPublished<TArgs extends unknown[], TRes>(
  fn: (...args: TArgs) => Promise<TRes>,
  keyParts: string[]
): (...args: TArgs) => Promise<TRes> {
  const cachedFn = unstable_cache(fn, keyParts, {
    revalidate: 15,
    tags: ["cms"],
  });
  return async (...args: TArgs) => {
    try {
      return await cachedFn(...args);
    } catch {
      return fn(...args);
    }
  };
}

function safeParse<T>(val: unknown, fallback: T): T {
  if (val === null || val === undefined) return fallback;
  if (typeof val !== "string") return val as T;
  try {
    return JSON.parse(val) as T;
  } catch {
    return fallback;
  }
}

// ============================================================================
// Site Config (Draft / Published)
// ============================================================================
const readPublishedSiteConfig = cachedPublished(
  async () => readSiteConfigDirect(false),
  ["cms-site-config-published"]
);

const readSiteConfigCached = cache(
  async (
    draft: boolean
  ): Promise<{
    data: SiteConfigData;
    hasUnpublishedChanges: boolean;
    updatedAt: string;
    publishedAt: string;
  }> => {
    return draft ? readSiteConfigDirect(true) : readPublishedSiteConfig();
  }
);

async function readSiteConfigDirect(
  draft: boolean
): Promise<{
  data: SiteConfigData;
  hasUnpublishedChanges: boolean;
  updatedAt: string;
  publishedAt: string;
}> {
    const sb = await getReadySupabase();
    if (sb) {
      const { data: row } = await sb
        .from("site_config")
        .select("published_data, draft_data, has_unpublished_changes, updated_at, published_at")
        .eq("id", "default")
        .maybeSingle();

      if (row) {
        const picked = draft ? row.draft_data : row.published_data;
        return {
          data: safeParse<SiteConfigData>(picked, DEFAULT_SITE_CONFIG),
          hasUnpublishedChanges: Boolean(row.has_unpublished_changes),
          updatedAt: String(row.updated_at || new Date().toISOString()),
          publishedAt: String(row.published_at || new Date().toISOString()),
        };
      }
    }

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

    const data = draft
      ? JSON.parse(row.draft_data)
      : JSON.parse(row.published_data);

    return {
      data,
      hasUnpublishedChanges: Boolean(row.has_unpublished_changes),
      updatedAt: row.updated_at,
      publishedAt: row.published_at,
    };
}

export async function getSiteConfig(options?: { draft?: boolean }): Promise<{
  data: SiteConfigData;
  hasUnpublishedChanges: boolean;
  updatedAt: string;
  publishedAt: string;
}> {
  return readSiteConfigCached(Boolean(options?.draft));
}

export async function saveSiteConfig(data: SiteConfigData, publishNow = true) {
  const now = new Date().toISOString();
  const sb = await getReadySupabase();
  if (sb) {
    if (publishNow) {
      const { error } = await sb
        .from("site_config")
        .upsert(
          {
            id: "default",
            draft_data: data,
            published_data: data,
            has_unpublished_changes: false,
            updated_at: now,
            published_at: now,
          },
          { onConflict: "id" }
        );
      if (error) throw new Error(error.message);
    } else {
      const current = await getSiteConfig({ draft: false });
      const { error } = await sb
        .from("site_config")
        .upsert(
          {
            id: "default",
            published_data: current.data,
            draft_data: data,
            has_unpublished_changes: true,
            updated_at: now,
            published_at: current.publishedAt,
          },
          { onConflict: "id" }
        );
      if (error) throw new Error(error.message);
    }
    return;
  }

  const db = getDb();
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

export async function publishSiteConfig() {
  const now = new Date().toISOString();
  const sb = await getReadySupabase();
  if (sb) {
    const draft = await getSiteConfig({ draft: true });
    const { error } = await sb
      .from("site_config")
      .update({
        published_data: draft.data,
        has_unpublished_changes: false,
        published_at: now,
        updated_at: now,
      })
      .eq("id", "default");
    if (error) throw new Error(error.message);
    return;
  }

  const db = getDb();
  db.prepare(
    `UPDATE site_config
     SET published_data = draft_data, has_unpublished_changes = 0, published_at = ?
     WHERE id = 'default'`
  ).run(now);
}

// ============================================================================
// CMS Pages (home, about, team, contact, legal)
// ============================================================================
const readPublishedCmsPage = cachedPublished(
  async (slug: string) => readCmsPageDirect(slug, false),
  ["cms-page-published"]
);

const readCmsPageCached = cache(
  async (
    slug: string,
    draft: boolean
  ): Promise<{
    slug: string;
    title: string;
    data: unknown;
    hasUnpublishedChanges: boolean;
    status: PublishStatus;
    updatedAt: string;
    publishedAt: string;
  } | null> => {
    return draft ? readCmsPageDirect(slug, true) : readPublishedCmsPage(slug);
  }
);

async function readCmsPageDirect(
  slug: string,
  draft: boolean
): Promise<{
  slug: string;
  title: string;
  data: unknown;
  hasUnpublishedChanges: boolean;
  status: PublishStatus;
  updatedAt: string;
  publishedAt: string;
} | null> {
    const sb = await getReadySupabase();
    if (sb) {
      const { data: row } = await sb
        .from("cms_pages")
        .select("slug, title, published_data, draft_data, has_unpublished_changes, status, updated_at, published_at")
        .eq("slug", slug)
        .maybeSingle();
      if (!row) return null;
      const raw = draft ? row.draft_data : row.published_data;
      return {
        slug: String(row.slug),
        title: String(row.title),
        data: safeParse<unknown>(raw, {}),
        hasUnpublishedChanges: Boolean(row.has_unpublished_changes),
        status: (row.status as PublishStatus) || "published",
        updatedAt: String(row.updated_at),
        publishedAt: String(row.published_at),
      };
    }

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
      data: draft ? JSON.parse(row.draft_data) : JSON.parse(row.published_data),
      hasUnpublishedChanges: Boolean(row.has_unpublished_changes),
      status: row.status,
      updatedAt: row.updated_at,
      publishedAt: row.published_at,
    };
}

export async function getCmsPage<T>(
  slug: string,
  options?: { draft?: boolean }
): Promise<{
  slug: string;
  title: string;
  data: T;
  hasUnpublishedChanges: boolean;
  status: PublishStatus;
  updatedAt: string;
  publishedAt: string;
} | null> {
  const res = await readCmsPageCached(slug, Boolean(options?.draft));
  if (!res) return null;
  return res as {
    slug: string;
    title: string;
    data: T;
    hasUnpublishedChanges: boolean;
    status: PublishStatus;
    updatedAt: string;
    publishedAt: string;
  };
}

export async function saveCmsPage<T>(slug: string, data: T, publishNow = true) {
  const now = new Date().toISOString();
  const title = slug.charAt(0).toUpperCase() + slug.slice(1) + " Page";
  const sb = await getReadySupabase();
  if (sb) {
    if (publishNow) {
      const { error } = await sb.from("cms_pages").upsert(
        {
          slug,
          title,
          draft_data: data,
          published_data: data,
          has_unpublished_changes: false,
          status: "published",
          updated_at: now,
          published_at: now,
        },
        { onConflict: "slug" }
      );
      if (error) throw new Error(error.message);
    } else {
      const existing = await getCmsPage<T>(slug, { draft: false });
      const { error } = await sb.from("cms_pages").upsert(
        {
          slug,
          title,
          published_data: existing?.data ?? data,
          draft_data: data,
          has_unpublished_changes: true,
          status: "published",
          updated_at: now,
          published_at: existing?.publishedAt ?? now,
        },
        { onConflict: "slug" }
      );
      if (error) throw new Error(error.message);
    }
    return;
  }

  const db = getDb();
  const json = JSON.stringify(data);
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

export async function publishCmsPage(slug: string) {
  const now = new Date().toISOString();
  const sb = await getReadySupabase();
  if (sb) {
    const draft = await getCmsPage(slug, { draft: true });
    if (!draft) return;
    const { error } = await sb
      .from("cms_pages")
      .update({
        published_data: draft.data,
        has_unpublished_changes: false,
        status: "published",
        published_at: now,
        updated_at: now,
      })
      .eq("slug", slug);
    if (error) throw new Error(error.message);
    return;
  }

  const db = getDb();
  db.prepare(
    `UPDATE cms_pages
     SET published_data = draft_data, has_unpublished_changes = 0, status = 'published', published_at = ?
     WHERE slug = ?`
  ).run(now, slug);
}

export async function getHomePage(draft = false) {
  return (await getCmsPage<HomepageData>("home", { draft }))!;
}
export async function getAboutPage(draft = false) {
  return (await getCmsPage<AboutPageData>("about", { draft }))!;
}
export async function getTeamPage(draft = false) {
  return (await getCmsPage<TeamPageData>("team", { draft }))!;
}
export async function getContactPage(draft = false) {
  const existing = await getCmsPage<ContactPageData>("contact", { draft });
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
export async function getLegalPage(slug: string, draft = false) {
  return getCmsPage<LegalPageData>(slug, { draft });
}

// ============================================================================
// Service Categories & Services
// ============================================================================
const listPublishedServiceCategories = cachedPublished(
  async () => listServiceCategoriesDirect(false),
  ["cms-service-categories-published"]
);

const listServiceCategoriesCached = cache(
  async (includeHidden: boolean): Promise<ServiceCategory[]> => {
    return includeHidden
      ? listServiceCategoriesDirect(true)
      : listPublishedServiceCategories();
  }
);

async function listServiceCategoriesDirect(
  includeHidden: boolean
): Promise<ServiceCategory[]> {
    const sb = await getReadySupabase();
    if (sb) {
      let q = sb.from("service_categories").select("*").order("sort_order", { ascending: true });
      if (!includeHidden) q = q.eq("is_published", true);
      const { data, error } = await q;
      if (error) throw new Error(error.message);
      return (data || []).map((r) => ({
        id: String(r.id),
        slug: String(r.slug),
        name: String(r.name),
        shortDescription: String(r.short_description || ""),
        icon: String(r.icon || "Sparkles"),
        sortOrder: Number(r.sort_order || 0),
        isPublished: Boolean(r.is_published),
      }));
    }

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

export async function listServiceCategories(
  includeHidden = false
): Promise<ServiceCategory[]> {
  return listServiceCategoriesCached(includeHidden);
}

export async function upsertServiceCategory(
  input: Omit<ServiceCategory, "id"> & { id?: string }
): Promise<ServiceCategory> {
  const id = input.id || `cat-${crypto.randomUUID().slice(0, 8)}`;
  const sb = await getReadySupabase();
  if (sb) {
    const { error } = await sb.from("service_categories").upsert(
      {
        id,
        slug: input.slug,
        name: input.name,
        short_description: input.shortDescription,
        icon: input.icon,
        sort_order: input.sortOrder,
        is_published: Boolean(input.isPublished),
      },
      { onConflict: "id" }
    );
    if (error) throw new Error(error.message);
    return { ...input, id };
  }

  const db = getDb();
  const existing = db.prepare(`SELECT id FROM service_categories WHERE id = ?`).get(id);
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

export async function deleteServiceCategory(id: string) {
  const sb = await getReadySupabase();
  if (sb) {
    const { error } = await sb.from("service_categories").delete().eq("id", id);
    if (error) throw new Error(error.message);
    return;
  }
  const db = getDb();
  db.prepare(`DELETE FROM service_categories WHERE id = ?`).run(id);
}

function mapServiceRow(r: Record<string, unknown>): ServiceItem {
  const joinedCat = r.service_categories as { name?: string } | null | undefined;
  return {
    id: String(r.id),
    categoryId: String(r.category_id || ""),
    categoryName: r.category_name
      ? String(r.category_name)
      : joinedCat?.name
      ? String(joinedCat.name)
      : undefined,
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
    deliverables: safeParse(r.deliverables, []),
    processSteps: safeParse(r.process_steps, []),
    monthlyMetrics: safeParse(r.monthly_metrics, []),
    industriesServed: safeParse(r.industries_served, []),
    faqs: safeParse(r.faqs, []),
    seoTitle: String(r.seo_title || ""),
    seoDescription: String(r.seo_description || ""),
    isFeatured: Boolean(r.is_featured),
    status: (r.status as PublishStatus) || "published",
    sortOrder: Number(r.sort_order || 0),
  };
}

const listPublishedServices = cachedPublished(
  async () => listServicesDirect(false),
  ["cms-services-published"]
);

const listServicesCached = cache(async (includeDrafts: boolean): Promise<ServiceItem[]> => {
  return includeDrafts ? listServicesDirect(true) : listPublishedServices();
});

async function listServicesDirect(includeDrafts: boolean): Promise<ServiceItem[]> {
  const sb = await getReadySupabase();
  if (sb) {
    let q = sb
      .from("services")
      .select("*, service_categories(name)")
      .order("sort_order", { ascending: true });
    if (!includeDrafts) q = q.eq("status", "published");
    const { data, error } = await q;
    if (error) throw new Error(error.message);
    return (data || []).map((r) => mapServiceRow(r as Record<string, unknown>));
  }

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

export async function listServices(includeDrafts = false): Promise<ServiceItem[]> {
  return listServicesCached(includeDrafts);
}

export async function getServiceBySlug(
  slug: string,
  includeDrafts = false
): Promise<ServiceItem | null> {
  const sb = await getReadySupabase();
  if (sb) {
    let q = sb.from("services").select("*, service_categories(name)").eq("slug", slug);
    if (!includeDrafts) q = q.eq("status", "published");
    const { data, error } = await q.maybeSingle();
    if (error) throw new Error(error.message);
    return data ? mapServiceRow(data as Record<string, unknown>) : null;
  }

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

export async function upsertService(
  input: Omit<ServiceItem, "id"> & { id?: string }
): Promise<ServiceItem> {
  const id = input.id || `svc-${crypto.randomUUID().slice(0, 8)}`;
  const sb = await getReadySupabase();
  if (sb) {
    const { error } = await sb.from("services").upsert(
      {
        id,
        category_id: input.categoryId || null,
        slug: input.slug,
        title: input.title,
        tagline: input.tagline,
        short_description: input.shortDescription,
        hero_badge: input.heroBadge,
        image_url: input.imageUrl,
        problem_title: input.problemTitle,
        problem_description: input.problemDescription,
        what_it_is: input.whatItIs,
        timeline_expectation: input.timelineExpectation,
        deliverables: input.deliverables,
        process_steps: input.processSteps,
        monthly_metrics: input.monthlyMetrics,
        industries_served: input.industriesServed,
        faqs: input.faqs,
        seo_title: input.seoTitle,
        seo_description: input.seoDescription,
        is_featured: Boolean(input.isFeatured),
        status: input.status,
        sort_order: input.sortOrder,
      },
      { onConflict: "id" }
    );
    if (error) throw new Error(error.message);
    return (await getServiceBySlug(input.slug, true)) || { ...input, id };
  }

  const db = getDb();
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
  return (await getServiceBySlug(input.slug, true)) || { ...input, id };
}

export async function deleteService(id: string) {
  const sb = await getReadySupabase();
  if (sb) {
    const { error } = await sb.from("services").delete().eq("id", id);
    if (error) throw new Error(error.message);
    return;
  }
  const db = getDb();
  db.prepare(`DELETE FROM services WHERE id = ?`).run(id);
}

// ============================================================================
// Portfolio Categories & Projects
// ============================================================================
export async function listPortfolioCategories(): Promise<PortfolioCategory[]> {
  const sb = await getReadySupabase();
  if (sb) {
    const { data, error } = await sb
      .from("portfolio_categories")
      .select("*")
      .order("sort_order", { ascending: true });
    if (error) throw new Error(error.message);
    return (data || []).map((r) => ({
      id: String(r.id),
      slug: String(r.slug),
      name: String(r.name),
      sortOrder: Number(r.sort_order || 0),
    }));
  }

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

export async function upsertPortfolioCategory(
  input: Omit<PortfolioCategory, "id"> & { id?: string }
): Promise<PortfolioCategory> {
  const id = input.id || `pcat-${crypto.randomUUID().slice(0, 8)}`;
  const sb = await getReadySupabase();
  if (sb) {
    const { error } = await sb.from("portfolio_categories").upsert(
      { id, slug: input.slug, name: input.name, sort_order: input.sortOrder },
      { onConflict: "id" }
    );
    if (error) throw new Error(error.message);
    return { ...input, id };
  }

  const db = getDb();
  const existing = db.prepare(`SELECT id FROM portfolio_categories WHERE id = ?`).get(id);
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

export async function deletePortfolioCategory(id: string) {
  const sb = await getReadySupabase();
  if (sb) {
    const { error } = await sb.from("portfolio_categories").delete().eq("id", id);
    if (error) throw new Error(error.message);
    return;
  }
  const db = getDb();
  db.prepare(`DELETE FROM portfolio_categories WHERE id = ?`).run(id);
}

function mapProjectRow(r: Record<string, unknown>): PortfolioProject {
  const joinedCat = r.portfolio_categories as { name?: string } | null | undefined;
  return {
    id: String(r.id),
    categoryId: String(r.category_id || ""),
    categoryName: r.category_name
      ? String(r.category_name)
      : joinedCat?.name
      ? String(joinedCat.name)
      : undefined,
    slug: String(r.slug),
    title: String(r.title),
    clientName: String(r.client_name),
    summary: String(r.summary || ""),
    deliverables: safeParse(r.deliverables, []),
    metricsHighlight: String(r.metrics_highlight || ""),
    images: safeParse(r.images, []),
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

export async function listPortfolioProjects(
  includeDrafts = false
): Promise<PortfolioProject[]> {
  const sb = await getReadySupabase();
  if (sb) {
    let q = sb
      .from("portfolio_projects")
      .select("*, portfolio_categories(name)")
      .order("sort_order", { ascending: true });
    if (!includeDrafts) q = q.eq("status", "published");
    const { data, error } = await q;
    if (error) throw new Error(error.message);
    return (data || []).map((r) => mapProjectRow(r as Record<string, unknown>));
  }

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

export async function upsertPortfolioProject(
  input: Omit<PortfolioProject, "id"> & { id?: string }
): Promise<PortfolioProject> {
  const id = input.id || `proj-${crypto.randomUUID().slice(0, 8)}`;
  const sb = await getReadySupabase();
  if (sb) {
    const { error } = await sb.from("portfolio_projects").upsert(
      {
        id,
        category_id: input.categoryId || null,
        slug: input.slug,
        title: input.title,
        client_name: input.clientName,
        summary: input.summary,
        deliverables: input.deliverables,
        metrics_highlight: input.metricsHighlight,
        images: input.images,
        video_url: input.videoUrl,
        testimonial_quote: input.testimonialQuote,
        testimonial_author: input.testimonialAuthor,
        testimonial_role: input.testimonialRole,
        live_url: input.liveUrl,
        is_featured: Boolean(input.isFeatured),
        status: input.status,
        sort_order: input.sortOrder,
      },
      { onConflict: "id" }
    );
    if (error) throw new Error(error.message);
    return { ...input, id };
  }

  const db = getDb();
  const existing = db.prepare(`SELECT id FROM portfolio_projects WHERE id = ?`).get(id);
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

export async function deletePortfolioProject(id: string) {
  const sb = await getReadySupabase();
  if (sb) {
    const { error } = await sb.from("portfolio_projects").delete().eq("id", id);
    if (error) throw new Error(error.message);
    return;
  }
  const db = getDb();
  db.prepare(`DELETE FROM portfolio_projects WHERE id = ?`).run(id);
}

// ============================================================================
// Team Members
// ============================================================================
function mapTeamRow(r: Record<string, unknown>): TeamMember {
  return {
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
  };
}

export async function listTeamMembers(includeDrafts = false): Promise<TeamMember[]> {
  const sb = await getReadySupabase();
  if (sb) {
    let q = sb.from("team_members").select("*").order("sort_order", { ascending: true });
    if (!includeDrafts) q = q.eq("status", "published");
    const { data, error } = await q;
    if (error) throw new Error(error.message);
    return (data || []).map((r) => mapTeamRow(r as Record<string, unknown>));
  }

  const db = getDb();
  const where = includeDrafts ? "" : "WHERE status = 'published'";
  const rows = db
    .prepare(`SELECT * FROM team_members ${where} ORDER BY sort_order ASC`)
    .all() as Record<string, unknown>[];
  return rows.map(mapTeamRow);
}

export async function upsertTeamMember(
  input: Omit<TeamMember, "id"> & { id?: string }
): Promise<TeamMember> {
  const id = input.id || `tm-${crypto.randomUUID().slice(0, 8)}`;
  const sb = await getReadySupabase();
  if (sb) {
    const { error } = await sb.from("team_members").upsert(
      {
        id,
        name: input.name,
        role: input.role,
        bio: input.bio,
        hover_sticker: input.hoverSticker,
        photo_url: input.photoUrl,
        is_founder: Boolean(input.isFounder),
        linkedin_url: input.linkedinUrl,
        status: input.status,
        sort_order: input.sortOrder,
      },
      { onConflict: "id" }
    );
    if (error) throw new Error(error.message);
    return { ...input, id };
  }

  const db = getDb();
  const existing = db.prepare(`SELECT id FROM team_members WHERE id = ?`).get(id);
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

export async function deleteTeamMember(id: string) {
  const sb = await getReadySupabase();
  if (sb) {
    const { error } = await sb.from("team_members").delete().eq("id", id);
    if (error) throw new Error(error.message);
    return;
  }
  const db = getDb();
  db.prepare(`DELETE FROM team_members WHERE id = ?`).run(id);
}

// ============================================================================
// Pricing Plans
// ============================================================================
function mapPricingRow(r: Record<string, unknown>): PricingPlan {
  return {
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
    features: safeParse(r.features, []),
    isHighlighted: Boolean(r.is_highlighted),
    isVisible: Boolean(r.is_visible),
    sortOrder: Number(r.sort_order || 0),
  };
}

const listPublishedPricingPlans = cachedPublished(
  async () => listPricingPlansDirect(false),
  ["cms-pricing-published"]
);

export async function listPricingPlans(includeHidden = false): Promise<PricingPlan[]> {
  return includeHidden ? listPricingPlansDirect(true) : listPublishedPricingPlans();
}

async function listPricingPlansDirect(includeHidden: boolean): Promise<PricingPlan[]> {
  const sb = await getReadySupabase();
  if (sb) {
    let q = sb.from("pricing_plans").select("*").order("sort_order", { ascending: true });
    if (!includeHidden) q = q.eq("is_visible", true);
    const { data, error } = await q;
    if (error) throw new Error(error.message);
    return (data || []).map((r) => mapPricingRow(r as Record<string, unknown>));
  }

  const db = getDb();
  const where = includeHidden ? "" : "WHERE is_visible = 1";
  const rows = db
    .prepare(`SELECT * FROM pricing_plans ${where} ORDER BY sort_order ASC`)
    .all() as Record<string, unknown>[];
  return rows.map(mapPricingRow);
}

export async function upsertPricingPlan(
  input: Omit<PricingPlan, "id"> & { id?: string }
): Promise<PricingPlan> {
  const id = input.id || `plan-${crypto.randomUUID().slice(0, 8)}`;
  const sb = await getReadySupabase();
  if (sb) {
    const { error } = await sb.from("pricing_plans").upsert(
      {
        id,
        billing_type: input.billingType,
        name: input.name,
        subtitle: input.subtitle,
        price_label: input.priceLabel,
        price_period: input.pricePeriod,
        billing_note: input.billingNote,
        badge: input.badge,
        cta_label: input.ctaLabel,
        cta_href: input.ctaHref,
        features: input.features,
        is_highlighted: Boolean(input.isHighlighted),
        is_visible: Boolean(input.isVisible),
        sort_order: input.sortOrder,
      },
      { onConflict: "id" }
    );
    if (error) throw new Error(error.message);
    return { ...input, id };
  }

  const db = getDb();
  const existing = db.prepare(`SELECT id FROM pricing_plans WHERE id = ?`).get(id);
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

export async function deletePricingPlan(id: string) {
  const sb = await getReadySupabase();
  if (sb) {
    const { error } = await sb.from("pricing_plans").delete().eq("id", id);
    if (error) throw new Error(error.message);
    return;
  }
  const db = getDb();
  db.prepare(`DELETE FROM pricing_plans WHERE id = ?`).run(id);
}

// ============================================================================
// Industries & Locations (Dynamic Programmatic SEO)
// ============================================================================
function mapIndustryRow(r: Record<string, unknown>): IndustryItem {
  return {
    id: String(r.id),
    slug: String(r.slug),
    name: String(r.name),
    headline: String(r.headline || ""),
    description: String(r.description || ""),
    challenges: safeParse(r.challenges, []),
    solutions: safeParse(r.solutions, []),
    seoTitle: String(r.seo_title || ""),
    seoDescription: String(r.seo_description || ""),
    status: (r.status as PublishStatus) || "published",
    sortOrder: Number(r.sort_order || 0),
  };
}

const listPublishedIndustries = cachedPublished(
  async () => listIndustriesDirect(false),
  ["cms-industries-published"]
);

const listIndustriesCached = cache(async (includeDrafts: boolean): Promise<IndustryItem[]> => {
  return includeDrafts ? listIndustriesDirect(true) : listPublishedIndustries();
});

async function listIndustriesDirect(includeDrafts: boolean): Promise<IndustryItem[]> {
  const sb = await getReadySupabase();
  if (sb) {
    let q = sb.from("industries").select("*").order("sort_order", { ascending: true });
    if (!includeDrafts) q = q.eq("status", "published");
    const { data, error } = await q;
    if (error) throw new Error(error.message);
    return (data || []).map((r) => mapIndustryRow(r as Record<string, unknown>));
  }

  const db = getDb();
  const where = includeDrafts ? "" : "WHERE status = 'published'";
  const rows = db
    .prepare(`SELECT * FROM industries ${where} ORDER BY sort_order ASC`)
    .all() as Record<string, unknown>[];
  return rows.map(mapIndustryRow);
}

export async function listIndustries(includeDrafts = false): Promise<IndustryItem[]> {
  return listIndustriesCached(includeDrafts);
}

export async function getIndustryBySlug(slug: string): Promise<IndustryItem | null> {
  const list = await listIndustries(false);
  return list.find((i) => i.slug === slug) || null;
}

export async function upsertIndustry(
  input: Omit<IndustryItem, "id"> & { id?: string }
): Promise<IndustryItem> {
  const id = input.id || `ind-${crypto.randomUUID().slice(0, 8)}`;
  const sb = await getReadySupabase();
  if (sb) {
    const { error } = await sb.from("industries").upsert(
      {
        id,
        slug: input.slug,
        name: input.name,
        headline: input.headline,
        description: input.description,
        challenges: input.challenges,
        solutions: input.solutions,
        seo_title: input.seoTitle,
        seo_description: input.seoDescription,
        status: input.status,
        sort_order: input.sortOrder,
      },
      { onConflict: "id" }
    );
    if (error) throw new Error(error.message);
    return { ...input, id };
  }

  const db = getDb();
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

export async function deleteIndustry(id: string) {
  const sb = await getReadySupabase();
  if (sb) {
    const { error } = await sb.from("industries").delete().eq("id", id);
    if (error) throw new Error(error.message);
    return;
  }
  const db = getDb();
  db.prepare(`DELETE FROM industries WHERE id = ?`).run(id);
}

function mapLocationRow(r: Record<string, unknown>): LocationItem {
  return {
    id: String(r.id),
    slug: String(r.slug),
    city: String(r.city),
    regionGroup: String(r.region_group || "India"),
    headline: String(r.headline || ""),
    description: String(r.description || ""),
    highlights: safeParse(r.highlights, []),
    seoTitle: String(r.seo_title || ""),
    seoDescription: String(r.seo_description || ""),
    status: (r.status as PublishStatus) || "published",
    sortOrder: Number(r.sort_order || 0),
  };
}

const listPublishedLocations = cachedPublished(
  async () => listLocationsDirect(false),
  ["cms-locations-published"]
);

const listLocationsCached = cache(async (includeDrafts: boolean): Promise<LocationItem[]> => {
  return includeDrafts ? listLocationsDirect(true) : listPublishedLocations();
});

async function listLocationsDirect(includeDrafts: boolean): Promise<LocationItem[]> {
  const sb = await getReadySupabase();
  if (sb) {
    let q = sb.from("locations").select("*").order("sort_order", { ascending: true });
    if (!includeDrafts) q = q.eq("status", "published");
    const { data, error } = await q;
    if (error) throw new Error(error.message);
    return (data || []).map((r) => mapLocationRow(r as Record<string, unknown>));
  }

  const db = getDb();
  const where = includeDrafts ? "" : "WHERE status = 'published'";
  const rows = db
    .prepare(`SELECT * FROM locations ${where} ORDER BY sort_order ASC`)
    .all() as Record<string, unknown>[];
  return rows.map(mapLocationRow);
}

export async function listLocations(includeDrafts = false): Promise<LocationItem[]> {
  return listLocationsCached(includeDrafts);
}

export async function getLocationBySlug(slug: string): Promise<LocationItem | null> {
  const list = await listLocations(false);
  return list.find((l) => l.slug === slug) || null;
}

export async function upsertLocation(
  input: Omit<LocationItem, "id"> & { id?: string }
): Promise<LocationItem> {
  const id = input.id || `loc-${crypto.randomUUID().slice(0, 8)}`;
  const sb = await getReadySupabase();
  if (sb) {
    const { error } = await sb.from("locations").upsert(
      {
        id,
        slug: input.slug,
        city: input.city,
        region_group: input.regionGroup,
        headline: input.headline,
        description: input.description,
        highlights: input.highlights,
        seo_title: input.seoTitle,
        seo_description: input.seoDescription,
        status: input.status,
        sort_order: input.sortOrder,
      },
      { onConflict: "id" }
    );
    if (error) throw new Error(error.message);
    return { ...input, id };
  }

  const db = getDb();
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

export async function deleteLocation(id: string) {
  const sb = await getReadySupabase();
  if (sb) {
    const { error } = await sb.from("locations").delete().eq("id", id);
    if (error) throw new Error(error.message);
    return;
  }
  const db = getDb();
  db.prepare(`DELETE FROM locations WHERE id = ?`).run(id);
}

// ============================================================================
// SEO Entries
// ============================================================================
function mapSeoRow(r: Record<string, unknown>): SeoEntry {
  return {
    path: String(r.path),
    title: String(r.title),
    description: String(r.description || ""),
    ogImage: r.og_image ? String(r.og_image) : null,
    canonicalUrl: r.canonical_url ? String(r.canonical_url) : null,
    robots: String(r.robots || "index, follow"),
    structuredData:
      typeof r.structured_data === "string"
        ? r.structured_data
        : r.structured_data
        ? JSON.stringify(r.structured_data)
        : "",
    updatedAt: String(r.updated_at),
  };
}

export async function listSeoEntries(): Promise<SeoEntry[]> {
  const sb = await getReadySupabase();
  if (sb) {
    const { data, error } = await sb
      .from("seo_entries")
      .select("*")
      .order("path", { ascending: true });
    if (error) throw new Error(error.message);
    return (data || []).map((r) => mapSeoRow(r as Record<string, unknown>));
  }

  const db = getDb();
  const rows = db
    .prepare(`SELECT * FROM seo_entries ORDER BY path ASC`)
    .all() as Record<string, unknown>[];
  return rows.map(mapSeoRow);
}

const getSeoForPathCached = cache(
  cachedPublished(
    async (path: string): Promise<SeoEntry | null> => {
      const sb = await getReadySupabase();
      if (sb) {
        const { data, error } = await sb
          .from("seo_entries")
          .select("*")
          .eq("path", path)
          .maybeSingle();
        if (error) throw new Error(error.message);
        return data ? mapSeoRow(data as Record<string, unknown>) : null;
      }

      const db = getDb();
      const row = db
        .prepare(`SELECT * FROM seo_entries WHERE path = ?`)
        .get(path) as Record<string, unknown> | undefined;
      return row ? mapSeoRow(row) : null;
    },
    ["cms-seo-by-path"]
  )
);

export async function getSeoForPath(path: string): Promise<SeoEntry | null> {
  return getSeoForPathCached(path);
}

export async function upsertSeoEntry(
  input: Omit<SeoEntry, "updatedAt">
): Promise<SeoEntry> {
  const now = new Date().toISOString();
  const sb = await getReadySupabase();
  if (sb) {
    const { error } = await sb.from("seo_entries").upsert(
      {
        path: input.path,
        title: input.title,
        description: input.description,
        og_image: input.ogImage,
        canonical_url: input.canonicalUrl,
        robots: input.robots,
        structured_data: input.structuredData,
        updated_at: now,
      },
      { onConflict: "path" }
    );
    if (error) throw new Error(error.message);
    return { ...input, updatedAt: now };
  }

  const db = getDb();
  const existing = db.prepare(`SELECT path FROM seo_entries WHERE path = ?`).get(input.path);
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

export async function deleteSeoEntry(path: string) {
  const sb = await getReadySupabase();
  if (sb) {
    const { error } = await sb.from("seo_entries").delete().eq("path", path);
    if (error) throw new Error(error.message);
    return;
  }
  const db = getDb();
  db.prepare(`DELETE FROM seo_entries WHERE path = ?`).run(path);
}

// ============================================================================
// Media Library
// ============================================================================
function mapMediaRow(r: Record<string, unknown>): MediaAsset {
  return {
    id: String(r.id),
    fileName: String(r.file_name),
    url: String(r.url),
    mimeType: String(r.mime_type),
    sizeBytes: Number(r.size_bytes || 0),
    folder: String(r.folder || "general"),
    altText: String(r.alt_text || ""),
    createdAt: String(r.created_at),
  };
}

export async function listMediaAssets(folder?: string): Promise<MediaAsset[]> {
  const sb = await getReadySupabase();
  if (sb) {
    let q = sb.from("media_assets").select("*").order("created_at", { ascending: false });
    if (folder && folder !== "all") q = q.eq("folder", folder);
    const { data, error } = await q;
    if (error) throw new Error(error.message);
    return (data || []).map((r) => mapMediaRow(r as Record<string, unknown>));
  }

  const db = getDb();
  const rows = (
    folder && folder !== "all"
      ? db
          .prepare(`SELECT * FROM media_assets WHERE folder = ? ORDER BY created_at DESC`)
          .all(folder)
      : db.prepare(`SELECT * FROM media_assets ORDER BY created_at DESC`).all()
  ) as Record<string, unknown>[];

  return rows.map(mapMediaRow);
}

export async function createMediaAsset(
  input: Omit<MediaAsset, "id" | "createdAt">
): Promise<MediaAsset> {
  const id = `med-${crypto.randomUUID().slice(0, 8)}`;
  const now = new Date().toISOString();
  const sb = await getReadySupabase();
  if (sb) {
    const { error } = await sb.from("media_assets").insert({
      id,
      file_name: input.fileName,
      url: input.url,
      mime_type: input.mimeType,
      size_bytes: input.sizeBytes,
      folder: input.folder,
      alt_text: input.altText,
      created_at: now,
    });
    if (error) throw new Error(error.message);
    return { ...input, id, createdAt: now };
  }

  const db = getDb();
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

export async function updateMediaAsset(
  id: string,
  patch: { altText?: string; folder?: string; url?: string; fileName?: string; mimeType?: string; sizeBytes?: number }
): Promise<MediaAsset | null> {
  const sb = await getReadySupabase();
  if (sb) {
    const { data: current } = await sb
      .from("media_assets")
      .select("*")
      .eq("id", id)
      .maybeSingle();
    if (!current) return null;
    const next = {
      alt_text: patch.altText ?? String(current.alt_text),
      folder: patch.folder ?? String(current.folder),
      url: patch.url ?? String(current.url),
      file_name: patch.fileName ?? String(current.file_name),
      mime_type: patch.mimeType ?? String(current.mime_type),
      size_bytes: patch.sizeBytes ?? Number(current.size_bytes || 0),
    };
    const { data: updated, error } = await sb
      .from("media_assets")
      .update(next)
      .eq("id", id)
      .select("*")
      .single();
    if (error) throw new Error(error.message);
    return mapMediaRow(updated as Record<string, unknown>);
  }

  const db = getDb();
  const current = db.prepare(`SELECT * FROM media_assets WHERE id = ?`).get(id) as
    | Record<string, unknown>
    | undefined;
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
  const updated = db.prepare(`SELECT * FROM media_assets WHERE id = ?`).get(id) as Record<string, unknown>;
  return mapMediaRow(updated);
}

export async function getMediaAssetById(id: string): Promise<MediaAsset | null> {
  const sb = await getReadySupabase();
  if (sb) {
    const { data } = await sb.from("media_assets").select("*").eq("id", id).maybeSingle();
    return data ? mapMediaRow(data as Record<string, unknown>) : null;
  }
  const db = getDb();
  const row = db.prepare(`SELECT * FROM media_assets WHERE id = ?`).get(id) as
    | Record<string, unknown>
    | undefined;
  return row ? mapMediaRow(row) : null;
}

export async function deleteMediaAsset(id: string): Promise<MediaAsset | null> {
  const sb = await getReadySupabase();
  if (sb) {
    const { data: row } = await sb.from("media_assets").select("*").eq("id", id).maybeSingle();
    if (!row) return null;
    const { error } = await sb.from("media_assets").delete().eq("id", id);
    if (error) throw new Error(error.message);
    return mapMediaRow(row as Record<string, unknown>);
  }

  const db = getDb();
  const row = db.prepare(`SELECT * FROM media_assets WHERE id = ?`).get(id) as
    | Record<string, unknown>
    | undefined;
  if (!row) return null;
  db.prepare(`DELETE FROM media_assets WHERE id = ?`).run(id);
  return mapMediaRow(row);
}

// ============================================================================
// Leads CRM & Newsletter
// ============================================================================
function mapLeadRow(r: Record<string, unknown>): LeadRecord {
  return {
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
  };
}

export async function createLead(input: {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  serviceInterest?: string;
  message?: string;
  source?: string;
}): Promise<LeadRecord> {
  const cleanEmail = input.email.trim().toLowerCase();
  const cleanSource = input.source || "modal";
  const cleanMessage = (input.message || "").trim();
  const recentCutoff = new Date(Date.now() - 60_000).toISOString();

  const sb = await getReadySupabase();
  if (sb) {
    const { data: dup } = await sb
      .from("leads")
      .select("*")
      .eq("email", cleanEmail)
      .eq("source", cleanSource)
      .eq("message", cleanMessage)
      .gte("created_at", recentCutoff)
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle();
    if (dup) return mapLeadRow(dup as Record<string, unknown>);

    const id = `lead-${crypto.randomUUID().slice(0, 8)}`;
    const now = new Date().toISOString();
    const record = {
      id,
      name: input.name.trim(),
      email: cleanEmail,
      phone: (input.phone || "").trim(),
      company: (input.company || "").trim(),
      service_interest: (input.serviceInterest || "").trim(),
      message: cleanMessage,
      source: cleanSource,
      status: "New",
      internal_notes: "",
      created_at: now,
      updated_at: now,
    };
    const { error } = await sb.from("leads").insert(record);
    if (error) throw new Error(error.message);
    return mapLeadRow(record);
  }

  const db = getDb();
  const dup = db
    .prepare(
      `SELECT * FROM leads WHERE email = ? AND source = ? AND message = ? AND created_at >= ? ORDER BY created_at DESC LIMIT 1`
    )
    .get(cleanEmail, cleanSource, cleanMessage, recentCutoff) as
    | Record<string, unknown>
    | undefined;

  if (dup) return mapLeadRow(dup);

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

export async function listLeads(filter?: {
  status?: string;
  search?: string;
}): Promise<LeadRecord[]> {
  let mapped: LeadRecord[];
  const sb = await getReadySupabase();
  if (sb) {
    const { data, error } = await sb
      .from("leads")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) throw new Error(error.message);
    mapped = (data || []).map((r) => mapLeadRow(r as Record<string, unknown>));
  } else {
    const db = getDb();
    const rows = db
      .prepare(`SELECT * FROM leads ORDER BY created_at DESC`)
      .all() as Record<string, unknown>[];
    mapped = rows.map(mapLeadRow);
  }

  if (filter?.status && filter.status !== "All") {
    mapped = mapped.filter((r) => r.status === filter.status);
  }
  if (filter?.search) {
    const q = filter.search.toLowerCase();
    mapped = mapped.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        r.email.toLowerCase().includes(q) ||
        r.phone.toLowerCase().includes(q) ||
        r.company.toLowerCase().includes(q)
    );
  }
  return mapped;
}

export async function updateLead(
  id: string,
  patch: { status?: LeadStatus; internalNotes?: string }
): Promise<LeadRecord | null> {
  const now = new Date().toISOString();
  const sb = await getReadySupabase();
  if (sb) {
    const { data: row } = await sb.from("leads").select("*").eq("id", id).maybeSingle();
    if (!row) return null;
    const { data: updated, error } = await sb
      .from("leads")
      .update({
        status: patch.status ?? String(row.status),
        internal_notes: patch.internalNotes ?? String(row.internal_notes || ""),
        updated_at: now,
      })
      .eq("id", id)
      .select("*")
      .single();
    if (error) throw new Error(error.message);
    return mapLeadRow(updated as Record<string, unknown>);
  }

  const db = getDb();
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
  const updated = db.prepare(`SELECT * FROM leads WHERE id = ?`).get(id) as Record<string, unknown>;
  return mapLeadRow(updated);
}

export async function deleteLead(id: string) {
  const sb = await getReadySupabase();
  if (sb) {
    const { error } = await sb.from("leads").delete().eq("id", id);
    if (error) throw new Error(error.message);
    return;
  }
  const db = getDb();
  db.prepare(`DELETE FROM leads WHERE id = ?`).run(id);
}

export async function addNewsletterSubscriber(
  email: string,
  source = "footer"
): Promise<NewsletterSubscriber> {
  const cleanEmail = email.trim().toLowerCase();
  const sb = await getReadySupabase();
  if (sb) {
    const { data: existing } = await sb
      .from("newsletter_subscribers")
      .select("*")
      .eq("email", cleanEmail)
      .maybeSingle();
    if (existing) {
      await sb
        .from("newsletter_subscribers")
        .update({ status: "active" })
        .eq("id", existing.id);
      return {
        id: String(existing.id),
        email: cleanEmail,
        source: String(existing.source || "footer"),
        status: "active",
        createdAt: String(existing.created_at),
      };
    }
    const id = `sub-${crypto.randomUUID().slice(0, 8)}`;
    const now = new Date().toISOString();
    const { error } = await sb.from("newsletter_subscribers").insert({
      id,
      email: cleanEmail,
      source,
      status: "active",
      created_at: now,
    });
    if (error) throw new Error(error.message);
    return { id, email: cleanEmail, source, status: "active", createdAt: now };
  }

  const db = getDb();
  const existing = db
    .prepare(`SELECT * FROM newsletter_subscribers WHERE email = ?`)
    .get(cleanEmail) as Record<string, unknown> | undefined;

  if (existing) {
    db.prepare(`UPDATE newsletter_subscribers SET status = 'active' WHERE id = ?`).run(
      String(existing.id)
    );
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

export async function listNewsletterSubscribers(): Promise<NewsletterSubscriber[]> {
  const sb = await getReadySupabase();
  if (sb) {
    const { data, error } = await sb
      .from("newsletter_subscribers")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) throw new Error(error.message);
    return (data || []).map((r) => ({
      id: String(r.id),
      email: String(r.email),
      source: String(r.source || "footer"),
      status: (r.status as "active" | "unsubscribed") || "active",
      createdAt: String(r.created_at),
    }));
  }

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

export async function deleteNewsletterSubscriber(id: string) {
  const sb = await getReadySupabase();
  if (sb) {
    const { error } = await sb.from("newsletter_subscribers").delete().eq("id", id);
    if (error) throw new Error(error.message);
    return;
  }
  const db = getDb();
  db.prepare(`DELETE FROM newsletter_subscribers WHERE id = ?`).run(id);
}

// ============================================================================
// Dashboard Overview + Backups
// ============================================================================
export async function getDashboardOverview(): Promise<DashboardOverview> {
  const [leads, subsRaw, services, projects, team, media, site, blogPosts] =
    await Promise.all([
      listLeads(),
      listNewsletterSubscribers(),
      listServices(true),
      listPortfolioProjects(true),
      listTeamMembers(true),
      listMediaAssets(),
      getSiteConfig({ draft: true }),
      listBlogPosts(true),
    ]);
  const subs = subsRaw.filter((s) => s.status === "active");

  let draftSlugs: string[] = [];
  const sb = await getReadySupabase();
  if (sb) {
    const { data } = await sb
      .from("cms_pages")
      .select("slug")
      .eq("has_unpublished_changes", true);
    draftSlugs = (data || []).map((p) => String(p.slug));
  } else {
    const db = getDb();
    const draftPages = db
      .prepare(`SELECT slug FROM cms_pages WHERE has_unpublished_changes = 1`)
      .all() as { slug: string }[];
    draftSlugs = draftPages.map((p) => p.slug);
  }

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
    publishedBlogPosts: blogPosts.filter((b) => b.status === "published").length,
    totalBlogPosts: blogPosts.length,
    hasUnpublishedSiteConfig: site.hasUnpublishedChanges,
    hasUnpublishedPages: draftSlugs,
  };
}

// ============================================================================
// Blog Posts
// ============================================================================
function estimateReadingTime(markdown: string): number {
  const words = markdown.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

function mapBlogPostRow(r: Record<string, unknown>): BlogPost {
  return {
    id: String(r.id),
    slug: String(r.slug),
    title: String(r.title),
    excerpt: String(r.excerpt || ""),
    contentMarkdown: String(r.content_markdown || ""),
    coverImageUrl: r.cover_image_url ? String(r.cover_image_url) : null,
    coverImageAlt: String(r.cover_image_alt || ""),
    category: String(r.category || "Guides"),
    tags: safeParse<string[]>(r.tags, []),
    authorName: String(r.author_name || "NextStep Team"),
    authorRole: String(r.author_role || "Digital Studio"),
    readingTimeMinutes: Number(r.reading_time_minutes || 3),
    focusKeyword: String(r.focus_keyword || ""),
    seoTitle: String(r.seo_title || ""),
    seoDescription: String(r.seo_description || ""),
    canonicalUrl: String(r.canonical_url || ""),
    ogImage: r.og_image ? String(r.og_image) : null,
    faqs: safeParse(r.faqs, []),
    isFeatured: Boolean(r.is_featured),
    status: (r.status as PublishStatus) || "draft",
    publishedAt: r.published_at ? String(r.published_at) : null,
    createdAt: String(r.created_at || new Date().toISOString()),
    updatedAt: String(r.updated_at || new Date().toISOString()),
  };
}

export async function listBlogPosts(includeDrafts = false): Promise<BlogPost[]> {
  const sb = await getReadySupabase();
  if (sb) {
    let q = sb
      .from("blog_posts")
      .select("*")
      .order("published_at", { ascending: false, nullsFirst: false })
      .order("created_at", { ascending: false });
    if (!includeDrafts) q = q.eq("status", "published");
    const { data, error } = await q;
    if (error) {
      // Gracefully return empty until migration 003 runs in Supabase
      return [];
    }
    return (data || []).map(mapBlogPostRow);
  }

  const db = getDb();
  const where = includeDrafts ? "" : `WHERE status = 'published'`;
  const rows = db
    .prepare(
      `SELECT * FROM blog_posts ${where} ORDER BY COALESCE(published_at, created_at) DESC`
    )
    .all() as Record<string, unknown>[];
  return rows.map(mapBlogPostRow);
}

export async function getBlogPostBySlug(
  slug: string,
  includeDraft = false
): Promise<BlogPost | null> {
  const sb = await getReadySupabase();
  if (sb) {
    let q = sb.from("blog_posts").select("*").eq("slug", slug);
    if (!includeDraft) q = q.eq("status", "published");
    const { data, error } = await q.maybeSingle();
    if (error || !data) return null;
    return mapBlogPostRow(data);
  }

  const db = getDb();
  const where = includeDraft
    ? `WHERE slug = ?`
    : `WHERE slug = ? AND status = 'published'`;
  const row = db.prepare(`SELECT * FROM blog_posts ${where}`).get(slug) as
    | Record<string, unknown>
    | undefined;
  return row ? mapBlogPostRow(row) : null;
}

export async function upsertBlogPost(
  input: Omit<BlogPost, "id" | "createdAt" | "updatedAt" | "readingTimeMinutes"> & {
    id?: string;
    readingTimeMinutes?: number;
    createdAt?: string;
    updatedAt?: string;
  }
): Promise<BlogPost> {
  const now = new Date().toISOString();
  const id = input.id || `post-${crypto.randomUUID().slice(0, 8)}`;
  const readingTimeMinutes =
    input.readingTimeMinutes || estimateReadingTime(input.contentMarkdown || "");
  const publishedAt =
    input.status === "published" ? input.publishedAt || now : input.publishedAt || null;

  const cleanSlug =
    input.slug
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, "-")
      .replace(/^-+|-+$/g, "") || id;

  const sb = await getReadySupabase();
  if (sb) {
    const { data, error } = await sb
      .from("blog_posts")
      .upsert(
        {
          id,
          slug: cleanSlug,
          title: input.title,
          excerpt: input.excerpt,
          content_markdown: input.contentMarkdown,
          cover_image_url: input.coverImageUrl || null,
          cover_image_alt: input.coverImageAlt || "",
          category: input.category || "Guides",
          tags: input.tags || [],
          author_name: input.authorName || "NextStep Team",
          author_role: input.authorRole || "Digital Studio",
          reading_time_minutes: readingTimeMinutes,
          focus_keyword: input.focusKeyword || "",
          seo_title: input.seoTitle || "",
          seo_description: input.seoDescription || "",
          canonical_url: input.canonicalUrl || "",
          og_image: input.ogImage || null,
          faqs: input.faqs || [],
          is_featured: Boolean(input.isFeatured),
          status: input.status,
          published_at: publishedAt,
          updated_at: now,
        },
        { onConflict: "id" }
      )
      .select("*")
      .single();
    if (error) throw new Error(error.message);
    return mapBlogPostRow(data);
  }

  const db = getDb();
  const existing = db.prepare(`SELECT id, created_at FROM blog_posts WHERE id = ?`).get(id) as
    | { id: string; created_at: string }
    | undefined;
  const createdAt = existing?.created_at || input.createdAt || now;
  const args = [
    cleanSlug,
    input.title,
    input.excerpt,
    input.contentMarkdown,
    input.coverImageUrl || null,
    input.coverImageAlt || "",
    input.category || "Guides",
    JSON.stringify(input.tags || []),
    input.authorName || "NextStep Team",
    input.authorRole || "Digital Studio",
    readingTimeMinutes,
    input.focusKeyword || "",
    input.seoTitle || "",
    input.seoDescription || "",
    input.canonicalUrl || "",
    input.ogImage || null,
    JSON.stringify(input.faqs || []),
    input.isFeatured ? 1 : 0,
    input.status,
    publishedAt,
    now,
  ];

  if (existing) {
    db.prepare(
      `UPDATE blog_posts SET
        slug = ?, title = ?, excerpt = ?, content_markdown = ?,
        cover_image_url = ?, cover_image_alt = ?, category = ?, tags = ?,
        author_name = ?, author_role = ?, reading_time_minutes = ?,
        focus_keyword = ?, seo_title = ?, seo_description = ?, canonical_url = ?,
        og_image = ?, faqs = ?, is_featured = ?, status = ?, published_at = ?, updated_at = ?
       WHERE id = ?`
    ).run(...args, id);
  } else {
    db.prepare(
      `INSERT INTO blog_posts (
        id, slug, title, excerpt, content_markdown,
        cover_image_url, cover_image_alt, category, tags,
        author_name, author_role, reading_time_minutes,
        focus_keyword, seo_title, seo_description, canonical_url,
        og_image, faqs, is_featured, status, published_at, updated_at, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(id, ...args, createdAt);
  }

  return {
    id,
    slug: cleanSlug,
    title: input.title,
    excerpt: input.excerpt,
    contentMarkdown: input.contentMarkdown,
    coverImageUrl: input.coverImageUrl || null,
    coverImageAlt: input.coverImageAlt || "",
    category: input.category || "Guides",
    tags: input.tags || [],
    authorName: input.authorName || "NextStep Team",
    authorRole: input.authorRole || "Digital Studio",
    readingTimeMinutes,
    focusKeyword: input.focusKeyword || "",
    seoTitle: input.seoTitle || "",
    seoDescription: input.seoDescription || "",
    canonicalUrl: input.canonicalUrl || "",
    ogImage: input.ogImage || null,
    faqs: input.faqs || [],
    isFeatured: Boolean(input.isFeatured),
    status: input.status,
    publishedAt,
    createdAt,
    updatedAt: now,
  };
}

export async function deleteBlogPost(id: string) {
  const sb = await getReadySupabase();
  if (sb) {
    const { error } = await sb.from("blog_posts").delete().eq("id", id);
    if (error) throw new Error(error.message);
    return;
  }
  const db = getDb();
  db.prepare(`DELETE FROM blog_posts WHERE id = ?`).run(id);
}

export async function createBackupSnapshot(
  label: string,
  createdBy: string
): Promise<CmsBackup> {
  const id = `bak-${crypto.randomUUID().slice(0, 8)}`;
  const now = new Date().toISOString();

  const [
    siteConfig,
    homePage,
    aboutPage,
    teamPage,
    contactPage,
    serviceCategories,
    services,
    portfolioCategories,
    portfolioProjects,
    teamMembers,
    pricingPlans,
    industries,
    locations,
    seoEntries,
  ] = await Promise.all([
    getSiteConfig({ draft: true }),
    getHomePage(true),
    getAboutPage(true),
    getTeamPage(true),
    getContactPage(true),
    listServiceCategories(true),
    listServices(true),
    listPortfolioCategories(),
    listPortfolioProjects(true),
    listTeamMembers(true),
    listPricingPlans(true),
    listIndustries(true),
    listLocations(true),
    listSeoEntries(),
  ]);

  const snapshot = {
    siteConfig: siteConfig.data,
    homePage: homePage.data,
    aboutPage: aboutPage.data,
    teamPage: teamPage.data,
    contactPage: contactPage.data,
    serviceCategories,
    services,
    portfolioCategories,
    portfolioProjects,
    teamMembers,
    pricingPlans,
    industries,
    locations,
    seoEntries,
  };

  const sb = await getReadySupabase();
  if (sb) {
    const { error } = await sb.from("cms_backups").insert({
      id,
      label,
      created_by: createdBy,
      snapshot,
      created_at: now,
    });
    if (error) throw new Error(error.message);
  } else {
    const db = getDb();
    db.prepare(
      `INSERT INTO cms_backups (id, label, created_by, snapshot, created_at) VALUES (?, ?, ?, ?, ?)`
    ).run(id, label, createdBy, JSON.stringify(snapshot), now);
  }

  return { id, label, createdBy, createdAt: now, snapshot };
}

export async function listBackups(): Promise<CmsBackup[]> {
  const sb = await getReadySupabase();
  if (sb) {
    const { data, error } = await sb
      .from("cms_backups")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(20);
    if (error) throw new Error(error.message);
    return (data || []).map((r) => ({
      id: String(r.id),
      label: String(r.label),
      createdBy: String(r.created_by),
      createdAt: String(r.created_at),
      snapshot: safeParse(r.snapshot, {}),
    }));
  }

  const db = getDb();
  const rows = db
    .prepare(`SELECT * FROM cms_backups ORDER BY created_at DESC LIMIT 20`)
    .all() as Record<string, unknown>[];
  return rows.map((r) => ({
    id: String(r.id),
    label: String(r.label),
    createdBy: String(r.created_by),
    createdAt: String(r.created_at),
    snapshot: safeParse(r.snapshot, {}),
  }));
}

export async function restoreBackupSnapshot(backupId: string): Promise<boolean> {
  let rawSnap: unknown = null;
  const sb = await getReadySupabase();
  if (sb) {
    const { data } = await sb
      .from("cms_backups")
      .select("snapshot")
      .eq("id", backupId)
      .maybeSingle();
    rawSnap = data?.snapshot;
  } else {
    const db = getDb();
    const row = db
      .prepare(`SELECT snapshot FROM cms_backups WHERE id = ?`)
      .get(backupId) as { snapshot: string } | undefined;
    rawSnap = row?.snapshot;
  }

  if (!rawSnap) return false;

  const snap = safeParse<{
    siteConfig?: SiteConfigData;
    homePage?: HomepageData;
    aboutPage?: AboutPageData;
    teamPage?: TeamPageData;
    contactPage?: ContactPageData;
  }>(rawSnap, {});

  if (snap.siteConfig) await saveSiteConfig(snap.siteConfig, true);
  if (snap.homePage) await saveCmsPage("home", snap.homePage, true);
  if (snap.aboutPage) await saveCmsPage("about", snap.aboutPage, true);
  if (snap.teamPage) await saveCmsPage("team", snap.teamPage, true);
  if (snap.contactPage) await saveCmsPage("contact", snap.contactPage, true);
  return true;
}
