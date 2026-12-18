import type { SupabaseClient } from "@supabase/supabase-js";
import { createSupabaseAdminClient, isSupabaseServerConfigured } from "@/lib/supabase/server";
import { hashPassword } from "@/lib/db/sqlite-db";
import {
  DEFAULT_ABOUT_PAGE,
  DEFAULT_CONTACT_PAGE,
  DEFAULT_HOMEPAGE,
  DEFAULT_INDUSTRIES,
  DEFAULT_LEGAL_PAGES,
  DEFAULT_MEDIA_ASSETS,
  DEFAULT_PORTFOLIO_CATEGORIES,
  DEFAULT_PORTFOLIO_PROJECTS,
  DEFAULT_PRICING_PLANS,
  LEGACY_PRICING_IDS,
  DEFAULT_SEO_ENTRIES,
  DEFAULT_SERVICE_CATEGORIES,
  DEFAULT_SERVICES,
  DEFAULT_SITE_CONFIG,
  DEFAULT_TEAM_MEMBERS,
  DEFAULT_TEAM_PAGE,
} from "@/lib/default-seed";

declare global {
  var __nextstepSupabaseState:
    | { status: "ready" | "unmigrated"; checkedAt: number }
    | undefined;
  var __nextstepSupabaseProbePromise: Promise<boolean> | undefined;
  var __nextstepSupabaseSeedPromise: Promise<void> | undefined;
}

