# NextStep Digital Agency Platform

A full-stack digital agency website and **zero-coding `/admin` Content Management System** built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, and SQLite / Supabase PostgreSQL.

---

## Core Architecture

- **Public Website (`/`, `/about`, `/services`, `/services/[slug]`, `/work`, `/team`, `/contact`, `/industries/[slug]`, `/locations/[slug]`, Legal Pages):**
  - Cosmic `#000000` + `#8CC63F` visual system defined in [DESIGN.md](./DESIGN.md).
  - Kinetic scroll-scrubbed timelines, 3D perspective services mosaic, orbital hero ring, SVG architecture flow diagram, animated pricing switcher, AI-search simulator, stacked portfolio deck, and capsule team portraits.
  - 100% database-driven content with live draft preview (`?preview=1`), dynamic `sitemap.xml`, and `robots.txt`.

- **Zero-Coding Admin CMS (`/admin` & `/login`):**
  - Role-based authentication (`super_admin`, `admin`, `editor`, `viewer`) with signed HTTP-only cookies and scrypt password hashing.
  - **12 CMS Modules:** Brand Settings, Homepage Manager, About Manager, Services Manager, Portfolio Manager, Team Manager, Pricing Manager, Leads CRM (status + notes + CSV export), Newsletter Manager, Media Library (drag-and-drop image/video uploads), SEO & Directories Manager, and Website Settings (popup toggle, announcement bar, maintenance mode, legal pages, backups/restore, RBAC users).

---

## Quick Start (Local Development)

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Initialize environment variables:**
   Copy `.env.example` to `.env.local` and set a strong `ADMIN_SESSION_SECRET` (and custom admin credentials if desired).
   > Note: If Supabase variables are left blank, the app automatically runs on the built-in local SQLite database (`data/nextstep.db`) and local disk storage (`public/uploads/`).

3. **Seed initial NextStep content:**
   ```bash
   npm run db:seed
   ```

4. **Start the server:**
   ```bash
   npm run dev
   ```
   - Public website: `http://localhost:3000`
   - Admin login: `http://localhost:3000/login`
   - Admin dashboard: `http://localhost:3000/admin`

---

## Production Deployment (Vercel + Supabase)

1. Create a Supabase project and run the SQL migration at [supabase/migrations/001_initial_schema.sql](./supabase/migrations/001_initial_schema.sql) in the Supabase SQL Editor.
2. Create an initial admin account in Supabase Authentication and insert its UUID into `public.admin_profiles` with `role = 'super_admin'`.
3. Configure environment variables in Vercel (or your Node host):
   - `NEXT_PUBLIC_SITE_URL`
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `ADMIN_SESSION_SECRET`
4. Run `npm run build && npm run start` (or deploy directly via Vercel).

---

## Verification Commands

- `npm run typecheck` — Strict TypeScript check
- `npm run build` — Full Next.js production build
- `npm run test:e2e` — End-to-end API, Auth, Form, Media & CMS CRUD suite
