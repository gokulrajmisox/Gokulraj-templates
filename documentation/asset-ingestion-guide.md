# 3D Asset Ingestion & Optimization Guide

All vault scripts live in `scripts/` and run on Node.js 18+ with zero required npm dependencies for ingestion, deduplication, validation, and thumbnail auditing.

## Pipeline Commands

```bash
# 1. Ingest from Poly Haven, Khronos, ToxSam, Mint CC0, and local registry + dedup + build shards
node scripts/build-catalog/index.mjs --run-all

# 2. Audit thumbnail coverage and generate neutral category SVG placeholders
node scripts/generate-thumbnails/index.mjs

# 3. Validate unique count (>= 1,000), schema, Git LFS pointers, and live remote GLB/GLTF headers
node scripts/validate-models/index.mjs --sample 32 --min 1000

# 4. Optimize an individual GLB model safely (requires optional @gltf-transform/cli)
node scripts/optimize-models/index.mjs --check
node scripts/optimize-models/index.mjs --input raw.glb --output public/models/model.glb --preset web
```

## Individual Scripts

- `scripts/ingest-models/index.mjs` — Multi-source API & registry ingestion mapped into 29 canonical categories.
- `scripts/deduplicate-assets/index.mjs` — Removes duplicates by SHA-256, normalized URL, local path, and source/name/size signature.
- `scripts/build-catalog/index.mjs` — Writes `models.json`, compact `index.json`, `categories.json`, and `stats.json`.
- `scripts/generate-thumbnails/index.mjs` — Audits remote thumbnail coverage & creates category SVG fallbacks.
- `scripts/validate-models/index.mjs` — Validates schema, counts, LFS pointers, and HTTP Range GLB/GLTF headers.
- `scripts/optimize-models/index.mjs` — Non-destructive wrapper for `@gltf-transform/cli` (`web`, `mobile`, `lossless`).
