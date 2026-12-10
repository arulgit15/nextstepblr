import {
  Albert_Sans,
  Bebas_Neue,
  Cormorant_Garamond,
  DM_Sans,
  Fraunces,
  Instrument_Serif,
  JetBrains_Mono,
  Lora,
  Manrope,
  Outfit,
  Playfair_Display,
  Plus_Jakarta_Sans,
  Space_Grotesk,
  Syne,
} from "next/font/google";

const albertSans = Albert_Sans({ subsets: ["latin"], variable: "--font-albert-sans", display: "swap", preload: true });
const bebasNeue = Bebas_Neue({ subsets: ["latin"], weight: "400", variable: "--font-bebas-neue", display: "swap", preload: true });
const plusJakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-plus-jakarta", display: "swap", preload: false });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk", display: "swap", preload: false });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap", preload: false });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans", display: "swap", preload: false });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit", display: "swap", preload: false });
const syne = Syne({ subsets: ["latin"], variable: "--font-syne", display: "swap", preload: false });

const instrumentSerif = Instrument_Serif({ subsets: ["latin"], weight: ["400"], style: ["normal", "italic"], variable: "--font-instrument-serif", display: "swap", preload: true });
const playfairDisplay = Playfair_Display({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-playfair-display", display: "swap", preload: false });
const cormorantGaramond = Cormorant_Garamond({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-cormorant-garamond", display: "swap", preload: false });
const fraunces = Fraunces({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-fraunces", display: "swap", preload: false });
const lora = Lora({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-lora", display: "swap", preload: false });

const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono", display: "swap", preload: false });

const PRIMARY_FONT_CLASSES: Record<string, string> = {
  "albert sans": albertSans.variable,
  "plus jakarta sans": plusJakarta.variable,
  "space grotesk": spaceGrotesk.variable,
  manrope: manrope.variable,
  "dm sans": dmSans.variable,
  outfit: outfit.variable,
  syne: syne.variable,
};

const EDITORIAL_FONT_CLASSES: Record<string, string> = {
  "instrument serif": instrumentSerif.variable,
  "playfair display": playfairDisplay.variable,
  "cormorant garamond": cormorantGaramond.variable,
  fraunces: fraunces.variable,
  lora: lora.variable,
};

export const ALL_FONT_VARS_CLASS = [
  albertSans.variable,
  bebasNeue.variable,
  plusJakarta.variable,
  spaceGrotesk.variable,
  manrope.variable,
  dmSans.variable,
  outfit.variable,
  syne.variable,
  instrumentSerif.variable,
  playfairDisplay.variable,
  cormorantGaramond.variable,
  fraunces.variable,
  lora.variable,
  jetbrainsMono.variable,
].join(" ");

export function getActiveFontClasses(
  primaryName: string | undefined | null,
  editorialName: string | undefined | null
): string {
  const pKey = (primaryName || "").trim().toLowerCase();
  const eKey = (editorialName || "").trim().toLowerCase();
  return [
    PRIMARY_FONT_CLASSES[pKey] || albertSans.variable,
    bebasNeue.variable,
    EDITORIAL_FONT_CLASSES[eKey] || instrumentSerif.variable,
    jetbrainsMono.variable,
  ].join(" ");
}
