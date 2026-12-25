# Third-Party Notices & Component Origin Matrix

Gokulraj Templates strictly distinguishes between **original MIT code**, **adapted third-party code**, and **external / Commons-Clause reference pointers**. Never claim third-party work as original Gokulraj work.

## Component Origin Matrix

| Path / Package | Origin | License | Redistribution Rule |
|---|---|---|---|
| `components/cursors/GokulrajCursor.tsx` | Original Gokulraj implementation (inspired by `frontend-craft-director/examples/cursor-specimen`) | MIT | Freely reusable and redistributable |
| `components/buttons/GokulrajButtons.tsx` | Original Gokulraj implementation | MIT | Freely reusable and redistributable |
| `components/cards/GokulrajCards.tsx` | Original Gokulraj implementation | MIT | Freely reusable and redistributable |
| `components/micro-interactions/MicroInteractions.tsx` | Original Gokulraj implementation | MIT | Freely reusable and redistributable |
| `components/model-viewer/SmartModelViewer.tsx` | Original Gokulraj implementation | MIT | Freely reusable and redistributable |
| `components/smart-model/SmartModel.tsx` | Original Gokulraj implementation | MIT | Freely reusable and redistributable |
| `components/asset-browser/AssetVaultBrowser.tsx` | Original Gokulraj implementation | MIT | Freely reusable and redistributable |
| `components/image-fallback/engine.ts` | Original Gokulraj implementation | MIT | Freely reusable and redistributable |
| `components/smart-image/SmartImage.tsx` | Original Gokulraj implementation | MIT | Freely reusable and redistributable |
| `01-awwwards-clones/dioramas-main/` | Third-party snapshot (Blendi — Twenty Worlds cinematic 3D framework) | MIT | Retain MIT copyright notice (`Copyright (c) 2026 Blendi`) when reusing |
| `06-saas-modern/react-bits-animated/` | Third-party snapshot (David Haz) | **MIT + Commons Clause v1.0** | Use in apps/websites/products; do **NOT** sell, sublicense, or redistribute components as a standalone bundle or ported pack |
| `06-saas-modern/animate-ui-motion/` | Third-party snapshot (Elliot Sutton) | **MIT + Commons Clause** | Use in apps/websites/products; do **NOT** sell or redistribute components standalone in original form |
| `06-saas-modern/magicui-animated/` | Third-party snapshot (Magic UI) | MIT | Retain MIT notice when reusing |
| `06-saas-modern/nextjs-animated-components/` | Third-party snapshot | MIT | Retain MIT notice when reusing |
| `06-saas-modern/liquid-glass-react/` | Third-party snapshot | MIT | Retain MIT notice when reusing |
| `frontend-craft-director` | Gokulraj governing skill (`https://github.com/gokulrajmisox/frontend-craft-director`) | MIT | Governing standard |

## 3D Asset Vault Sources

Every record in `assets/3d/catalog/models.json` carries its own per-model `license`, `licenseStatus`, `creator`, `sourceUrl`, and `attribution` field.

| Source | Models Indexed | License | Notes |
|---|---|---|---|
| Poly Haven (`https://polyhaven.com/models`) | 522 | CC0-1.0 | Public domain; optional credit appreciated |
| KhronosGroup/glTF-Sample-Assets | 157 | **Per-model** (CC0-1.0, CC-BY-4.0, CC-BY-NC-4.0, Apache-2.0, MIT, etc.) | Always verify each model's `license` & `attributionRequired` field |
| ToxSam Open Source 3D Assets (`toxsam/open-source-3d-assets`) | 991 | CC0-1.0 | Permanent GitHub raw GLB URLs |
| Mint Free 3D Models (`mintdotgg/free-3d-models`) | 1,140 (balanced from 8,529) | CC0-1.0 | Direct CDN GLB URLs |
| Local `Gokulraj-templates` Git LFS snapshots | 197 | **Per-template** (verify individual `licenseStatus`) | Stored as Git LFS pointers; verify before commercial use |

## Image Fallback Sources

| Source | Auth Required | Attribution / Usage |
|---|---|---|
| Openverse (`https://api.openverse.org/`) | None | Respect per-image license (`cc0`/`pdm` vs `cc-by`) |
| Wikimedia Commons (`https://commons.wikimedia.org/`) | None | Respect per-file `LicenseShortName` & creator credit |
| Unsplash (`https://unsplash.com/developers`) | `UNSPLASH_ACCESS_KEY` | Hotlink URLs, credit photographer, trigger `download_location` |
| Pexels (`https://www.pexels.com/api/`) | `PEXELS_API_KEY` | Credit photographer & link Pexels page |
| Pixabay (`https://pixabay.com/api/docs/`) | `PIXABAY_API_KEY` | Follow Pixabay API terms & caching rules |
