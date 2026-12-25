# 3D Asset Vault Catalogue

The Gokulraj Templates 3D Asset Vault indexes **3,007 unique, deduplicated GLB/GLTF models** across **29/29 canonical categories** without bloating the main Git repository with multi-gigabyte binaries.

## Current Snapshot (`assets/3d/catalog/stats.json`)

- **Total unique models:** 3,007 (`11` duplicates removed automatically)
- **Permissive licenses:** 2,917 (`2,754` CC0-1.0, `100` MIT, `62` CC-BY-4.0, `1` Apache-2.0)
- **Review-required / unverified:** `2` CC-BY-NC-4.0, `5` License-See-Source, `1` CC-unspecified, `8` UNLICENSED, `74` unknown
- **Formats:** `2,442` GLB, `565` GLTF
- **Thumbnail coverage:** `2,810 / 3,007` (93.4%) real remote thumbnails + `29` neutral category SVG placeholders
- **Live validation:** `32 / 32` stratified remote GLB/GLTF HTTP Range probes passed (`glTF` magic bytes / JSON headers); `197 / 197` local models verified as Git LFS pointers

## Sources

| Source | Models | License Pattern |
|---|---|---|
| Poly Haven (`polyhaven.com/models`) | 522 | CC0-1.0 |
| KhronosGroup/glTF-Sample-Assets | 157 | Per-model (parsed from `## Legal` in each model README) |
| ToxSam Open Source 3D Assets (`toxsam/open-source-3d-assets`) | 991 | CC0-1.0 |
| Mint Free 3D Models (`mintdotgg/free-3d-models`) | 1,140 (balanced across 38 source categories) | CC0-1.0 |
| Local `Gokulraj-templates` Git LFS snapshots | 197 | Per-template (verify before commercial use) |

## Search CLI

```bash
node scripts/search-registry.mjs --vault --category architecture --license CC0-1.0 --limit 10
node scripts/search-registry.mjs --vault --query "helmet" --limit 10
node scripts/search-registry.mjs --vault --animated --limit 10
```

## React Integration

```tsx
import { SmartModel } from "./components/smart-model/SmartModel";
import { AssetVaultBrowser } from "./components/asset-browser/AssetVaultBrowser";
import indexData from "./assets/3d/catalog/index.json";

// Lazy single model on a page:
<SmartModel
  modelUrl="https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Assets/main/Models/ToyCar/glTF-Binary/ToyCar.glb"
  posterUrl="https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Assets/main/Models/ToyCar/screenshot/screenshot_large.jpg"
  title="Toy Car"
  attribution="Guido Odendahl & Eric Chadwick (CC0-1.0)"
/>

// Full searchable vault browser (max ONE WebGL canvas mounted on demand):
<AssetVaultBrowser entries={indexData} pageSize={24} />
```

## Storage Architecture

- **Git:** Metadata JSON (`models.json`, `index.json`, `categories.json`, `stats.json`, reports), scripts, docs, and lightweight neutral SVG placeholders.
- **Remote CDN / GitHub Raw / Object Storage:** Full `.glb`/`.gltf` binaries and remote thumbnails.
- **Git LFS:** Existing local template 3D snapshots (`197` unique pointers).
