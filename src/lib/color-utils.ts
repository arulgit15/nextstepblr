export function normalizeHex(hex: string | undefined | null, fallback = "#2EE59D"): string {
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

export function hexToRgbTuple(hex: string | undefined | null, fallback = "46, 229, 157"): string {
  const norm = normalizeHex(hex, "");
  if (!norm) return fallback;
  const r = parseInt(norm.slice(1, 3), 16);
  const g = parseInt(norm.slice(3, 5), 16);
  const b = parseInt(norm.slice(5, 7), 16);
  if ([r, g, b].some(Number.isNaN)) return fallback;
  return `${r}, ${g}, ${b}`;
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
