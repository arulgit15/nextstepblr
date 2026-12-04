import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";
import type { DatabaseSync as DatabaseSyncType } from "node:sqlite";
import {
  DEFAULT_ABOUT_PAGE,
  DEFAULT_CONTACT_PAGE,
  DEFAULT_HOMEPAGE,
  DEFAULT_INDUSTRIES,
  DEFAULT_LEGAL_PAGES,
  DEFAULT_LOCATIONS,
  DEFAULT_MEDIA_ASSETS,
  DEFAULT_PORTFOLIO_CATEGORIES,
  DEFAULT_PORTFOLIO_PROJECTS,
  DEFAULT_PRICING_PLANS,
  DEFAULT_SEO_ENTRIES,
  DEFAULT_SERVICE_CATEGORIES,
  DEFAULT_SERVICES,
  DEFAULT_SITE_CONFIG,
  DEFAULT_TEAM_MEMBERS,
  DEFAULT_TEAM_PAGE,
} from "@/lib/default-seed";

function resolveWritableDataDir(): string {
  if (process.env.VERCEL) {
    return path.join(os.tmpdir(), "nextstep-data");
  }
  const preferred = path.join(process.cwd(), "data");
  try {
    if (!fs.existsSync(preferred)) {
      fs.mkdirSync(preferred, { recursive: true });
    }
    fs.accessSync(preferred, fs.constants.W_OK);
    return preferred;
  } catch {
    return path.join(os.tmpdir(), "nextstep-data");
  }
}

const DATA_DIR = resolveWritableDataDir();
const DB_PATH = path.join(DATA_DIR, "nextstep.db");

declare global {
  var __nextstepSqliteDb: DatabaseSyncType | undefined;
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const [salt, key] = stored.split(":");
  if (!salt || !key) return false;
  const hashBuffer = crypto.scryptSync(password, salt, 64);
  const keyBuffer = Buffer.from(key, "hex");
  if (hashBuffer.length !== keyBuffer.length) return false;
  return crypto.timingSafeEqual(hashBuffer, keyBuffer);
}

function getSqliteModule() {
  const mod = process.getBuiltinModule("node:sqlite") as
    | typeof import("node:sqlite")
    | undefined;
  if (!mod) {
    throw new Error("Node built-in node:sqlite is unavailable in this runtime.");
  }
  return mod;
}

export function getDb(): DatabaseSyncType {
  if (globalThis.__nextstepSqliteDb) {
    return globalThis.__nextstepSqliteDb;
  }

  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }

  const { DatabaseSync } = getSqliteModule();
  const db = new DatabaseSync(DB_PATH);
  db.exec("PRAGMA journal_mode = WAL;");
  db.exec("PRAGMA foreign_keys = ON;");

  initializeSchema(db);
  seedIfEmpty(db);

  globalThis.__nextstepSqliteDb = db;
  return db;
}

