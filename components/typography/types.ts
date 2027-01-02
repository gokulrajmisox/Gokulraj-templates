/**
 * Gokulraj Templates — Typography System Types & Verified SIL OFL-1.1 Presets
 *
 * Implements frontend-craft-director Section 44 (Typography System,
 * Micro-Typography & Kinetic Type Guardrails).
 *
 * Origin: Original MIT implementation. Zero dependencies beyond React.
 */

export type TypographyPresetId =
  | "inter-single"
  | "anton-instrument-serif"
  | "jakarta-ibm-mono"
  | "newsreader-inter";

export interface FontPairingSpec {
  id: TypographyPresetId;
  name: string;
  license: "SIL OFL-1.1";
  displayFamily: string;
  bodyFamily: string;
  monoFamily: string;
  contrastAxes: string;
  loadingStrategy: string;
  googleFontsHref: string;
}

/**
 * Verified SIL Open Font License 1.1 pairings (commercial web embedding safe).
 * Indic/multilingual cross-script pairings are intentionally omitted here as a
 * documented gap until cross-script vertical metrics are audited.
 */
export const OFL_FONT_PRESETS: Record<TypographyPresetId, FontPairingSpec> = {
  "inter-single": {
    id: "inter-single",
    name: "Single-Typeface System (Inter)",
    license: "SIL OFL-1.1",
    displayFamily: '"Inter", system-ui, -apple-system, sans-serif',
    bodyFamily: '"Inter", system-ui, -apple-system, sans-serif',
    monoFamily: '"IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, monospace',
    contrastAxes: "Single-family optical size + weight (400/600/700) + tracking + 3-level contrast",
    loadingStrategy: "1 variable WOFF2 (wght + opsz) with font-display: swap + metric overrides",
    googleFontsHref: "https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,400..700&display=swap",
  },
  "anton-instrument-serif": {
    id: "anton-instrument-serif",
    name: "Editorial Contrast (Anton + Instrument Serif + Inter)",
    license: "SIL OFL-1.1",
    displayFamily: '"Anton", Impact, system-ui, sans-serif',
    bodyFamily: '"Inter", system-ui, -apple-system, sans-serif',
    monoFamily: '"IBM Plex Mono", ui-monospace, Menlo, monospace',
    contrastAxes: "Condensed ultra-bold grotesque vs. narrow high-contrast editorial serif + clean sans body",
    loadingStrategy: "Static subsetted WOFF2 for Anton (400) & Instrument Serif (400/400i) + variable Inter",
    googleFontsHref: "https://fonts.googleapis.com/css2?family=Anton&family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600&display=swap",
  },
  "jakarta-ibm-mono": {
    id: "jakarta-ibm-mono",
    name: "Precision Technical (Plus Jakarta Sans + IBM Plex Mono)",
    license: "SIL OFL-1.1",
    displayFamily: '"Plus Jakarta Sans", system-ui, sans-serif',
    bodyFamily: '"Plus Jakarta Sans", system-ui, sans-serif',
    monoFamily: '"IBM Plex Mono", ui-monospace, Menlo, monospace',
    contrastAxes: "Geometric humanist sans vs. fixed-width technical monospace for stats/labels/metadata",
    loadingStrategy: "Variable WOFF2 for Plus Jakarta Sans + 2 static weights (400/500) for IBM Plex Mono",
    googleFontsHref: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400..700&family=IBM+Plex+Mono:wght@400;500&display=swap",
  },
  "newsreader-inter": {
    id: "newsreader-inter",
    name: "Monograph Warmth (Newsreader + Inter)",
    license: "SIL OFL-1.1",
    displayFamily: '"Newsreader", Georgia, "Times New Roman", serif',
    bodyFamily: '"Inter", system-ui, -apple-system, sans-serif',
    monoFamily: '"IBM Plex Mono", ui-monospace, Menlo, monospace',
    contrastAxes: "Optical-size literary serif display vs. restrained neutral UI sans",
    loadingStrategy: "Variable opsz WOFF2 for Newsreader + variable Inter",
    googleFontsHref: "https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400..600;1,6..72,400&family=Inter:wght@400;500;600&display=swap",
  },
};

export interface TypeScaleToken {
  step: "body" | "lead" | "h3" | "h2" | "h1" | "display";
  pxReference: string;
  clampValue: string;
  lineHeight: string;
  tracking: string;
}

export const MODULAR_TYPE_SCALE: readonly TypeScaleToken[] = [
  { step: "body", pxReference: "16px", clampValue: "clamp(1rem, 0.96rem + 0.2vw, 1.125rem)", lineHeight: "1.58", tracking: "0em" },
  { step: "lead", pxReference: "20px", clampValue: "clamp(1.125rem, 1.05rem + 0.35vw, 1.25rem)", lineHeight: "1.5", tracking: "0em" },
  { step: "h3", pxReference: "24px", clampValue: "clamp(1.25rem, 1.12rem + 0.65vw, 1.5rem)", lineHeight: "1.18", tracking: "-0.01em" },
  { step: "h2", pxReference: "32px", clampValue: "clamp(1.625rem, 1.35rem + 1.2vw, 2rem)", lineHeight: "1.12", tracking: "-0.018em" },
  { step: "h1", pxReference: "48px", clampValue: "clamp(2.125rem, 1.55rem + 2.6vw, 3rem)", lineHeight: "1.06", tracking: "-0.025em" },
  { step: "display", pxReference: "64px+", clampValue: "clamp(2.75rem, 1.6rem + 5.6vw, 5.5rem)", lineHeight: "1.02", tracking: "-0.03em" },
] as const;
