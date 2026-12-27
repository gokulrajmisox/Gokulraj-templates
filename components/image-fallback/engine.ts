/**
 * Gokulraj Templates — Intelligent Website Image Fallback Engine
 *
 * Strict HDR Web Images by Default priority (FCD Section 37):
 *   1. Existing image from the user's website
 *   2. Existing image from the user's repository / assets folder
 *   3. Relevant image from user-supplied resources
 *   4. Context-aware license-safe HDR web photography via official APIs/press sources:
 *        - Unsplash API (hotlink + photographer attribution + download tracking)
 *        - Pexels API
 *        - Pixabay API
 *        - Wikimedia Commons API (no key required)
 *        - Openverse API (no key required)
 *   5. Photorealistic generated image ONLY when no suitable HDR web photo exists
 *      for a very specific subject (matching template crop and art direction)
 *   6. Neutral inline SVG placeholder strictly as a runtime load-error safety net
 *
 * Hero target: minimum 2400px on the long edge where available.
 * Never hotlinks random Google Images results, never scrapes websites, never bypasses
 * access controls, never invents fake URLs, and never claims external images are owned
 * by Gokulraj Templates.
 *
 * Origin: Original MIT implementation
 */

export const HERO_MIN_LONG_EDGE_PX = 2400;

export type ImageProvider =
  | "user"
  | "unsplash"
  | "pexels"
  | "pixabay"
  | "wikimedia"
  | "openverse"
  | "generated"
  | "placeholder";

export interface ImageMetadata {
  url: string;
  sourcePage: string;
  creator: string;
  license: string;
  attributionRequired: boolean;
  attributionText: string;
  downloadTrackingUrl?: string;
  alt: string;
  section: string;
  searchQuery: string;
  provider: ImageProvider;
  width?: number;
  height?: number;
}

export interface SlotMappingInput {
  section: string;
  subject: string;
  userAssetUrl?: string | null;
  repoAssetPath?: string | null;
  suppliedResourceUrl?: string | null;
  aspectRatio?: "16/9" | "4/3" | "1/1" | "3/4";
  isHero?: boolean;
}

export interface SlotMappingResult {
  section: string;
  priorityTier: 1 | 2 | 3 | 4 | 5 | 6;
  status: "preserved-user" | "preserved-repo" | "preserved-supplied" | "needs-fallback-search" | "placeholder";
  resolvedUrl: string | null;
  recommendedQuery: string;
  minLongEdgePx?: number;
}

const GENERIC_BANNED_TERMS = /\b(beautiful background|modern website image|nice photo|cool image|aesthetic wallpaper|stock photo)\b/gi;

/**
 * Checks whether reported dimensions satisfy the HDR hero long-edge target (2400px).
 */
export function meetsHeroResolution(width?: number, height?: number): boolean {
  if (!width || !height) return false;
  return Math.max(width, height) >= HERO_MIN_LONG_EDGE_PX;
}

/**
 * Generates a specific, subject-led query targeting HDR real photography
 * instead of generic filler words.
 */
export function buildContextQuery(section: string, subject: string, industry?: string): string {
  const cleanedSubject = `${industry || ""} ${subject}`.replace(GENERIC_BANNED_TERMS, "").replace(/\s+/g, " ").trim();
  const s = section.toLowerCase();

  if (s.includes("hero")) {
    return `${cleanedSubject} high dynamic range editorial wide shot natural light negative space`.trim();
  }
  if (s.includes("team") || s.includes("about")) {
    return `${cleanedSubject} candid studio workspace portrait natural light`.trim();
  }
  if (s.includes("product")) {
    return `${cleanedSubject} studio product photography crisp lighting clean depth`.trim();
  }
  if (s.includes("portfolio") || s.includes("project")) {
    return `${cleanedSubject} editorial detail photography cinematic light`.trim();
  }
  if (s.includes("service")) {
    return `${cleanedSubject} hands working craft environment natural light`.trim();
  }
  return cleanedSubject || "editorial real photography natural light";
}

