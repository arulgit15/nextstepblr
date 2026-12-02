-- ============================================================================
-- NextStep Digital Agency — Production PostgreSQL / Supabase Schema + RLS
-- ============================================================================

create extension if not exists "pgcrypto";

-- 1. Admin Users & RBAC Roles (mirrors auth.users in Supabase)
create table if not exists public.admin_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  full_name text not null,
  role text not null default 'editor' check (role in ('super_admin', 'admin', 'editor', 'viewer')),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Brand & Website Settings (Single-row JSONB store with draft & published states)
create table if not exists public.site_config (
  id text primary key default 'default',
  published_data jsonb not null,
  draft_data jsonb not null,
  has_unpublished_changes boolean not null default false,
  updated_by text,
  updated_at timestamptz not null default now(),
  published_at timestamptz not null default now()
);

-- 3. CMS Page Content (Home, About, Team Hero, Legal Pages — draft & published)
create table if not exists public.cms_pages (
  slug text primary key,
  title text not null,
  published_data jsonb not null,
  draft_data jsonb not null,
  has_unpublished_changes boolean not null default false,
  status text not null default 'published' check (status in ('draft', 'published')),
  updated_at timestamptz not null default now(),
  published_at timestamptz not null default now()
);

-- 4. Service Categories
create table if not exists public.service_categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  short_description text not null default '',
  icon text not null default 'Sparkles',
  sort_order integer not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 5. Services (Full reusable service page template data)
