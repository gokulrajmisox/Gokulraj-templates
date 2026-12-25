# 3D Asset Vault Downloads (`3d-assets-v1.0.0`)

Pre-optimized, `gltf-validator` checked, deduplicated glTF 2.0 binary (`.glb`) release archives — keeping Git history lightweight while preserving full category folders (`<profile>/<category>/<assetId>.glb`), `manifest.json`, and `LICENSES.json` inside every archive.

- **GitHub Release URL (target):** https://github.com/gokulrajmisox/Gokulraj-templates/releases/tag/3d-assets-v1.0.0
- **Current upload status:** **Pending binary upload** — in the Antigravity Cloud VM, `api.github.com` successfully created the draft release, but **`uploads.github.com` returned `HTTP 401: Bad credentials`** (the temporary draft was automatically discarded by `gh`). All three CRC-verified ZIP archives are built and preserved in the cloud workspace; see exact sizes and SHA-256 checksums below.

## Optimization Profiles & Verified Archives

| Profile | Archive | GLB Models | Archive Size | SHA-256 Checksum | Planned Direct URL |
|---|---|---:|---:|---|---|
| **Lite** | `glb-lite-v1.0.0.zip` | 600 | 383.65 MB (`402,287,874` B) | `3e86eb49fc50f13077ea81860817c3e01619693f769aafdc5494dfb643be442c` | `https://github.com/gokulrajmisox/Gokulraj-templates/releases/download/3d-assets-v1.0.0/glb-lite-v1.0.0.zip` |
| **Standard** | `glb-standard-v1.0.0.zip` | 1,069 | 622.25 MB (`652,477,598` B) | `5ed8115d269211a382b8a519983ff01f8ce5141ecaba90d134569ab7baa8dafc` | `https://github.com/gokulrajmisox/Gokulraj-templates/releases/download/3d-assets-v1.0.0/glb-standard-v1.0.0.zip` |
| **Ultra** | `glb-ultra-v1.0.0.zip` | 150 | 99.54 MB (`104,374,084` B) | `473347638c0d8129f7c8c6723b61d68ff1ea1effc5cc82a51a06c0276d2f300c` | `https://github.com/gokulrajmisox/Gokulraj-templates/releases/download/3d-assets-v1.0.0/glb-ultra-v1.0.0.zip` |

Every archive is **well below GitHub's 2 GB per-release-asset limit** and passed full `zipfile.testzip()` CRC verification with `0` invalid GLB headers and `0` unmapped categories.

### Archive Internal Layout

```text
<profile>/
  architecture/*.glb
  interiors/*.glb
  vehicles/*.glb
  characters/*.glb
  animals/*.glb
  nature/*.glb
  electronics/*.glb
  industrial/*.glb
  food/*.glb
  fashion/*.glb
  sci-fi/*.glb
  fantasy/*.glb
  space/*.glb
  environment/*.glb
  props/*.glb
  manifest.json
  LICENSES.json
```

## Automatic Installation (Once Release Assets Are Uploaded)

```bash
npm run assets:install:lite      # 600 models (~384 MB download)
npm run assets:install:standard  # 1,069 models (~622 MB download)
npm run assets:install:ultra     # 150 hero models (~100 MB download)
```

Options supported by [`../scripts/install-3d-assets.mjs`](../scripts/install-3d-assets.mjs):
- `--profile lite|standard|ultra`
- `--force` — re-download and overwrite existing profile folder
- `--keep-zip` — retain cached archive under `.cache/3d-releases/`

The installer supports HTTP Range resume, 3x retry with backoff, SHA-256 & byte-size integrity checks against [`../catalog/release-checksums.json`](../catalog/release-checksums.json), automatic fallback from `unzip` to Python `zipfile`, and skips redundant downloads when the profile is already installed.

## Attribution & Licensing

All `1,125` unique production assets are permissively licensed:
- `1,096` **CC0-1.0** (public domain; credit appreciated)
- `17` **CC-BY-4.0** (attribution required)
- `12` **MIT** (Three.js examples; attribution required)

Full per-model attribution metadata is included inside `catalog/assets.json`, `catalog/licenses.json`, and `LICENSES.json` inside every archive.

## Future Version Update Procedure

1. Run `npm run library:download && npm run library:validate && npm run library:optimize && npm run library:previews`.
2. Build versioned archives (`glb-{lite,standard,ultra}-vX.Y.Z.zip`) with CRC + GLB v2 checks and update `catalog/release-checksums.json`.
3. Create release `3d-assets-vX.Y.Z` via `gh release create`, upload the three archives, and verify every remote byte size via `gh api repos/gokulrajmisox/Gokulraj-templates/releases/tags/3d-assets-vX.Y.Z`.
4. Update `RELEASE_TAG` in `scripts/install-3d-assets.mjs`, `catalog/assets.json`, and this guide.