/**
 * Automatically maps template image slots against existing user assets BEFORE searching externally.
 */
export function mapTemplateImageSlots(slots: SlotMappingInput[], industry?: string): SlotMappingResult[] {
  return slots.map((slot) => {
    const recommendedQuery = buildContextQuery(slot.section, slot.subject, industry);
    if (slot.userAssetUrl) {
      return {
        section: slot.section,
        priorityTier: 1,
        status: "preserved-user",
        resolvedUrl: slot.userAssetUrl,
        recommendedQuery,
      };
    }
    if (slot.repoAssetPath) {
      return {
        section: slot.section,
        priorityTier: 2,
        status: "preserved-repo",
        resolvedUrl: slot.repoAssetPath,
        recommendedQuery,
      };
    }
    if (slot.suppliedResourceUrl) {
      return {
        section: slot.section,
        priorityTier: 3,
        status: "preserved-supplied",
        resolvedUrl: slot.suppliedResourceUrl,
        recommendedQuery,
      };
    }
    const isHero = slot.isHero ?? slot.section.toLowerCase().includes("hero");
    return {
      section: slot.section,
      priorityTier: 4,
      status: "needs-fallback-search",
      resolvedUrl: null,
      recommendedQuery,
      ...(isHero ? { minLongEdgePx: HERO_MIN_LONG_EDGE_PX } : {}),
    };
  });
}

/**
 * Generates a neutral SVG data URI placeholder when no licensed image is available.
 */
