# Design System: NextStep Digital Agency

**Project Identity:** NextStep — Full-Stack Digital Growth & Brand Engineering Agency  
**Aesthetic Direction:** Cosmic Dark-Mode Precision Studio (Density: 5/10 · Variance: 8/10 · Motion: 9/10)

---

## 1. Visual Theme & Atmosphere

NextStep projects an unmistakable, high-craft **"Cosmic Growth Studio"** atmosphere. The canvas is an expansive, pitch-black universe (`#000000`) anchored by a luminous **Aurora Mint-Emerald Planetary Horizon** (`#2EE59D` default, live-switchable from `/admin` Brand Settings across prebuilt themes including Solar Amber `#E5A93B`, Precision Cobalt `#5299FF`, and Signal Coral `#E86A4A`) and drifting ambient starfield particles. Rather than flat rectangular blocks, interfaces feel suspended in dark space: translucent obsidian glass panels (`#0A0A0A` to `#141414`) catch subtle 1px top-edge light reflections and directional accent rim lighting.

For the **Admin CMS (`/admin`)**, the atmosphere shifts to an ultra-crisp, distraction-free dark studio cockpit (`#09090B` / `#111113` Zinc-obsidian surfaces, high-legibility geometric sans + monospace metrics, zero decorative serif typography) optimized for rapid non-technical content editing.

---

## 2. Color Palette & Roles

| Descriptive Name | Value | Functional Role |
| :--- | :--- | :--- |
| **Void Obsidian** | `#000000` | Primary public canvas background and deep negative space |
| **Carbon Surface** | `#0A0A0A` | Elevated dark section backdrops and modal sheets |
| **Graphite Glass** | `#141414` | Translucent card surfaces, mega-menu panels, pricing tiles |
| **NextStep Lime** | `#8CC63F` | Singular brand accent: planetary horizon rim light, active tab pills, SVG architecture flow beams, timeline nodes, featured plan aura |
| **Horizon Glow** | `rgba(140, 198, 63, 0.28)` | Directional rim illumination on active cards and hero horizon bloom |
| **Pure Alabaster** | `#FFFFFF` | Primary display headings, active nav items, high-contrast pill CTAs |
| **Soft Ivory** | `#F5F3EE` | Warm light contrast accents and secondary pill highlights |
| **Silver Mist** | `#D4D6DA` | Primary body copy and card descriptions |
| **Slate Fog** | `#B5BAC2` | Subheadings and quote attribution text |
| **Muted Titanium** | `#A3A7AD` / `#8B919A` | Eyebrow pills, captions, footer directory links, inactive labels |
| **Specular Edge** | `rgba(255, 255, 255, 0.06)` | 1px top inset highlight (`inset 0 1px 0`) and whisper card borders |
| **Studio Zinc (Admin)** | `#09090B` / `#18181B` | Clean high-contrast CMS dashboard background and form containers |

**Color Discipline:** Strictly one accent (`#8CC63F`). Zero purple/blue AI-slop gradients. Zero multi-hue rainbow badges except semantic status pills inside the Admin CRM (`New`, `Contacted`, `Qualified`, `Closed`).

---

## 3. Typography Rules

- **Primary Sans (`Albert Sans`):** Used across 95% of the interface — oversized display headlines (`clamp(2.5rem, 6vw, 4.5rem)`, tight `-0.03em` tracking, weights `400` and `600`), navigation pills, UI controls, and body copy (`16px`, `1.6` line-height, `65ch` max line width).
- **Editorial Serif Accent (`Instrument Serif`):** Reserved exclusively for poetic editorial emphasis inside hero highlights, chapter numbers, and pull quotes on the public site. **Strictly banned inside `/admin` dashboard interfaces.**
- **Monospace (`JetBrains Mono`):** Used for tabular numbers, pricing readouts, step indices (`01`–`06`), monthly report metrics, and Admin CMS timestamps/KPIs.
- **Banned Fonts:** `Inter`, `Times New Roman`, generic system UI stacks for display headings.

---

## 4. Component Stylings

- **Buttons & CTAs:** Pill-shaped (`999px` radius). Primary CTAs use crisp `#FFFFFF` or `#8CC63F` high-contrast fills with `#000000` ink and a subtle magnetic hover pull + tactile `-1px` press feedback. Secondary CTAs use translucent glass (`rgba(255,255,255,0.06)`) with a `1px` specular border and circular arrow icon badge.
- **Glassmorphic Cards:** `20px` radius for standard bento/service/pricing cards; `32px` radius for hero expansion panels, modals, and stacked chapter decks. Built with dark translucent fill, `inset 0 1px 0 rgba(255,255,255,0.06)` top edge shine, and subtle green rim glow on featured/hover states.
- **Team Portrait Capsules:** Vertical pill capsules (`999px` radius) with portrait photography centered inside and playful floating hover sticker badges.
- **Inputs & Forms:** `8px` radius (`12px` for multi-line textareas) with dark `#0D0D0F` inset fields (`inset 0 1px 3px rgba(0,0,0,0.5)`), top labels, clear inline validation errors, and `#8CC63F` focus-visible rings.
- **Loaders & Empty States:** Dimension-matched skeletal shimmer loaders and composed illustrated empty states (never bare `"No data"` strings).

---

## 5. Layout Principles

- **4px Spatial Rhythm:** All spacing derives from the `4px` base unit (`8px`, `12px`, `16px`, `24px`, `32px`, `48px`, `72px`, `96px`, `125px`).
- **Max Containment:** Primary content sits within a `1280px`–`1400px` centered grid; full-bleed sections (`min-h-[100dvh]` or fluid sections) host the planetary horizon, 3D mosaic, and scroll-scrubbed timelines.
- **Responsive Collapse:**
  - Below `768px`, multi-column bento/pricing grids collapse cleanly to single-column stacks.
  - The 3D perspective service mosaic adapts to a smooth touch-friendly angled 2-column grid on mobile without horizontal overflow.
  - Scroll-scrubbed horizontal timelines convert to a vertical interactive step rail on narrow viewports (`< 768px`) while keeping full horizontal scrubbing on desktop.
  - All interactive tap targets meet `>= 44px` height/width.

---

## 6. Motion & Interaction Choreography

- **Signature Curve:** `cubic-bezier(0.22, 1, 0.36, 1)` (exponential ease-out) across scroll reveals (`0.5s`–`1.2s`), drawer transitions, and card expansions.
- **Ambient Loops:** `26s linear infinite` orbital ring rotation (`About` hero), `4.5s linear infinite` border glow travel, subtle starfield drift, and CSS-only animated bar charts.
- **Hardware Acceleration:** Animations exclusively target `transform` and `opacity` (and GPU-composited SVG `stroke-dashoffset` / `clip-path`).
- **Accessibility:** Full `prefers-reduced-motion: reduce` support disables scrub parallax and continuous loops while preserving clear static states.

---

## 7. Anti-Patterns (Strictly Forbidden)

- Never use emojis as UI icons — use crisp vector `lucide-react` / custom SVGs.
- Never use `Inter`, `Times New Roman`, or generic AI purple/blue neon glows.
- Never hardcode editable copy, services, prices, team members, or portfolio items in JSX — all public content reads from the CMS database.
- Never expose `SUPABASE_SERVICE_ROLE_KEY`, database secrets, or admin mutations without server-side authentication and validation.
- Never ship an admin UI that edits raw JSON or requires manual code changes.
