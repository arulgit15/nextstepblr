-- ============================================================================
-- NextStep Digital Agency — Migration 003: Blog Posts & SEO Metadata
-- Safe & idempotent. Run once in Supabase SQL Editor or via migration runner.
-- ============================================================================

create table if not exists public.blog_posts (
  id text primary key,
  slug text not null unique,
  title text not null,
  excerpt text not null default '',
  content_markdown text not null default '',
  cover_image_url text,
  cover_image_alt text not null default '',
  category text not null default 'Guides',
  tags jsonb not null default '[]'::jsonb,
  author_name text not null default 'NextStep Team',
  author_role text not null default 'Digital Studio',
  reading_time_minutes integer not null default 3,
  focus_keyword text not null default '',
  seo_title text not null default '',
  seo_description text not null default '',
  canonical_url text not null default '',
  og_image text,
  faqs jsonb not null default '[]'::jsonb,
  is_featured boolean not null default false,
  status text not null default 'draft' check (status in ('draft', 'published')),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_blog_posts_lookup
  on public.blog_posts (slug, status, published_at desc);

alter table public.blog_posts enable row level security;

drop policy if exists "Public can read published blog posts" on public.blog_posts;
create policy "Public can read published blog posts"
  on public.blog_posts for select
  using (status = 'published');

grant select on public.blog_posts to anon, authenticated;
grant all on public.blog_posts to service_role;