function initializeSchema(db: DatabaseSyncType) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS admin_users (
      id TEXT PRIMARY KEY,
      email TEXT NOT NULL UNIQUE,
      full_name TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'editor',
      password_hash TEXT NOT NULL,
      is_active INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS site_config (
      id TEXT PRIMARY KEY,
      published_data TEXT NOT NULL,
      draft_data TEXT NOT NULL,
      has_unpublished_changes INTEGER NOT NULL DEFAULT 0,
      updated_at TEXT NOT NULL,
      published_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS cms_pages (
      slug TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      published_data TEXT NOT NULL,
      draft_data TEXT NOT NULL,
      has_unpublished_changes INTEGER NOT NULL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'published',
      updated_at TEXT NOT NULL,
      published_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS service_categories (
      id TEXT PRIMARY KEY,
      slug TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      short_description TEXT NOT NULL DEFAULT '',
      icon TEXT NOT NULL DEFAULT 'Sparkles',
      sort_order INTEGER NOT NULL DEFAULT 0,
      is_published INTEGER NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS services (
      id TEXT PRIMARY KEY,
      category_id TEXT REFERENCES service_categories(id) ON DELETE SET NULL,
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      tagline TEXT NOT NULL DEFAULT '',
      short_description TEXT NOT NULL DEFAULT '',
      hero_badge TEXT NOT NULL DEFAULT 'NextStep Growth System',
      image_url TEXT,
      problem_title TEXT NOT NULL DEFAULT 'The Problem',
      problem_description TEXT NOT NULL DEFAULT '',
      what_it_is TEXT NOT NULL DEFAULT '',
      timeline_expectation TEXT NOT NULL DEFAULT '',
      deliverables TEXT NOT NULL DEFAULT '[]',
      process_steps TEXT NOT NULL DEFAULT '[]',
      monthly_metrics TEXT NOT NULL DEFAULT '[]',
      industries_served TEXT NOT NULL DEFAULT '[]',
      faqs TEXT NOT NULL DEFAULT '[]',
      seo_title TEXT NOT NULL DEFAULT '',
      seo_description TEXT NOT NULL DEFAULT '',
      is_featured INTEGER NOT NULL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'published',
      sort_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS portfolio_categories (
      id TEXT PRIMARY KEY,
      slug TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS portfolio_projects (
      id TEXT PRIMARY KEY,
      category_id TEXT REFERENCES portfolio_categories(id) ON DELETE SET NULL,
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      client_name TEXT NOT NULL,
      summary TEXT NOT NULL DEFAULT '',
      deliverables TEXT NOT NULL DEFAULT '[]',
      metrics_highlight TEXT NOT NULL DEFAULT '',
      images TEXT NOT NULL DEFAULT '[]',
      video_url TEXT,
      testimonial_quote TEXT NOT NULL DEFAULT '',
      testimonial_author TEXT NOT NULL DEFAULT '',
      testimonial_role TEXT NOT NULL DEFAULT '',
      live_url TEXT,
      is_featured INTEGER NOT NULL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'published',
      sort_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS team_members (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      role TEXT NOT NULL,
      bio TEXT NOT NULL DEFAULT '',
      hover_sticker TEXT NOT NULL DEFAULT '',
      photo_url TEXT,
      is_founder INTEGER NOT NULL DEFAULT 0,
      linkedin_url TEXT,
      status TEXT NOT NULL DEFAULT 'published',
      sort_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS pricing_plans (
      id TEXT PRIMARY KEY,
      billing_type TEXT NOT NULL,
      name TEXT NOT NULL,
      subtitle TEXT NOT NULL DEFAULT '',
      price_label TEXT NOT NULL,
      price_period TEXT NOT NULL DEFAULT '',
      billing_note TEXT NOT NULL DEFAULT '',
      badge TEXT NOT NULL DEFAULT '',
      cta_label TEXT NOT NULL DEFAULT 'Start plan',
      cta_href TEXT NOT NULL DEFAULT '/contact',
      features TEXT NOT NULL DEFAULT '[]',
      is_highlighted INTEGER NOT NULL DEFAULT 0,
      is_visible INTEGER NOT NULL DEFAULT 1,
      sort_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS industries (
      id TEXT PRIMARY KEY,
      slug TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      headline TEXT NOT NULL DEFAULT '',
      description TEXT NOT NULL DEFAULT '',
      challenges TEXT NOT NULL DEFAULT '[]',
      solutions TEXT NOT NULL DEFAULT '[]',
      seo_title TEXT NOT NULL DEFAULT '',
      seo_description TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'published',
      sort_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS locations (
      id TEXT PRIMARY KEY,
      slug TEXT NOT NULL UNIQUE,
      city TEXT NOT NULL,
      region_group TEXT NOT NULL DEFAULT 'India',
      headline TEXT NOT NULL DEFAULT '',
      description TEXT NOT NULL DEFAULT '',
      highlights TEXT NOT NULL DEFAULT '[]',
      seo_title TEXT NOT NULL DEFAULT '',
      seo_description TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'published',
      sort_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS seo_entries (
      path TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      description TEXT NOT NULL DEFAULT '',
      og_image TEXT,
      canonical_url TEXT,
      robots TEXT NOT NULL DEFAULT 'index, follow',
      structured_data TEXT NOT NULL DEFAULT '',
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS media_assets (
      id TEXT PRIMARY KEY,
      file_name TEXT NOT NULL,
      url TEXT NOT NULL,
      mime_type TEXT NOT NULL,
      size_bytes INTEGER NOT NULL DEFAULT 0,
      folder TEXT NOT NULL DEFAULT 'general',
      alt_text TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS leads (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL DEFAULT '',
      company TEXT NOT NULL DEFAULT '',
      service_interest TEXT NOT NULL DEFAULT '',
      message TEXT NOT NULL DEFAULT '',
      source TEXT NOT NULL DEFAULT 'modal',
      status TEXT NOT NULL DEFAULT 'New',
      internal_notes TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS newsletter_subscribers (
      id TEXT PRIMARY KEY,
      email TEXT NOT NULL UNIQUE,
      source TEXT NOT NULL DEFAULT 'footer',
      status TEXT NOT NULL DEFAULT 'active',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS cms_backups (
      id TEXT PRIMARY KEY,
      label TEXT NOT NULL,
      created_by TEXT NOT NULL DEFAULT 'system',
      snapshot TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS blog_posts (
      id TEXT PRIMARY KEY,
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      excerpt TEXT NOT NULL DEFAULT '',
      content_markdown TEXT NOT NULL DEFAULT '',
      cover_image_url TEXT,
      cover_image_alt TEXT NOT NULL DEFAULT '',
      category TEXT NOT NULL DEFAULT 'Guides',
      tags TEXT NOT NULL DEFAULT '[]',
      author_name TEXT NOT NULL DEFAULT 'NextStep Team',
      author_role TEXT NOT NULL DEFAULT 'Digital Studio',
      reading_time_minutes INTEGER NOT NULL DEFAULT 3,
      focus_keyword TEXT NOT NULL DEFAULT '',
      seo_title TEXT NOT NULL DEFAULT '',
      seo_description TEXT NOT NULL DEFAULT '',
      canonical_url TEXT NOT NULL DEFAULT '',
      og_image TEXT,
      faqs TEXT NOT NULL DEFAULT '[]',
      is_featured INTEGER NOT NULL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'draft',
      published_at TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_services_lookup ON services(slug, status, category_id);
    CREATE INDEX IF NOT EXISTS idx_portfolio_lookup ON portfolio_projects(slug, status, category_id);
    CREATE INDEX IF NOT EXISTS idx_team_lookup ON team_members(status, is_founder, sort_order);
    CREATE INDEX IF NOT EXISTS idx_pricing_lookup ON pricing_plans(billing_type, is_visible, sort_order);
    CREATE INDEX IF NOT EXISTS idx_leads_status_date ON leads(status, created_at);
    CREATE INDEX IF NOT EXISTS idx_industries_lookup ON industries(slug, status);
    CREATE INDEX IF NOT EXISTS idx_locations_lookup ON locations(slug, status);
    CREATE INDEX IF NOT EXISTS idx_blog_posts_lookup ON blog_posts(slug, status, published_at);
  `);
}

function seedIfEmpty(db: DatabaseSyncType) {
  const now = new Date().toISOString();

  // Seed default super admin if no users exist
  const userCount = db.prepare("SELECT COUNT(*) as c FROM admin_users").get() as {
    c: number;
  };
  if (userCount.c === 0) {
    const email = process.env.ADMIN_DEFAULT_EMAIL || "admin@nextstep.agency";
    const pass = process.env.ADMIN_DEFAULT_PASSWORD || "NextStep@2026!";
    db.prepare(
      `INSERT INTO admin_users (id, email, full_name, role, password_hash, is_active, created_at)
       VALUES (?, ?, ?, ?, ?, 1, ?)`
    ).run(
      "ns-seeded-super-admin",
      email.trim().toLowerCase(),
      "NextStep Administrator",
      "super_admin",
      hashPassword(pass),
      now
    );
  }

  // Seed site_config
  const cfgCount = db.prepare("SELECT COUNT(*) as c FROM site_config").get() as {
    c: number;
  };
  if (cfgCount.c === 0) {
    const json = JSON.stringify(DEFAULT_SITE_CONFIG);
    db.prepare(
      `INSERT INTO site_config (id, published_data, draft_data, has_unpublished_changes, updated_at, published_at)
       VALUES ('default', ?, ?, 0, ?, ?)`
    ).run(json, json, now, now);
  } else {
    // Auto-migrate legacy SVG placeholder logo to the cropped NextStep header logo
    const cfgRow = db
      .prepare("SELECT published_data, draft_data FROM site_config WHERE id = 'default'")
      .get() as { published_data: string; draft_data: string } | undefined;
    if (cfgRow) {
      let changed = false;
      const migrate = (raw: string) => {
        try {
          const parsed = JSON.parse(raw);
          if (parsed?.brand?.logoUrl === "/images/nextstep-mark.svg") {
            parsed.brand.logoUrl = "/logo/nextstep-header.png";
            changed = true;
          }
          if (parsed?.contact?.email === "hello@nextstep.agency") {
            parsed.contact.email = "nextstepblr@gmail.com";
            changed = true;
          }
          if (parsed?.contact?.phone === "+91 98450 72190") {
            parsed.contact.phone = "+91 79 7572 5630";
            changed = true;
          }
          if (parsed?.seoDefaults?.defaultOgImage === "/images/og-nextstep.svg") {
            parsed.seoDefaults.defaultOgImage = "/images/og-nextstep.png";
            changed = true;
          }
          return JSON.stringify(parsed);
        } catch {
          return raw;
        }
      };
      const nextPub = migrate(cfgRow.published_data);
      const nextDraft = migrate(cfgRow.draft_data);
      if (changed) {
        db.prepare(
          `UPDATE site_config SET published_data = ?, draft_data = ?, updated_at = ? WHERE id = 'default'`
        ).run(nextPub, nextDraft, now);
      }
    }
  }

  // Seed cms_pages
  const pagesCount = db.prepare("SELECT COUNT(*) as c FROM cms_pages").get() as {
    c: number;
  };
  if (pagesCount.c === 0) {
    const insertPage = db.prepare(
      `INSERT INTO cms_pages (slug, title, published_data, draft_data, has_unpublished_changes, status, updated_at, published_at)
       VALUES (?, ?, ?, ?, 0, 'published', ?, ?)`
    );
    const homeJson = JSON.stringify(DEFAULT_HOMEPAGE);
    insertPage.run("home", "Homepage", homeJson, homeJson, now, now);

    const aboutJson = JSON.stringify(DEFAULT_ABOUT_PAGE);
    insertPage.run("about", "About Page", aboutJson, aboutJson, now, now);

    const teamJson = JSON.stringify(DEFAULT_TEAM_PAGE);
    insertPage.run("team", "Team Page", teamJson, teamJson, now, now);

    for (const [slug, data] of Object.entries(DEFAULT_LEGAL_PAGES)) {
      const legalJson = JSON.stringify(data);
      insertPage.run(slug, data.title, legalJson, legalJson, now, now);
    }
  }

  // Ensure Contact page exists even on previously seeded databases
  const hasContactPage = db
    .prepare("SELECT slug FROM cms_pages WHERE slug = 'contact'")
    .get();
  if (!hasContactPage) {
    const contactJson = JSON.stringify(DEFAULT_CONTACT_PAGE);
    db.prepare(
      `INSERT INTO cms_pages (slug, title, published_data, draft_data, has_unpublished_changes, status, updated_at, published_at)
       VALUES ('contact', 'Contact Page', ?, ?, 0, 'published', ?, ?)`
    ).run(contactJson, contactJson, now, now);
  }

  // Seed service categories
  const catCount = db
    .prepare("SELECT COUNT(*) as c FROM service_categories")
    .get() as { c: number };
  if (catCount.c === 0) {
    const stmt = db.prepare(
      `INSERT INTO service_categories (id, slug, name, short_description, icon, sort_order, is_published)
       VALUES (?, ?, ?, ?, ?, ?, ?)`
    );
    for (const c of DEFAULT_SERVICE_CATEGORIES) {
      stmt.run(
        c.id,
        c.slug,
        c.name,
        c.shortDescription,
        c.icon,
        c.sortOrder,
        c.isPublished ? 1 : 0
      );
    }
  }

  // Seed services
  const svcCount = db.prepare("SELECT COUNT(*) as c FROM services").get() as {
    c: number;
  };
  if (svcCount.c === 0) {
    const stmt = db.prepare(
      `INSERT INTO services (
        id, category_id, slug, title, tagline, short_description, hero_badge, image_url,
        problem_title, problem_description, what_it_is, timeline_expectation,
        deliverables, process_steps, monthly_metrics, industries_served, faqs,
        seo_title, seo_description, is_featured, status, sort_order
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    );
    for (const s of DEFAULT_SERVICES) {
      stmt.run(
        s.id,
        s.categoryId,
        s.slug,
        s.title,
        s.tagline,
        s.shortDescription,
        s.heroBadge,
        s.imageUrl,
        s.problemTitle,
        s.problemDescription,
        s.whatItIs,
        s.timelineExpectation,
        JSON.stringify(s.deliverables),
        JSON.stringify(s.processSteps),
        JSON.stringify(s.monthlyMetrics),
        JSON.stringify(s.industriesServed),
        JSON.stringify(s.faqs),
        s.seoTitle,
        s.seoDescription,
        s.isFeatured ? 1 : 0,
        s.status,
        s.sortOrder
      );
    }
  }

  // Seed portfolio categories & projects
  const pCatCount = db
    .prepare("SELECT COUNT(*) as c FROM portfolio_categories")
    .get() as { c: number };
  if (pCatCount.c === 0) {
    const stmt = db.prepare(
      `INSERT INTO portfolio_categories (id, slug, name, sort_order) VALUES (?, ?, ?, ?)`
    );
    for (const c of DEFAULT_PORTFOLIO_CATEGORIES) {
      stmt.run(c.id, c.slug, c.name, c.sortOrder);
    }
  }

  const projCount = db
    .prepare("SELECT COUNT(*) as c FROM portfolio_projects")
    .get() as { c: number };
  if (projCount.c === 0) {
    const stmt = db.prepare(
      `INSERT INTO portfolio_projects (
        id, category_id, slug, title, client_name, summary, deliverables, metrics_highlight,
        images, video_url, testimonial_quote, testimonial_author, testimonial_role, live_url,
        is_featured, status, sort_order
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    );
    for (const p of DEFAULT_PORTFOLIO_PROJECTS) {
      stmt.run(
        p.id,
        p.categoryId,
        p.slug,
        p.title,
        p.clientName,
        p.summary,
        JSON.stringify(p.deliverables),
        p.metricsHighlight,
        JSON.stringify(p.images),
        p.videoUrl,
        p.testimonialQuote,
        p.testimonialAuthor,
        p.testimonialRole,
        p.liveUrl,
        p.isFeatured ? 1 : 0,
        p.status,
        p.sortOrder
      );
    }
  }

  // Seed team members
  const teamCount = db
    .prepare("SELECT COUNT(*) as c FROM team_members")
    .get() as { c: number };
  if (teamCount.c === 0) {
    const stmt = db.prepare(
      `INSERT INTO team_members (id, name, role, bio, hover_sticker, photo_url, is_founder, linkedin_url, status, sort_order)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    );
    for (const t of DEFAULT_TEAM_MEMBERS) {
      stmt.run(
        t.id,
        t.name,
        t.role,
        t.bio,
        t.hoverSticker,
        t.photoUrl,
        t.isFounder ? 1 : 0,
        t.linkedinUrl,
        t.status,
        t.sortOrder
      );
    }
  }

  // Seed pricing plans
  const pricingCount = db
    .prepare("SELECT COUNT(*) as c FROM pricing_plans")
    .get() as { c: number };
  if (pricingCount.c === 0) {
    const stmt = db.prepare(
      `INSERT INTO pricing_plans (
        id, billing_type, name, subtitle, price_label, price_period, billing_note,
        badge, cta_label, cta_href, features, is_highlighted, is_visible, sort_order
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    );
    for (const p of DEFAULT_PRICING_PLANS) {
      stmt.run(
        p.id,
        p.billingType,
        p.name,
        p.subtitle,
        p.priceLabel,
        p.pricePeriod,
        p.billingNote,
        p.badge,
        p.ctaLabel,
        p.ctaHref,
        JSON.stringify(p.features),
        p.isHighlighted ? 1 : 0,
        p.isVisible ? 1 : 0,
        p.sortOrder
      );
    }
  }

  // Seed industries & locations
  const indCount = db.prepare("SELECT COUNT(*) as c FROM industries").get() as {
    c: number;
  };
  if (indCount.c === 0) {
    const stmt = db.prepare(
      `INSERT INTO industries (id, slug, name, headline, description, challenges, solutions, seo_title, seo_description, status, sort_order)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    );
    for (const ind of DEFAULT_INDUSTRIES) {
      stmt.run(
        ind.id,
        ind.slug,
        ind.name,
        ind.headline,
        ind.description,
        JSON.stringify(ind.challenges),
        JSON.stringify(ind.solutions),
        ind.seoTitle,
        ind.seoDescription,
        ind.status,
        ind.sortOrder
      );
    }
  }

  const locCount = db.prepare("SELECT COUNT(*) as c FROM locations").get() as {
    c: number;
  };
  if (locCount.c === 0) {
    const stmt = db.prepare(
      `INSERT INTO locations (id, slug, city, region_group, headline, description, highlights, seo_title, seo_description, status, sort_order)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    );
    for (const loc of DEFAULT_LOCATIONS) {
      stmt.run(
        loc.id,
        loc.slug,
        loc.city,
        loc.regionGroup,
        loc.headline,
        loc.description,
        JSON.stringify(loc.highlights),
        loc.seoTitle,
        loc.seoDescription,
        loc.status,
        loc.sortOrder
      );
    }
  }

  // Seed media assets
  const mediaCount = db
    .prepare("SELECT COUNT(*) as c FROM media_assets")
    .get() as { c: number };
  if (mediaCount.c === 0) {
    const stmt = db.prepare(
      `INSERT INTO media_assets (id, file_name, url, mime_type, size_bytes, folder, alt_text, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    );
    for (const m of DEFAULT_MEDIA_ASSETS) {
      stmt.run(
        m.id,
        m.fileName,
        m.url,
        m.mimeType,
        m.sizeBytes,
        m.folder,
        m.altText,
        m.createdAt
      );
    }
  }

  // Seed SEO entries
  const seoCount = db.prepare("SELECT COUNT(*) as c FROM seo_entries").get() as {
    c: number;
  };
  if (seoCount.c === 0) {
    const stmt = db.prepare(
      `INSERT INTO seo_entries (path, title, description, og_image, canonical_url, robots, structured_data, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    );
    for (const s of DEFAULT_SEO_ENTRIES) {
      stmt.run(
        s.path,
        s.title,
        s.description,
        s.ogImage,
        s.canonicalUrl,
        s.robots,
        s.structuredData,
        s.updatedAt
      );
    }
  }
}
