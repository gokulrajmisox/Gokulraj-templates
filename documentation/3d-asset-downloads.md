# 3D Asset Vault Downloads (`3d-assets-v2.0.0-audited`)

> **Important status notice (2026-12-25):** The previous `3d-assets-v1.0.0` archives contained **719 rejected models** (low-poly primitives, wireframe kit fragments, untextured meshes, test fixtures) and were **never uploaded** because `uploads.github.com` returned `HTTP 401: Bad credentials` in the cloud VM. Those archive definitions are now marked **`superseded-do-not-use`** in [`../catalog/release-checksums.json`](../catalog/release-checksums.json).

## Current Audited Local Library (Ready to Package)

Rebuild release archives strictly from the **`406` visually verified** models documented in [`production-3d-glb-library.md`](production-3d-glb-library.md) and [`../catalog/assets.json`](../catalog/assets.json):

| Profile | Audited GLB Count | Disk Total / Notes |
|---|---:|---|
| **Standard** | `406` | `318.10 MB` (saved `177.98 MB` / `35.9%` vs raw; RMSE `0.28–0.69`) |
| **Lite** | `402` | Mobile/lightweight (`threejs-iridescencelamp` excluded due to lampshade seam under `simplify(0.55)`) |
| **Ultra** | `52` | Lossless hero fidelity (`dedup + prune + reorder`) |

## Attribution & Licensing

All `406` retained assets are permissively licensed:
- `398` **CC0-1.0** (public domain; credit appreciated)
- `4` **CC-BY-4.0** (attribution required)
- `4` **MIT** (Three.js examples; attribution required)

Full per-model attribution lives in [`../catalog/assets.json`](../catalog/assets.json) and [`../catalog/licenses.json`](../catalog/licenses.json).

## Publishing `3d-assets-v2.0.0-audited`

1. Package the three folders inside `assets/3d/optimized/{lite,standard,ultra}/` (only the `406` audited models exist on disk), keeping category folders, `manifest.json`, and `LICENSES.json`.
2. Record real byte sizes and SHA-256 checksums in `catalog/release-checksums.json`.
3. Create release `3d-assets-v2.0.0-audited` via `gh release create` and upload from an environment with `uploads.github.com` credentials.
4. Verify remote byte sizes via `gh api repos/gokulrajmisox/Gokulraj-templates/releases/tags/3d-assets-v2.0.0-audited`, then restore `releaseArchiveUrls` in `catalog/assets.json`.