async function seedSupabaseIfEmpty(sb: SupabaseClient) {
  const now = new Date().toISOString();

  // 1. Admin Users
  const { count: userCount } = await sb
    .from("admin_users")
    .select("id", { count: "exact", head: true });
  if ((userCount ?? 0) === 0) {
    const email = (process.env.ADMIN_DEFAULT_EMAIL || "admin@nextstep.agency").trim().toLowerCase();
    const pass = process.env.ADMIN_DEFAULT_PASSWORD || "NextStep@2026!";
    await sb.from("admin_users").upsert(
      {
        id: "ns-seeded-super-admin",
        email,
        full_name: "NextStep Administrator",
        role: "super_admin",
        password_hash: hashPassword(pass),
        is_active: true,
        created_at: now,
      },
      { onConflict: "email", ignoreDuplicates: true }
    );
  }

  // 2. Site Config
  const { count: cfgCount } = await sb
    .from("site_config")
    .select("id", { count: "exact", head: true });
  if ((cfgCount ?? 0) === 0) {
    await sb.from("site_config").upsert(
      {
        id: "default",
        published_data: DEFAULT_SITE_CONFIG,
        draft_data: DEFAULT_SITE_CONFIG,
        has_unpublished_changes: false,
        updated_at: now,
        published_at: now,
      },
      { onConflict: "id", ignoreDuplicates: true }
    );
  }

  // 3. CMS Pages (home, about, team, contact, legal)
  const { data: existingPages } = await sb.from("cms_pages").select("slug");
  const slugs = new Set((existingPages || []).map((p) => String(p.slug)));
  const pageSeeds: { slug: string; title: string; data: unknown }[] = [
    { slug: "home", title: "Homepage", data: DEFAULT_HOMEPAGE },
    { slug: "about", title: "About Page", data: DEFAULT_ABOUT_PAGE },
    { slug: "team", title: "Team Page", data: DEFAULT_TEAM_PAGE },
    { slug: "contact", title: "Contact Page", data: DEFAULT_CONTACT_PAGE },
    ...Object.entries(DEFAULT_LEGAL_PAGES).map(([slug, data]) => ({
      slug,
      title: data.title,
      data,
    })),
  ];
  const missingPages = pageSeeds
    .filter((p) => !slugs.has(p.slug))
    .map((p) => ({
      slug: p.slug,
      title: p.title,
      published_data: p.data,
      draft_data: p.data,
      has_unpublished_changes: false,
      status: "published",
      updated_at: now,
      published_at: now,
    }));
  if (missingPages.length > 0) {
    await sb.from("cms_pages").upsert(missingPages, { onConflict: "slug", ignoreDuplicates: true });
  }

  // 4. Service Categories & Services
  const { count: scCount } = await sb
    .from("service_categories")
    .select("id", { count: "exact", head: true });
  if ((scCount ?? 0) === 0) {
    await sb.from("service_categories").upsert(
      DEFAULT_SERVICE_CATEGORIES.map((c) => ({
        id: c.id,
        slug: c.slug,
        name: c.name,
        short_description: c.shortDescription,
        icon: c.icon,
        sort_order: c.sortOrder,
        is_published: c.isPublished,
      })),
      { onConflict: "id", ignoreDuplicates: true }
    );
  }

  const { count: srvCount } = await sb
    .from("services")
    .select("id", { count: "exact", head: true });
  if ((srvCount ?? 0) === 0) {
    await sb.from("services").upsert(
      DEFAULT_SERVICES.map((s) => ({
        id: s.id,
        category_id: s.categoryId,
        slug: s.slug,
        title: s.title,
        tagline: s.tagline,
        short_description: s.shortDescription,
        hero_badge: s.heroBadge,
        image_url: s.imageUrl,
        problem_title: s.problemTitle,
        problem_description: s.problemDescription,
        what_it_is: s.whatItIs,
        timeline_expectation: s.timelineExpectation,
        deliverables: s.deliverables,
        process_steps: s.processSteps,
        monthly_metrics: s.monthlyMetrics,
        industries_served: s.industriesServed,
        faqs: s.faqs,
        seo_title: s.seoTitle,
        seo_description: s.seoDescription,
        is_featured: s.isFeatured,
        status: s.status,
        sort_order: s.sortOrder,
      })),
      { onConflict: "id", ignoreDuplicates: true }
    );
  }

  // 5. Portfolio Categories & Projects
  const { count: pcCount } = await sb
    .from("portfolio_categories")
    .select("id", { count: "exact", head: true });
  if ((pcCount ?? 0) === 0) {
    await sb.from("portfolio_categories").upsert(
      DEFAULT_PORTFOLIO_CATEGORIES.map((c) => ({
        id: c.id,
        slug: c.slug,
        name: c.name,
        sort_order: c.sortOrder,
      })),
      { onConflict: "id", ignoreDuplicates: true }
    );
  }

  await sb
    .from("portfolio_projects")
    .delete()
    .in("id", ["proj-vizhitn"]);
  await sb
    .from("media_assets")
    .delete()
    .in("id", ["med-client-vizhitn"]);

  const { count: projCount } = await sb
    .from("portfolio_projects")
    .select("id", { count: "exact", head: true });
  if ((projCount ?? 0) === 0) {
    await sb.from("portfolio_projects").upsert(
      DEFAULT_PORTFOLIO_PROJECTS.map((p) => ({
        id: p.id,
        category_id: p.categoryId,
        slug: p.slug,
        title: p.title,
        client_name: p.clientName,
        summary: p.summary,
        deliverables: p.deliverables,
        metrics_highlight: p.metricsHighlight,
        images: p.images,
        video_url: p.videoUrl,
        testimonial_quote: p.testimonialQuote,
        testimonial_author: p.testimonialAuthor,
        testimonial_role: p.testimonialRole,
        live_url: p.liveUrl,
        is_featured: p.isFeatured,
        status: p.status,
        sort_order: p.sortOrder,
      })),
      { onConflict: "id", ignoreDuplicates: true }
    );
  }

  // 6. Team Members
  const { count: tmCount } = await sb
    .from("team_members")
    .select("id", { count: "exact", head: true });
  if ((tmCount ?? 0) === 0) {
    await sb.from("team_members").upsert(
      DEFAULT_TEAM_MEMBERS.map((t) => ({
        id: t.id,
        name: t.name,
        role: t.role,
        bio: t.bio,
        hover_sticker: t.hoverSticker,
        photo_url: t.photoUrl,
        is_founder: t.isFounder,
        linkedin_url: t.linkedinUrl,
        status: t.status,
        sort_order: t.sortOrder,
      })),
      { onConflict: "id", ignoreDuplicates: true }
    );
  }

  // 7. Pricing Plans (purge legacy plans if any, seed new 4-section catalogue if empty)
  await sb.from("pricing_plans").delete().in("id", LEGACY_PRICING_IDS);
  const { count: plCount } = await sb
    .from("pricing_plans")
    .select("id", { count: "exact", head: true });
  if ((plCount ?? 0) === 0) {
    const rows = DEFAULT_PRICING_PLANS.map((p) => ({
      id: p.id,
      billing_type: p.billingType,
      name: p.name,
      subtitle: p.subtitle,
      price_label: p.priceLabel,
      price_period: p.pricePeriod,
      billing_note: p.billingNote,
      badge: p.badge,
      cta_label: p.ctaLabel,
      cta_href: p.ctaHref,
      features: p.features,
      is_highlighted: p.isHighlighted,
      is_visible: p.isVisible,
      sort_order: p.sortOrder,
    }));
    const { error: upsertErr } = await sb
      .from("pricing_plans")
      .upsert(rows, { onConflict: "id", ignoreDuplicates: true });
    if (upsertErr && upsertErr.message.includes("billing_type")) {
      await sb.from("pricing_plans").upsert(
        rows.map((r) => ({
          ...r,
          billing_type:
            r.billing_type === "website" ||
            r.billing_type === "creative" ||
            r.billing_type === "videography"
              ? "bundle"
              : r.billing_type,
        })),
        { onConflict: "id", ignoreDuplicates: true }
      );
    }
  }

  // 8. Industries & Locations
  const { count: indCount } = await sb
    .from("industries")
    .select("id", { count: "exact", head: true });
  if ((indCount ?? 0) === 0) {
    await sb.from("industries").upsert(
      DEFAULT_INDUSTRIES.map((i) => ({
        id: i.id,
        slug: i.slug,
        name: i.name,
        headline: i.headline,
        description: i.description,
        challenges: i.challenges,
        solutions: i.solutions,
        seo_title: i.seoTitle,
        seo_description: i.seoDescription,
        status: i.status,
        sort_order: i.sortOrder,
      })),
      { onConflict: "id", ignoreDuplicates: true }
    );
  }

  // 9. Media Assets & SEO Entries
  const { count: medCount } = await sb
    .from("media_assets")
    .select("id", { count: "exact", head: true });
  if ((medCount ?? 0) === 0) {
    await sb.from("media_assets").upsert(
      DEFAULT_MEDIA_ASSETS.map((m) => ({
        id: m.id,
        file_name: m.fileName,
        url: m.url,
        mime_type: m.mimeType,
        size_bytes: m.sizeBytes,
        folder: m.folder,
        alt_text: m.altText,
        created_at: m.createdAt,
      })),
      { onConflict: "id", ignoreDuplicates: true }
    );
  }

  const { count: seoCount } = await sb
    .from("seo_entries")
    .select("path", { count: "exact", head: true });
  if ((seoCount ?? 0) === 0) {
    await sb.from("seo_entries").upsert(
      DEFAULT_SEO_ENTRIES.map((s) => ({
        path: s.path,
        title: s.title,
        description: s.description,
        og_image: s.ogImage,
        canonical_url: s.canonicalUrl,
        robots: s.robots,
        structured_data: s.structuredData,
        updated_at: s.updatedAt,
      })),
      { onConflict: "path", ignoreDuplicates: true }
    );
  }
}

