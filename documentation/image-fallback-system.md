# Intelligent Website Image Fallback System

Implementation: [`../components/image-fallback/engine.ts`](../components/image-fallback/engine.ts) and [`../components/smart-image/SmartImage.tsx`](../components/smart-image/SmartImage.tsx).

## 5-Tier Sourcing Priority

1. **Original website image** (highest priority — always preserve the user's real photography).
2. **Existing repo/assets image** (local project files).
3. **User-supplied resources** (attached files, Drive, design exports).
4. **Approved official image APIs** (context-aware queries only):
   - **Openverse API** (`https://api.openverse.org/v1/images/`) — no API key required; returns license & attribution metadata.
   - **Wikimedia Commons API** (`https://commons.wikimedia.org/w/api.php`) — no API key required; returns `LicenseShortName` & creator.
   - **Unsplash API** — requires `UNSPLASH_ACCESS_KEY`; must hotlink returned URLs, display photographer attribution, and trigger `download_location`.
   - **Pexels API** — requires `PEXELS_API_KEY`; credit photographer and link back.
   - **Pixabay API** — requires `PIXABAY_API_KEY`; follow API caching terms.
5. **Neutral SVG placeholder** (`assets/images/placeholders/neutral-slot.svg`) only if no licensed image is available.

## Context-Aware Querying

Banned generic queries: *"beautiful background"*, *"modern website image"*, *"nice photo"*, *"aesthetic wallpaper"*.

Use `buildContextQuery(section, subject, industry)` to derive real subject-focused queries (e.g., `"architecture hero"` → `"architecture boutique residential exterior editorial wide shot natural light"`).

## Verification

```bash
node scripts/verify-image-sources/index.mjs
```

Stores output in `assets/images/fallback/source-verification.json`.
