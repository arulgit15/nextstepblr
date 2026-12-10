export function normalizeHex(hex: string | undefined | null, fallback = "#E00000"): string {
  if (!hex) return fallback;
  const clean = hex.trim();
  if (/^#[0-9a-fA-F]{6}$/.test(clean)) return clean.toUpperCase();
  if (/^#[0-9a-fA-F]{3}$/.test(clean)) {
    const r = clean[1];
    const g = clean[2];
    const b = clean[3];
    return `#${r}${r}${g}${g}${b}${b}`.toUpperCase();
  }
  return fallback;
}

export function hexToRgbTuple(hex: string | undefined | null, fallback = "224, 0, 0"): string {
  const norm = normalizeHex(hex, "");
  if (!norm) return fallback;
  const r = parseInt(norm.slice(1, 3), 16);
  const g = parseInt(norm.slice(3, 5), 16);
  const b = parseInt(norm.slice(5, 7), 16);
  if ([r, g, b].some(Number.isNaN)) return fallback;
  return `${r}, ${g}, ${b}`;
}

export function getContrastInk(hex: string | undefined | null): "#000000" | "#FFFFFF" {
  const norm = normalizeHex(hex, "#BD1622");
  const channels = [
    parseInt(norm.slice(1, 3), 16) / 255,
    parseInt(norm.slice(3, 5), 16) / 255,
    parseInt(norm.slice(5, 7), 16) / 255,
  ].map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  const luminance = 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
  return luminance > 0.1791 ? "#000000" : "#FFFFFF";
}

export function isDarkSurface(hex: string | undefined | null): boolean {
  return getContrastInk(normalizeHex(hex, "#000000")) === "#FFFFFF";
}

export interface BrandThemePreset {
  id: string;
  name: string;
  subtitle: string;
  accentColor: string;
  backgroundColor: string;
  fontPrimary: string;
  fontEditorial: string;
}

export const BRAND_THEME_PRESETS: BrandThemePreset[] = [
  {
    id: "nextstep-catalogue-obsidian",
    name: "NextStep Catalogue Obsidian",
    subtitle: "Signature pitch-black studio canvas, frosted crimson glass & red perspective grids",
    accentColor: "#BD1622",
    backgroundColor: "#000000",
    fontPrimary: "Albert Sans",
    fontEditorial: "Instrument Serif",
  },
  {
    id: "nextstep-editorial-white",
    name: "NextStep White & Red",
    subtitle: "Crisp gallery white canvas, carbon black ink & signature NextStep red",
    accentColor: "#E00000",
    backgroundColor: "#FFFFFF",
    fontPrimary: "Albert Sans",
    fontEditorial: "Instrument Serif",
  },
  {
    id: "nextstep-crimson-warm",
    name: "NextStep Warm Alabaster",
    subtitle: "Warm editorial paper canvas paired with vivid studio red",
    accentColor: "#D90000",
    backgroundColor: "#FAFAFA",
    fontPrimary: "Albert Sans",
    fontEditorial: "Instrument Serif",
  },
  {
    id: "aurora-mint",
    name: "Aurora Mint",
    subtitle: "Modern product engineering & high-velocity growth studio",
    accentColor: "#2EE59D",
    backgroundColor: "#000000",
    fontPrimary: "Albert Sans",
    fontEditorial: "Instrument Serif",
  },
  {
    id: "solar-amber",
    name: "Solar Amber",
    subtitle: "Architectural luxury & high-ticket boutique warmth",
    accentColor: "#E5A93B",
    backgroundColor: "#000000",
    fontPrimary: "Albert Sans",
    fontEditorial: "Instrument Serif",
  },
  {
    id: "precision-cobalt",
    name: "Precision Cobalt",
    subtitle: "Enterprise B2B telemetry & technical authority",
    accentColor: "#5299FF",
    backgroundColor: "#05070C",
    fontPrimary: "Albert Sans",
    fontEditorial: "Instrument Serif",
  },
  {
    id: "signal-coral",
    name: "Signal Coral",
    subtitle: "Bold creative-director & storytelling standout",
    accentColor: "#E86A4A",
    backgroundColor: "#000000",
    fontPrimary: "Albert Sans",
    fontEditorial: "Instrument Serif",
  },
];
