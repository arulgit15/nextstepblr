-- ============================================================================
-- NextStep Digital Agency — Migration 002: App Compatibility + Permissions
-- Run this once in Supabase SQL Editor (safe & idempotent).
-- ============================================================================

-- 1. Drop UUID foreign-key constraints before converting IDs to text
alter table public.services drop constraint if exists services_category_id_fkey;
alter table public.portfolio_projects drop constraint if exists portfolio_projects_category_id_fkey;

-- 2. Convert UUID primary & foreign keys to text so readable slug/prefix IDs work cleanly
alter table public.service_categories alter column id drop default, alter column id type text using id::text;
alter table public.services alter column id drop default, alter column id type text using id::text, alter column category_id type text using category_id::text;

alter table public.portfolio_categories alter column id drop default, alter column id type text using id::text;
alter table public.portfolio_projects alter column id drop default, alter column id type text using id::text, alter column category_id type text using category_id::text;

alter table public.team_members alter column id drop default, alter column id type text using id::text;
alter table public.pricing_plans alter column id drop default, alter column id type text using id::text;
alter table public.industries alter column id drop default, alter column id type text using id::text;
alter table public.locations alter column id drop default, alter column id type text using id::text;
alter table public.media_assets alter column id drop default, alter column id type text using id::text;
alter table public.leads alter column id drop default, alter column id type text using id::text;
alter table public.newsletter_subscribers alter column id drop default, alter column id type text using id::text;
alter table public.cms_backups alter column id drop default, alter column id type text using id::text;

-- 3. Re-add foreign keys with ON DELETE SET NULL
alter table public.services
  add constraint services_category_id_fkey
  foreign key (category_id) references public.service_categories(id) on delete set null;

alter table public.portfolio_projects
  add constraint portfolio_projects_category_id_fkey
  foreign key (category_id) references public.portfolio_categories(id) on delete set null;

-- 4. Store structured_data as plain text so JSON-LD strings or empty strings round-trip identically
alter table public.seo_entries
  alter column structured_data type text using coalesce(structured_data::text, '');
alter table public.seo_entries
  alter column structured_data set default '';

-- 5. Standalone CMS Admin Users table used by NextStep custom session auth
create table if not exists public.admin_users (
  id text primary key,
  email text not null unique,
  full_name text not null,
  role text not null default 'editor' check (role in ('super_admin', 'admin', 'editor', 'viewer')),
  password_hash text not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;

-- 6. Explicit schema & role privileges for Supabase PostgREST API
grant usage on schema public to anon, authenticated, service_role;
grant select on all tables in schema public to anon, authenticated;
grant insert on public.leads, public.newsletter_subscribers to anon, authenticated;
grant all on all tables in schema public to service_role;
grant all on all sequences in schema public to service_role;
