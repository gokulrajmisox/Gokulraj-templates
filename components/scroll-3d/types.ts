export type QualityTier = "full" | "reduced" | "guided-static" | "plain-html";

export interface AssetBudgetLine {
  asset: string;
  role: "hero" | "prop" | "texture" | "skybox" | "audio";
  sizeKb: number;
  license: string;
}

/**
 * Verified against threejs.org/docs/pages/MeshPhysicalMaterial.html:
 * - ior: 1.0–2.333 (default 1.5)
 * - transmission: 0–1 (first feature cut in Reduced tier)
 * - iridescence: 0–1, iridescenceIOR: 1.0–2.333 (default 1.3), iridescenceThicknessRange: [minNm, maxNm]
 * - dispersion: >= 0 (angular color separation when transmission > 0)
 */
export const REFRACTIVE_PHYSICAL_PRESET = {
  transmission: 0.96,
  ior: 1.5,
  thickness: 0.6,
  roughness: 0.08,
  metalness: 0,
  iridescence: 0.85,
  iridescenceIOR: 1.3,
  iridescenceThicknessRange: [120, 460] as [number, number],
  dispersion: 0.4,
} as const;

export const REFRACTIVE_REDUCED_PRESET = {
  transmission: 0,
  dispersion: 0,
  roughness: 0.14,
  metalness: 0.25,
  iridescence: 0.6,
  iridescenceIOR: 1.3,
} as const;

export function hasWebGLSupport(): boolean {
  if (typeof document === "undefined") return false;
  try {
    const c = document.createElement("canvas");
    const gl = c.getContext("webgl2") || c.getContext("webgl");
    return Boolean(gl);
  } catch {
    return false;
  }
}

export function detectInitialQualityTier(forced?: QualityTier): QualityTier {
  if (forced) return forced;
  if (typeof window === "undefined") return "plain-html";
  if (!hasWebGLSupport()) return "plain-html";
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return "guided-static";
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const lowCores = typeof navigator !== "undefined" && (navigator.hardwareConcurrency || 8) <= 4;
  if (coarse || lowCores || window.innerWidth < 768) return "reduced";
  return "full";
}
