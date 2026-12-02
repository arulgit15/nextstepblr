export interface FontOption {
  name: string;
  label: string;
  cssVar: string;
  vibe: string;
}

export const PRIMARY_FONT_OPTIONS: FontOption[] = [
  {
    name: "Albert Sans",
    label: "Albert Sans",
    cssVar: "var(--font-albert-sans)",
    vibe: "Clean geometric precision (Default)",
  },
  {
    name: "Plus Jakarta Sans",
    label: "Plus Jakarta Sans",
    cssVar: "var(--font-plus-jakarta)",
    vibe: "Modern high-growth tech studio",
  },
  {
    name: "Space Grotesk",
    label: "Space Grotesk",
    cssVar: "var(--font-space-grotesk)",
    vibe: "Architectural geometric edge (matches wordmark)",
  },
  {
    name: "Manrope",
    label: "Manrope",
    cssVar: "var(--font-manrope)",
    vibe: "Sharp crisp editorial SaaS",
  },
  {
    name: "DM Sans",
    label: "DM Sans",
    cssVar: "var(--font-dm-sans)",
    vibe: "Minimal low-contrast humanist sans",
  },
  {
    name: "Outfit",
    label: "Outfit",
    cssVar: "var(--font-outfit)",
    vibe: "Bold rounded contemporary display",
  },
  {
    name: "Syne",
    label: "Syne",
    cssVar: "var(--font-syne)",
    vibe: "Avant-garde creative agency statement",
  },
];

export const EDITORIAL_FONT_OPTIONS: FontOption[] = [
  {
    name: "Instrument Serif",
    label: "Instrument Serif",
    cssVar: "var(--font-instrument-serif)",
    vibe: "Condensed crisp editorial italic (Default)",
  },
  {
    name: "Playfair Display",
    label: "Playfair Display",
    cssVar: "var(--font-playfair-display)",
    vibe: "High-contrast luxury magazine serif",
  },
  {
    name: "Cormorant Garamond",
    label: "Cormorant Garamond",
    cssVar: "var(--font-cormorant-garamond)",
    vibe: "Refined classical display elegance",
  },
  {
    name: "Fraunces",
    label: "Fraunces",
    cssVar: "var(--font-fraunces)",
    vibe: "Expressive soft editorial serif",
  },
  {
    name: "Lora",
    label: "Lora",
    cssVar: "var(--font-lora)",
    vibe: "Balanced contemporary storytelling serif",
  },
];

export function resolvePrimaryFontVar(name: string | undefined | null): string {
  const match = PRIMARY_FONT_OPTIONS.find(
    (f) => f.name.toLowerCase() === (name || "").trim().toLowerCase()
  );
  return match?.cssVar || PRIMARY_FONT_OPTIONS[0].cssVar;
}

export function resolveEditorialFontVar(name: string | undefined | null): string {
  const match = EDITORIAL_FONT_OPTIONS.find(
    (f) => f.name.toLowerCase() === (name || "").trim().toLowerCase()
  );
  return match?.cssVar || EDITORIAL_FONT_OPTIONS[0].cssVar;
}
