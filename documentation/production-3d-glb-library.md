# Production-Ready 3D GLB Asset Library (1,125 Unique Models)

This library contains **1,125 genuinely unique, downloaded, validated, deduplicated, and optimized glTF 2.0 binary (`.glb`) models** processed end-to-end with `gltf-validator`, `@gltf-transform`, and `meshoptimizer`.

> **Git storage note:** Raw and optimized `.glb` binary files (~2.2 GB across originals + 3 optimization profiles) are kept locally on disk and excluded via `.gitignore` so the Git repository stays lightweight. Every catalog entry, validation report, optimization report, preview SVG, R3F component, and reproducible pipeline script is committed to Git so anyone can rebuild the exact local binary vault in minutes.

## Verified Metrics (`catalog/optimization-report.json` & `assets/3d/metadata/validation-report.json`)

| Metric | Verified Result |
|---|---|
| Raw GLB models downloaded | `1,236` (`24` failed/skipped, `1,011.89 MB` raw) |
| Duplicates removed (SHA-256 + geometry signature) | `111` |
| **Unique production assets** | **`1,125`** |
| Clean validated (`gltf-validator`) | `1,123` (`2` awaiting review, `0` failed) |
| `standard` profile optimized (`meshopt + quantize + dedup + prune`) | `1,069` (`56` already-optimal/kept source, `0` failures) |
| `lite` profile optimized (mobile/environmental + `simplify`) | `600` |
| `ultra` profile optimized (lossless hero fidelity) | `150` |
| Raw → Standard size | `969.68 MB → 697.29 MB` (**saved `272.39 MB` / `28.1%`**) |
| Mobile suitability | `1,055` `mobile-ready` · `66` `desktop-recommended` · `4` `heavy-review` |
| Animated models | `22` (including Three.js MIT rigged characters & creatures) |
| Licenses | `1,096` `CC0-1.0` · `17` `CC-BY-4.0` · `12` `MIT` (**100% permissive**) |
| Previews | `1,113` verified remote thumbnails + `12` generated SVG cards |

## Category Breakdown (`catalog/categories.json`)

| Category | Models | Standard MB | Animated | Mobile-Ready |
|---|---:|---:|---:|---:|
| `animals` | 99 | 57.46 | 5 | 98 |
| `nature` | 96 | 60.99 | 2 | 96 |
| `space` | 94 | 72.21 | 0 | 92 |
| `fantasy` | 90 | 36.05 | 0 | 90 |
| `interiors` | 88 | 67.36 | 1 | 82 |
| `industrial` | 86 | 74.49 | 0 | 70 |
| `props` | 85 | 16.76 | 7 | 81 |
| `sci-fi` | 80 | 24.35 | 0 | 80 |
| `environment` | 76 | 42.15 | 1 | 76 |
| `architecture` | 74 | 54.24 | 0 | 66 |
| `vehicles` | 70 | 62.23 | 1 | 48 |
| `food` | 66 | 47.49 | 0 | 65 |
| `fashion` | 56 | 34.98 | 0 | 54 |
| `electronics` | 37 | 27.79 | 0 | 36 |
| `characters` | 28 | 18.73 | 5 | 21 |

## Reproduce the Entire Pipeline

```bash
npm --prefix tools install
npm run library:download
npm run library:validate
npm run library:optimize
npm run library:previews
```

## Reusable React Three Fiber Components (`components/3d-library/`)

- `GLBViewer` — Responsive viewer with `OrbitControls`, `Bounds`, `ErrorBoundary`, poster fallback & reduced-motion pause
- `ModelLoader` — Cached GLB loader with shadow configuration & optional GPU disposal
- `ModelShowcase` — Lazy `IntersectionObserver` split section (HTML copy + 3D canvas)
- `AnimatedModel` — Embedded glTF animation clip playback with `prefers-reduced-motion` guard
- `ScrollDrivenModel` — Reversible `progress` `[0..1]` scrubbing
- `InteractiveProductViewer` — Runtime `lite` / `standard` / `ultra` profile switcher
- `EnvironmentScene` — Calibrated studio IBL, directional key light & soft contact shadows
- `ModelPreloader` — Selective capped preloader (never preloads all 1,125 models)

## Local 3D Asset Browser & QC Dashboard

Serve the repository over HTTP (e.g., `npx serve .`) and open [`../previews/3d-library.html`](../previews/3d-library.html) to search, filter by category/triangles/size/profile/animation, inspect materials/animations in real Three.js (`MeshoptDecoder`), view QC metrics, and copy local paths or R3F snippets.