export async function getReadySupabase(): Promise<SupabaseClient | null> {
  if (!isSupabaseServerConfigured()) return null;

  const cached = globalThis.__nextstepSupabaseState;
  if (cached?.status === "unmigrated" && Date.now() - cached.checkedAt < 15_000) {
    return null;
  }

  const sb = createSupabaseAdminClient();
  if (!sb) return null;

  if (cached?.status !== "ready") {
    if (!globalThis.__nextstepSupabaseProbePromise) {
      globalThis.__nextstepSupabaseProbePromise = Promise.all([
        sb.from("site_config").select("id").limit(1),
        sb.from("admin_users").select("id").limit(1),
      ])
        .then(([cfgCheck, adminCheck]) => {
          if (cfgCheck.error || adminCheck.error) {
            if (globalThis.__nextstepSupabaseState?.status !== "unmigrated") {
              console.warn(
                "[NextStep Supabase] Falling back to SQLite until supabase/migrations/002_cms_app_compat.sql is applied:",
                cfgCheck.error?.message || adminCheck.error?.message
              );
            }
            globalThis.__nextstepSupabaseState = {
              status: "unmigrated",
              checkedAt: Date.now(),
            };
            return false;
          }
          globalThis.__nextstepSupabaseState = {
            status: "ready",
            checkedAt: Date.now(),
          };
          return true;
        })
        .finally(() => {
          globalThis.__nextstepSupabaseProbePromise = undefined;
        });
    }
    const ready = await globalThis.__nextstepSupabaseProbePromise;
    if (!ready) return null;
  }

  if (!globalThis.__nextstepSupabaseSeedPromise) {
    globalThis.__nextstepSupabaseSeedPromise = seedSupabaseIfEmpty(sb).catch((err) => {
      globalThis.__nextstepSupabaseSeedPromise = undefined;
      console.error("[NextStep Supabase Seed Error]", err);
    });
  }
  await globalThis.__nextstepSupabaseSeedPromise;

  return sb;
}