export function createNeutralPlaceholder(label: string, width = 800, height = 500): string {
  const safe = label.replace(/[<>&"']/g, "");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="${safe}">
    <rect width="${width}" height="${height}" fill="#ece9e1"/>
    <rect x="24" y="24" width="${width - 48}" height="${height - 48}" rx="12" fill="none" stroke="#c8c3b8" stroke-width="1.5"/>
    <text x="50%" y="50%" text-anchor="middle" dominant-baseline="middle" font-family="ui-sans-serif,system-ui,sans-serif" font-size="18" fill="#5a5750">${safe}</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

/**
 * Searches Openverse (no API key required) for openly licensed CC/PD photography.
 */
export async function searchOpenverse(query: string, section: string, limit = 5): Promise<ImageMetadata[]> {
  const url = `https://api.openverse.org/v1/images/?q=${encodeURIComponent(query)}&page_size=${limit}&license_type=commercial`;
  const res = await fetch(url, { headers: { "User-Agent": "Gokulraj-Templates-ImageFallback/1.0" } });
  if (!res.ok) throw new Error(`Openverse API HTTP ${res.status}`);
  const data = await res.json();
  return (data.results || []).map((item: any) => ({
    url: item.url,
    sourcePage: item.foreign_landing_url || item.url,
    creator: item.creator || "Unknown Creator",
    license: `${item.license || "cc"} ${item.license_version || ""}`.trim().toUpperCase(),
    attributionRequired: String(item.license || "").toLowerCase() !== "cc0" && String(item.license || "").toLowerCase() !== "pdm",
    attributionText: item.attribution || `${item.title || "Image"} by ${item.creator || "Unknown"} (${item.license || "CC"}) via Openverse`,
    alt: item.title || query,
    section,
    searchQuery: query,
    provider: "openverse" as const,
    width: item.width,
    height: item.height,
  }));
}

/**
 * Searches Wikimedia Commons (no API key required) for public-domain / CC imagery.
 */
export async function searchWikimediaCommons(query: string, section: string, limit = 5): Promise<ImageMetadata[]> {
  const params = new URLSearchParams({
    action: "query",
    format: "json",
    origin: "*",
    generator: "search",
    gsrnamespace: "6",
    gsrlimit: String(limit),
    gsrsearch: `${query} filetype:bitmap`,
    prop: "imageinfo",
    iiprop: "url|size|extmetadata",
  });
  const res = await fetch(`https://commons.wikimedia.org/w/api.php?${params.toString()}`);
  if (!res.ok) throw new Error(`Wikimedia Commons API HTTP ${res.status}`);
  const data = await res.json();
  const pages = Object.values(data?.query?.pages || {}) as any[];
  return pages
    .map((p) => {
      const info = p.imageinfo?.[0];
      if (!info?.url) return null;
      const ext = info.extmetadata || {};
      const creator = String(ext.Artist?.value || "Wikimedia Commons Contributor").replace(/<[^>]+>/g, "").trim();
      const lic = String(ext.LicenseShortName?.value || "See Wikimedia Commons").trim();
      return {
        url: info.url,
        sourcePage: info.descriptionurl || info.url,
        creator,
        license: lic,
        attributionRequired: !/public domain|cc0/i.test(lic),
        attributionText: `${p.title?.replace(/^File:/, "") || query} by ${creator} (${lic}, Wikimedia Commons)`,
        alt: p.title?.replace(/^File:/, "") || query,
        section,
        searchQuery: query,
        provider: "wikimedia" as const,
        width: info.width,
        height: info.height,
      };
    })
    .filter(Boolean) as ImageMetadata[];
}

/**
 * Official Unsplash API adapter (preserves required hotlinking, attribution, and download tracking).
 * Requires UNSPLASH_ACCESS_KEY supplied at runtime — never hardcode keys.
 */
export async function searchUnsplash(
  query: string,
  section: string,
  accessKey: string,
  limit = 5,
  preferHeroRes = false
): Promise<ImageMetadata[]> {
  if (!accessKey) throw new Error("UNSPLASH_ACCESS_KEY required for Unsplash API");
  const res = await fetch(
    `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&per_page=${limit}&content_filter=high`,
    { headers: { Authorization: `Client-ID ${accessKey}` } }
  );
  if (!res.ok) throw new Error(`Unsplash API HTTP ${res.status}`);
  const data = await res.json();
  return (data.results || []).map((item: any) => ({
    url: preferHeroRes && item.urls?.raw
      ? `${item.urls.raw}&w=${HERO_MIN_LONG_EDGE_PX}&auto=format&fit=max&q=85`
      : item.urls?.regular || item.urls?.full,
    sourcePage: item.links?.html,
    creator: item.user?.name || "Unsplash Photographer",
    license: "Unsplash License",
    attributionRequired: true,
    attributionText: `Photo by ${item.user?.name} on Unsplash (${item.links?.html})`,
    downloadTrackingUrl: item.links?.download_location,
    alt: item.alt_description || item.description || query,
    section,
    searchQuery: query,
    provider: "unsplash" as const,
    width: item.width,
    height: item.height,
  }));
}

/**
 * Official Pexels API adapter. Requires PEXELS_API_KEY at runtime.
 */
export async function searchPexels(
  query: string,
  section: string,
  apiKey: string,
  limit = 5,
  preferHeroRes = false
): Promise<ImageMetadata[]> {
  if (!apiKey) throw new Error("PEXELS_API_KEY required for Pexels API");
  const res = await fetch(
    `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=${limit}`,
    { headers: { Authorization: apiKey } }
  );
  if (!res.ok) throw new Error(`Pexels API HTTP ${res.status}`);
  const data = await res.json();
  return (data.photos || []).map((item: any) => ({
    url: preferHeroRes
      ? item.src?.original || item.src?.large2x || item.src?.large
      : item.src?.large2x || item.src?.large,
    sourcePage: item.url,
    creator: item.photographer || "Pexels Photographer",
    license: "Pexels License",
    attributionRequired: true,
    attributionText: `Photo by ${item.photographer} on Pexels (${item.url})`,
    alt: item.alt || query,
    section,
    searchQuery: query,
    provider: "pexels" as const,
    width: item.width,
    height: item.height,
  }));
}
