---
name: token-efficient-discovery
description: Search Gokulraj Templates registries with minimal context window consumption using scripts/search-registry.mjs and compact JSON manifests.
---

# Token-Efficient Discovery

Never ingest entire template directories or large JSON files into LLM context.

## Recommended Sequence

1. **Summary check (~70 lines):** Read `registry/stats.json`.
2. **Targeted CLI query (~10–30 lines):**
   - `node scripts/search-registry.mjs --query "<keyword>" --limit 8`
   - `node scripts/search-registry.mjs --category <cat> --stack <lib1,lib2> --limit 8`
   - `node scripts/search-registry.mjs --assets models-3d --query "<object>" --limit 8`
3. **Single-template drilldown:**
   - `node scripts/search-registry.mjs --info <template-id>`
4. **Open only `entryFiles`:** Read the 2–4 entry files listed in the JSON output.

## Files to Avoid Reading in Full

- `registry/assets.json` (large; filter via CLI instead)
- `registry/templates.json` (large; filter via CLI instead)
- `06-saas-modern/maxime-blog/public/static/search-index.json` (51.5 MB generated index)
