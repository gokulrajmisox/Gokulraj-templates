import type { QualityTier } from "../../../components/scroll-3d/types";

export type WorldArchetype =
  | "island-portfolio"
  | "city-sitemap"
  | "museum-hall"
  | "landscape-diorama"
  | "world-shell";

export type WorldMood = "noon" | "dusk" | "midnight";

/**
 * Named droppable 10-layer rendering stack ordered from FIRST dropped in
 * Reduced tier (top) to LAST kept (bottom).
 */
export const WORLD_RENDER_LAYERS = [
  "god-rays",
  "emissive-bloom",
  "height-fog",
  "soft-particles",
  "flow-map-water",
  "gtao",
  "pcss-shadows",
  "instanced-foliage-wind",
  "displacement-triplanar-terrain",
  "ibl-tone-mapping",
] as const;

export type WorldRenderLayer = (typeof WORLD_RENDER_LAYERS)[number];

export const ACTIVE_LAYERS_BY_TIER: Record<QualityTier, readonly WorldRenderLayer[]> = {
  full: WORLD_RENDER_LAYERS,
  reduced: ["instanced-foliage-wind", "displacement-triplanar-terrain", "ibl-tone-mapping"],
  "guided-static": ["ibl-tone-mapping"],
  "plain-html": [],
};

export interface WorldPoi {
  id: string;
  label: string;
  href: string;
  summary: string;
  detail: string;
  /** Normalized viewport anchor (0–100) for POI landmark placement */
  xPercent: number;
  yPercent: number;
}

export interface WorldShellProps {
  archetype: WorldArchetype;
  brand: string;
  headline: string;
  introCopy: string;
  navLinks: { label: string; href: string }[];
  pois: WorldPoi[];
  hostGreeting?: string;
  /** Optional budgeted ambient audio URL (off by default, explicit opt-in toggle) */
  ambientAudioSrc?: string;
  ambientAudioKb?: number;
  forcedTier?: QualityTier;
}
