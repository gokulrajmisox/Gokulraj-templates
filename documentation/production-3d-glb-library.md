# Audited Production 3D GLB Asset Library (`406` Visually Verified Models)

> **Golden rule:** *No wireframe junk. No unfinished geometry. No untextured placeholders. Only clean, realistic, production-ready 3D assets.*

Following a full binary PBR audit, `gltf-validator` verification, **real Three.js PBR WebGL rendering (`RoomEnvironment` IBL + `ACESFilmicToneMapping`)**, and manual contact-sheet inspection on **2026-12-25**, the library was aggressively pruned from `1,125` un-audited entries down to **`406` visually verified, production-ready models** (`343` photoreal PBR + `63` high-quality stylized).

> **Git storage note:** Raw and optimized `.glb` binaries remain gitignored so Git stays lightweight. All **406 real rendered WebP studio previews** (`assets/3d/previews/*.webp`, **`0.65 MB` total**), complete metadata catalogs, rejection logs, optimization reports, and R3F components are committed to Git.

## Verified Audit Summary (`catalog/audit-report.json` & `catalog/optimization-report.json`)

| Metric | Audited Result |
|---|---:|
| Previous un-audited catalog count | `1,125` |
| **Retained visually verified assets** | **`406`** (`343` photoreal · `63` stylized) |
| Rejected from catalog & deleted from disk | `719` |
| Additional uncataloged duplicate source GLBs deleted | `111` (`830` total source GLBs removed) |
| Rejected optimized GLBs deleted | `959` (`198` lite · `663` standard · `98` ultra) |
| Clean `gltf-validator` status | `405` clean · `1` validated-with-notes (`threejs-soldier`)* |
| `standard` optimized GLBs verified on disk | **`406`** (`496.07 MB → 318.10 MB`, saved **`177.98 MB` / `35.9%`**) |
| `lite` optimized GLBs verified on disk | **`402`** (`threejs-iridescencelamp` skipped — lampshade seam under `simplify(0.55)`) |
| `ultra` optimized GLBs verified on disk | **`52`** (lossless hero fidelity) |
| Real rendered WebP studio previews | **`406`** (`0.65 MB` total; `12` old SVG wireframe placeholders removed) |
| Animated models retained | `2` (`threejs-michelle`, `threejs-soldier`) |
| Licenses | `398` `CC0-1.0` · `4` `CC-BY-4.0` · `4` `MIT` (**100% permissive**) |
| Physics / mass metadata | Truthfully `physicsMetadataProvided: false` (not supplied by source GLBs) |

\* `threejs-soldier` has `0` fatal errors and renders cleanly in Three.js PBR; `gltf-validator` reports runtime-generated tangent space & unused `TEXCOORD` attributes.

### Rejection Breakdown (`catalog/rejected-models.json`)

| Rejection Reason | Count | Evidence |
|---|---:|---|
| `toxsam-low-poly-or-kit-fragment` | `515` | 312/515 under 500 tris; top PBR candidates inspected visually showed wireframe whale (`CAIO Whale 01`), exploded floating parts, untextured white head, wireframe tower rings, and flat VR-world kit pieces. |
| `mint-low-poly-primitive` | `105` | Flat untextured coaches, primitive cone trees, clipping mini-cars, cutaway boxes verified in `mint_sample_02.png`. |
| `visual-reject-primitive-or-artifact` | `47` | Disembodied body parts, blank white boxes/slabs/cylinders, plain untextured planet spheres, `mercury-planet` circle artifacts, `phobos-mars-moon` malformed shape, near-duplicate figurines. |
| `khronos-test-fixture-or-logo-prop` | `27` | Unit-test cubes, alpha/anisotropy/normal-tangent charts, plain shader balls, `LightVisibility` haze, untextured stick figures, `glTF`/Cesium logo props. |
| `visual-reject-stylized-simple-or-dup` | `17` | Simple ovals/ellipsoids, disembodied head-on-peg, plain white ghost sheet, near-duplicates of photoreal equivalents. |
| `threejs-untextured-or-broken` | `8` | `Flower` (80t primitive), flat vertex-color birds/horse (missing normals/textures), `ShadowmappableMesh` (12 validator errors, debug cube), `RobotExpressive` (no UVs/textures), `Xbot` (untextured mannequin). |

## Optimization Visual Fidelity Check

Rendered **Original vs Standard vs Lite** side-by-side in Three.js PBR SwiftShader (`320×240`, RMSE out of `255`) across 10 representative hero models:
- **Standard (`meshopt + quantize + dedup + prune`):** **RMSE `0.28–0.69`** — visually indistinguishable from source.
- **Lite (`simplify(0.55) + meshopt + quantize`):** **RMSE `1.06–3.34`** — clean on `9/10`; minor lampshade seam observed on `threejs-iridescencelamp`, whose `lite` variant was **removed** to protect quality.

## Category Breakdown (`catalog/categories.json`)

| Category | Total | Photoreal | Stylized | Standard MB | Animated | Mobile-Ready |
|---|---:|---:|---:|---:|---:|---:|
| `food` | 53 | 52 | 1 | 37.35 | 0 | 53 |
| `industrial` | 52 | 50 | 2 | 42.20 | 0 | 44 |
| `interiors` | 48 | 43 | 5 | 44.37 | 0 | 43 |
| `fashion` | 47 | 44 | 3 | 29.80 | 0 | 46 |
| `animals` | 46 | 33 | 13 | 36.60 | 0 | 45 |
| `vehicles` | 42 | 35 | 7 | 39.32 | 0 | 26 |
| `nature` | 32 | 16 | 16 | 22.58 | 0 | 32 |
| `space` | 27 | 22 | 5 | 22.88 | 0 | 26 |
| `electronics` | 26 | 26 | 0 | 16.87 | 0 | 26 |
| `fantasy` | 14 | 10 | 4 | 9.46 | 0 | 14 |
| `characters` | 11 | 6 | 5 | 10.75 | 2 | 6 |
| `architecture` | 7 | 6 | 1 | 5.42 | 0 | 7 |
| `environment` | 1 | 0 | 1 | 0.51 | 0 | 1 |

## Verified-Only AI Selection

`scripts/fetch-resource.mjs` enforces `visualAuditStatus === "verified"` by default and refuses unverified remote entries from `assets/3d/catalog/` unless `--allow-unverified` is explicitly passed for manual audit:

```bash
node scripts/fetch-resource.mjs --list --type models --tier photoreal --query "chair" --limit 10
node scripts/fetch-resource.mjs --model mint-leather-armchair --profile standard --dest ./out/models
```

## Local 3D Asset Browser & QC Dashboard

Serve the repo over HTTP (e.g., `npx serve .`) and open [`../previews/3d-library.html`](../previews/3d-library.html) to browse all `406` visually verified models with real PBR WebP thumbnails, filter by category / `photoreal` vs `stylized` / triangle count / size / animation, inspect live in Three.js, and copy paths or R3F snippets.
