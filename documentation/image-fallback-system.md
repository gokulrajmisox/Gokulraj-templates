# Image Source Rule — HDR Web Images by Default

Implementation: [`../components/image-fallback/engine.ts`](../components/image-fallback/engine.ts) and [`../components/smart-image/SmartImage.tsx`](../components/smart-image/SmartImage.tsx).
Governing rule: [`frontend-craft-director` Section 37](https://github.com/gokulrajmisox/frontend-craft-director/blob/main/references/content-preservation-and-assets.md).

**Default behavior:**
- **User images given** → use the user's images first; never replace them with stock or web images.
- **User images NOT given** → automatically source high-quality HDR-style real web photography and finish the design without asking. Never leave empty placeholders, grey boxes, broken slots, or generic AI-looking filler.

## Priority Order

1. **Original website image** (highest priority — always preserve the user's real photography).
2. **Existing repo/assets image** (local project files).
3. **User-supplied resources** (attached files, Drive, design exports).
4. **License-safe HDR web photography** via official APIs or permitted brand/press sources (**never hotlink random Google Images results**):
   - **Openverse API** (`https://api.openverse.org/v1/images/`) — no API key required; returns license & attribution metadata.
   - **Wikimedia Commons API** (`https://commons.wikimedia.org/w/api.php`) — no API key required; returns `LicenseShortName` & creator.
   - **Unsplash API** — requires `UNSPLASH_ACCESS_KEY`; must hotlink returned URLs, display photographer attribution, and trigger `download_location` (use `preferHeroRes` for `2400px+` hero slots).
   - **Pexels API** — requires `PEXELS_API_KEY`; credit photographer and link back (use `preferHeroRes` for `original` hero resolution).
   - **Pixabay API** — requires `PIXABAY_API_KEY`; follow API caching terms.
5. **Photorealistic generated image** — only when no suitable HDR web photo exists for a very specific subject, matching the template crop and art direction rather than settling for a weak stock photo.
6. **Neutral SVG placeholder** (`assets/images/placeholders/neutral-slot.svg`) — strictly as a runtime load-error safety net, never as an intentional empty design slot.

## Mandatory Quality & Delivery Standards

- **Real photography first:** Sharp detail, rich dynamic range, strong light/shadow depth, cinematic color, and category-accurate subjects (no abstract filler).
- **Minimum hero size:** **`2400px` on the long edge** where available (`HERO_MIN_LONG_EDGE_PX` / `meetsHeroResolution`).
- **Layout lock & headline space:** Match the template's original image role, crop, `aspect-ratio`, focal point, and position; keep negative space where headlines sit over media; use full-bleed heroes when supported.
- **Color reuse:** Extract accents, gradients, overlays, and section backgrounds directly from the selected image.
- **Delivery & a11y:** Responsive sizes (`srcset`/`sizes`), WebP/AVIF where supported, `loading="lazy"` below the fold, `priority` (`loading="eager"`, `decoding="sync"`, `fetchPriority="high"`) on hero media via `SmartImage`, explicit `width`/`height` or `aspect-ratio` (zero CLS), and meaningful `alt` text.
- **Attribution & verification:** Record source URL, creator, license, and credit in project documentation; **verify every image URL loads** before finishing and replace broken, low-resolution, watermarked, or off-topic images.

## Context-Aware Querying

Banned generic queries: *"beautiful background"*, *"modern website image"*, *"nice photo"*, *"aesthetic wallpaper"*, *"stock photo"*.

Use `buildContextQuery(section, subject, industry)` to derive specific subject-focused HDR queries.

## Verification

```bash
node scripts/verify-image-sources/index.mjs
```

Stores output in `assets/images/fallback/source-verification.json`.