create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references public.service_categories(id) on delete set null,
  slug text not null unique,
  title text not null,
  tagline text not null default '',
  short_description text not null default '',
  hero_badge text not null default 'NextStep Growth System',
  image_url text,
  problem_title text not null default '',
  problem_description text not null default '',
  what_it_is text not null default '',
  timeline_expectation text not null default '',
  deliverables jsonb not null default '[]'::jsonb,
  process_steps jsonb not null default '[]'::jsonb,
  monthly_metrics jsonb not null default '[]'::jsonb,
  industries_served jsonb not null default '[]'::jsonb,
  faqs jsonb not null default '[]'::jsonb,
  seo_title text not null default '',
  seo_description text not null default '',
  is_featured boolean not null default false,
  status text not null default 'published' check (status in ('draft', 'published')),
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 6. Portfolio Categories
create table if not exists public.portfolio_categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- 7. Portfolio Projects
create table if not exists public.portfolio_projects (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references public.portfolio_categories(id) on delete set null,
  slug text not null unique,
  title text not null,
  client_name text not null,
  summary text not null default '',
  deliverables jsonb not null default '[]'::jsonb,
  metrics_highlight text not null default '',
  images jsonb not null default '[]'::jsonb,
  video_url text,
  testimonial_quote text not null default '',
  testimonial_author text not null default '',
  testimonial_role text not null default '',
  live_url text,
  is_featured boolean not null default false,
  status text not null default 'published' check (status in ('draft', 'published')),
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 8. Team Members & Founders
create table if not exists public.team_members (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text not null,
  bio text not null default '',
  hover_sticker text not null default '',
  photo_url text,
  is_founder boolean not null default false,
  linkedin_url text,
  status text not null default 'published' check (status in ('draft', 'published')),
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 9. Pricing Plans
create table if not exists public.pricing_plans (
  id uuid primary key default gen_random_uuid(),
  billing_type text not null check (billing_type in ('hourly', 'monthly', 'bundle')),
  name text not null,
  subtitle text not null default '',
  price_label text not null,
  price_period text not null default '',
  billing_note text not null default '',
  badge text not null default '',
  cta_label text not null default 'Start plan',
  cta_href text not null default '/contact',
  features jsonb not null default '[]'::jsonb,
  is_highlighted boolean not null default false,
  is_visible boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 10. Dynamic Industries & Locations (Programmatic SEO Directories)
create table if not exists public.industries (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  headline text not null default '',
  description text not null default '',
  challenges jsonb not null default '[]'::jsonb,
  solutions jsonb not null default '[]'::jsonb,
  seo_title text not null default '',
  seo_description text not null default '',
  status text not null default 'published' check (status in ('draft', 'published')),
  sort_order integer not null default 0
);

create table if not exists public.locations (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  city text not null,
  region_group text not null default 'India',
  headline text not null default '',
  description text not null default '',
  highlights jsonb not null default '[]'::jsonb,
  seo_title text not null default '',
  seo_description text not null default '',
  status text not null default 'published' check (status in ('draft', 'published')),
  sort_order integer not null default 0
);

-- 11. SEO Metadata Overrides
create table if not exists public.seo_entries (
  path text primary key,
  title text not null,
  description text not null default '',
  og_image text,
  canonical_url text,
  robots text not null default 'index, follow',
  structured_data jsonb,
  updated_at timestamptz not null default now()
);

-- 12. Media Library
create table if not exists public.media_assets (
  id uuid primary key default gen_random_uuid(),
  file_name text not null,
  url text not null,
  mime_type text not null,
  size_bytes integer not null default 0,
  folder text not null default 'general',
  alt_text text not null default '',
  created_at timestamptz not null default now()
);

-- 13. Leads CRM
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text not null default '',
  company text not null default '',
  service_interest text not null default '',
  message text not null default '',
  source text not null default 'modal',
  status text not null default 'New' check (status in ('New', 'Contacted', 'Qualified', 'Closed', 'Not Interested')),
  internal_notes text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 14. Newsletter Subscribers
create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  source text not null default 'footer',
  status text not null default 'active' check (status in ('active', 'unsubscribed')),
  created_at timestamptz not null default now()
);

-- 15. Backup Snapshots & Revisions
create table if not exists public.cms_backups (
  id uuid primary key default gen_random_uuid(),
  label text not null,
  created_by text not null default 'system',
  snapshot jsonb not null,
  created_at timestamptz not null default now()
);

-- ============================================================================
-- Row Level Security (RLS)
-- ============================================================================
alter table public.admin_profiles enable row level security;
alter table public.site_config enable row level security;
alter table public.cms_pages enable row level security;
alter table public.service_categories enable row level security;
alter table public.services enable row level security;
alter table public.portfolio_categories enable row level security;
alter table public.portfolio_projects enable row level security;
alter table public.team_members enable row level security;
alter table public.pricing_plans enable row level security;
alter table public.industries enable row level security;
alter table public.locations enable row level security;
alter table public.seo_entries enable row level security;
alter table public.media_assets enable row level security;
alter table public.leads enable row level security;
alter table public.newsletter_subscribers enable row level security;
alter table public.cms_backups enable row level security;

-- Helper function: checks active admin role
create or replace function public.is_cms_admin(min_role text default 'viewer')
returns boolean language sql stable security definer as $$
  select exists (
    select 1 from public.admin_profiles
    where id = auth.uid()
      and is_active = true
      and (
        min_role = 'viewer'
        or (min_role = 'editor' and role in ('editor', 'admin', 'super_admin'))
        or (min_role = 'admin' and role in ('admin', 'super_admin'))
        or (min_role = 'super_admin' and role = 'super_admin')
      )
  );
$$;

-- Public Read Policies (Published content only)
create policy "Public read site_config" on public.site_config for select using (true);
create policy "Public read published pages" on public.cms_pages for select using (status = 'published' or public.is_cms_admin('viewer'));
create policy "Public read service categories" on public.service_categories for select using (is_published = true or public.is_cms_admin('viewer'));
create policy "Public read published services" on public.services for select using (status = 'published' or public.is_cms_admin('viewer'));
create policy "Public read portfolio categories" on public.portfolio_categories for select using (true);
create policy "Public read published projects" on public.portfolio_projects for select using (status = 'published' or public.is_cms_admin('viewer'));
create policy "Public read published team" on public.team_members for select using (status = 'published' or public.is_cms_admin('viewer'));
create policy "Public read visible pricing" on public.pricing_plans for select using (is_visible = true or public.is_cms_admin('viewer'));
create policy "Public read published industries" on public.industries for select using (status = 'published' or public.is_cms_admin('viewer'));
create policy "Public read published locations" on public.locations for select using (status = 'published' or public.is_cms_admin('viewer'));
create policy "Public read seo entries" on public.seo_entries for select using (true);

-- Public Insert Policies for Lead Forms & Newsletter
create policy "Public insert leads" on public.leads for insert with check (true);
create policy "Public insert newsletter" on public.newsletter_subscribers for insert with check (true);

-- Admin Write / Full Access Policies
create policy "Admin manage site_config" on public.site_config for all using (public.is_cms_admin('editor'));
create policy "Admin manage pages" on public.cms_pages for all using (public.is_cms_admin('editor'));
create policy "Admin manage service_categories" on public.service_categories for all using (public.is_cms_admin('editor'));
create policy "Admin manage services" on public.services for all using (public.is_cms_admin('editor'));
create policy "Admin manage portfolio_categories" on public.portfolio_categories for all using (public.is_cms_admin('editor'));
create policy "Admin manage portfolio_projects" on public.portfolio_projects for all using (public.is_cms_admin('editor'));
create policy "Admin manage team_members" on public.team_members for all using (public.is_cms_admin('editor'));
create policy "Admin manage pricing_plans" on public.pricing_plans for all using (public.is_cms_admin('editor'));
create policy "Admin manage industries" on public.industries for all using (public.is_cms_admin('editor'));
create policy "Admin manage locations" on public.locations for all using (public.is_cms_admin('editor'));
create policy "Admin manage seo_entries" on public.seo_entries for all using (public.is_cms_admin('editor'));
create policy "Admin manage media_assets" on public.media_assets for all using (public.is_cms_admin('editor'));
create policy "Admin manage leads" on public.leads for all using (public.is_cms_admin('viewer'));
create policy "Admin manage newsletter" on public.newsletter_subscribers for all using (public.is_cms_admin('viewer'));
create policy "Admin manage backups" on public.cms_backups for all using (public.is_cms_admin('admin'));
create policy "Admin read profiles" on public.admin_profiles for select using (public.is_cms_admin('viewer'));
create policy "Super admin write profiles" on public.admin_profiles for all using (public.is_cms_admin('super_admin'));

-- Storage bucket for media uploads
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

create policy "Public read media bucket" on storage.objects for select using (bucket_id = 'media');
create policy "Admin upload media bucket" on storage.objects for insert with check (bucket_id = 'media' and public.is_cms_admin('editor'));
create policy "Admin delete media bucket" on storage.objects for delete using (bucket_id = 'media' and public.is_cms_admin('editor'));

-- Performance Indexes
create index if not exists idx_services_lookup on public.services(slug, status, category_id);
create index if not exists idx_portfolio_lookup on public.portfolio_projects(slug, status, category_id);
create index if not exists idx_team_lookup on public.team_members(status, is_founder, sort_order);
create index if not exists idx_pricing_lookup on public.pricing_plans(billing_type, is_visible, sort_order);
create index if not exists idx_leads_status_date on public.leads(status, created_at);
create index if not exists idx_industries_lookup on public.industries(slug, status);
create index if not exists idx_locations_lookup on public.locations(slug, status);

-- Automatic updated_at Trigger
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_site_config_updated_at on public.site_config;
create trigger trg_site_config_updated_at before update on public.site_config for each row execute function public.set_updated_at();
drop trigger if exists trg_cms_pages_updated_at on public.cms_pages;
create trigger trg_cms_pages_updated_at before update on public.cms_pages for each row execute function public.set_updated_at();
drop trigger if exists trg_services_updated_at on public.services;
create trigger trg_services_updated_at before update on public.services for each row execute function public.set_updated_at();
drop trigger if exists trg_portfolio_projects_updated_at on public.portfolio_projects;
create trigger trg_portfolio_projects_updated_at before update on public.portfolio_projects for each row execute function public.set_updated_at();
drop trigger if exists trg_team_members_updated_at on public.team_members;
create trigger trg_team_members_updated_at before update on public.team_members for each row execute function public.set_updated_at();
drop trigger if exists trg_pricing_plans_updated_at on public.pricing_plans;
create trigger trg_pricing_plans_updated_at before update on public.pricing_plans for each row execute function public.set_updated_at();
drop trigger if exists trg_seo_entries_updated_at on public.seo_entries;
create trigger trg_seo_entries_updated_at before update on public.seo_entries for each row execute function public.set_updated_at();
drop trigger if exists trg_leads_updated_at on public.leads;
create trigger trg_leads_updated_at before update on public.leads for each row execute function public.set_updated_at();

-- Explicit schema & role grants for PostgREST (anon, authenticated, service_role)
grant usage on schema public to anon, authenticated, service_role;
grant select on all tables in schema public to anon, authenticated;
grant insert on public.leads, public.newsletter_subscribers to anon, authenticated;
grant all on all tables in schema public to service_role;
grant all on all sequences in schema public to service_role;
