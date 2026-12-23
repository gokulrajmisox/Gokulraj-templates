# Gokulraj Templates

> **An open-source frontend design intelligence library and agent skills collection for reusable templates, 3D assets, animations, and token-efficient AI-assisted development.**

---

## Why This Project Exists

AI coding agents routinely waste thousands of tokens regenerating generic landing pages, fake primitive 3D geometry, and repetitive animation boilerplate from scratch—even when battle-tested templates, real `.glb` models, HDR environment maps, and GLSL shaders already exist locally.

**Gokulraj Templates** turns a curated archive of **255 frontend implementations** and **690 indexed assets** into a searchable, token-efficient **Design Intelligence Library** paired with **Agent Skills** (`SKILL.md`).

Instead of dumping entire folders into context, agents follow a strict workflow:

```text
REQUEST → SEARCH REGISTRY → SELECT TEMPLATE → INSPECT RELEVANT FILES → REUSE ASSETS → ADAPT → VALIDATE
```

---

## Inventory Snapshot

Generated automatically by [`scripts/scan-collection.mjs`](scripts/scan-collection.mjs) → [`registry/stats.json`](registry/stats.json):

| Metric | Count |
|---|---|
| **Templates indexed** | **255** |
| **Assets indexed** | **690** (287 3D models, 223 shaders, 37 HDR/EXR environments, 4 textures, 139 icons) |
| **Reusable component libraries & shader demos** | **33** |
| **Templates with 3D / WebGL** | **83** |
| **Templates with motion libraries** | **131** (GSAP, ScrollTrigger, Lenis, Locomotive Scroll, Framer Motion, Barba.js) |
| **Duplicate asset groups detected** | **53** (~42.31 MB redundant, tracked via SHA-256) |
| **Agent Skills created** | **5** (1 root `SKILL.md` + 4 specialized sub-skills) |
| **Missing preview thumbnails** | **255** (tracked honestly in registry for future capture) |

> **Snapshot note:** This repository snapshot contains source code, 3D models (`.glb`, `.gltf`, `.fbx`, `.obj`, `.bin`, `.blend`), HDR/EXR environments, textures (`.tif`), GLSL shaders, and `.ico` favicons. 2D raster images, GIFs, videos, fonts, and SVGs are not bundled in this snapshot.

---

## Key Capabilities

- **Token-Efficient Discovery:** Ultra-compact JSON registries (`registry/templates-index.json`, `registry/stats.json`) and a zero-dependency CLI search tool (`scripts/search-registry.mjs`).
- **Agent Skills Spec Compatible:** Root [`SKILL.md`](SKILL.md) plus 4 focused sub-skills under [`skills/`](skills/).
- **Anti-AI-Slop Standards:** Mandatory design rules prohibiting generic AI gradients, filler floating 3D shapes, meaningless glassmorphism, and dead buttons.
- **Automated Auditing & Validation:** SHA-256 duplicate detection, license classification, path verification, frontmatter validation, markdown link checks, and `.env` safety checks.
- **Preserved Source Integrity:** Original directories (`01-awwwards-clones/` through `07-new-batch/` and `awesome-landing-pages-ref/`) remain intact without destructive restructuring.

---

## Repository Architecture

```text
Gokulraj-templates/
├── SKILL.md                          # Root Agent Skill (Agent Skills spec)
├── README.md                         # Project documentation
├── LICENSE                           # MIT (tooling/docs/skills) + third-party notice
├── CONTRIBUTING.md                   # Contribution guidelines
├── package.json                      # Zero-dependency Node.js scripts
├── .gitignore                        # Excludes node_modules, builds, .env, *.blend1
├── .gitattributes                    # Git LFS rules for 3D & binary assets
├── skills/                           # Specialized sub-skills
│   ├── token-efficient-discovery/
│   ├── frontend-design-intelligence/
│   ├── threejs-asset-reuse/
│   └── motion-choreography/
├── templates/                        # Category manifests (zero file duplication)
│   ├── landing-pages/
│   ├── portfolios/
│   ├── saas-websites/
│   ├── dashboards/
│   ├── e-commerce/
│   ├── editorial-websites/
│   ├── experimental-websites/
│   ├── 3d-experiences/
│   └── interactive-storytelling/
├── assets/                           # Asset category manifests mapped to templates
│   ├── models-3d/
│   ├── hdr-environments/
│   ├── textures/
│   ├── shaders/
│   ├── images/
│   ├── gifs/
│   ├── videos/
│   ├── fonts/
│   └── svgs-icons/
├── registry/                         # Generated machine-readable JSON registries
│   ├── stats.json
│   ├── templates.json
│   ├── templates-index.json
│   ├── assets.json
│   ├── components.json
│   ├── categories.json
│   ├── duplicates.json
│   ├── schema.json
│   └── validation-report.json
├── references/                       # Design intelligence & policy docs
│   ├── anti-ai-slop.md
│   ├── workflow.md
│   ├── threejs-3d-patterns.md
│   ├── motion-patterns.md
│   ├── licensing-policy.md
│   ├── attribution-log.md
│   └── ARCHIVE-README.md             # Preserved original archive README
├── examples/                         # Worked agent reuse walkthroughs
│   ├── reuse-glb-product-showcase.md
│   ├── reuse-r3f-gsap-scroll.md
│   └── reuse-webgl-shader-transition.md
├── scripts/                          # Zero-dependency CLI automation
│   ├── scan-collection.mjs
│   ├── search-registry.mjs
│   └── validate-library.mjs
└── 01-awwwards-clones/ .. 07-new-batch/, awesome-landing-pages-ref/
```

---

## Installation

### Clone the Repository

```bash
git clone https://github.com/gokulrajmisox/Gokulraj-templates.git
cd Gokulraj-templates
git lfs pull   # Downloads tracked .glb, .gltf, .hdr, .blend, .fbx, .tif assets
```

Requires **Node.js >= 18**. No `npm install` is required for the registry, search, or validation scripts.

### Install as an Agent Skill

Point your AI coding agent (Antigravity, Claude Code, Cursor, Codex, etc.) to the root [`SKILL.md`](SKILL.md) or copy/symlink the repository skills directory into your agent's skills path.

Example:

```bash
# Optional: symlink individual sub-skills into your global skills directory
ln -s "$(pwd)/SKILL.md" ~/.agents/skills/gokulraj-templates/SKILL.md
```

---

## Usage Examples

### 1. Discover Templates (Low Token Cost)

```bash
# Search by keyword
node scripts/search-registry.mjs --query "skateboard" --limit 5

# Search by category
node scripts/search-registry.mjs --category 3d-experiences --limit 10

# Filter by stack
node scripts/search-registry.mjs --stack r3f,gsap --limit 10

# Restrict to permissive licenses only
node scripts/search-registry.mjs --license permissive --limit 15

# Drill into one template + its linked assets
node scripts/search-registry.mjs --info bernie-skateboard-customizer
```

### 2. Discover & Reuse 3D Assets or Shaders

```bash
# Find GLB/GLTF models
node scripts/search-registry.mjs --assets models-3d --query "drone" --limit 10

# Find HDR environment maps
node scripts/search-registry.mjs --assets hdr-environments --limit 10

# Find GLSL shaders
node scripts/search-registry.mjs --assets shaders --query "water" --limit 10
```

### 3. Worked Example: Reusing a Real GLB Model Instead of Regenerating

Instead of generating primitive placeholder geometry for a 3D product page, an AI agent runs:

1. `node scripts/search-registry.mjs --query "skateboard" --limit 5` → finds `bernie-skateboard-customizer` (`MIT`, Next.js + R3F + Drei + GSAP).
2. `node scripts/search-registry.mjs --info bernie-skateboard-customizer` → returns `entryFiles` and linked 3D assets.
3. Copies only the needed scene/model files, preserves the MIT license, and adapts typography, copy, and branding.

See the full walkthroughs in:
- [`examples/reuse-glb-product-showcase.md`](examples/reuse-glb-product-showcase.md)
- [`examples/reuse-r3f-gsap-scroll.md`](examples/reuse-r3f-gsap-scroll.md)
- [`examples/reuse-webgl-shader-transition.md`](examples/reuse-webgl-shader-transition.md)

---

## Registry Automation

```bash
# Rescan all templates, assets, duplicates, and licenses
npm run scan

# Validate JSON, disk paths, SKILL.md frontmatter, markdown links, and .env safety
npm run validate

# Run both
npm run build:registry
```

See [`registry/schema.json`](registry/schema.json) for the JSON schema.

---

## Licensing & Attribution Policy

> **Publicly accessible does NOT mean open source.**

- Original tooling, scripts, JSON schemas, Agent Skills (`SKILL.md`, `skills/`), and documentation in this repository are licensed under **MIT** ([`LICENSE`](LICENSE)).
- Third-party templates and assets inside `01-awwwards-clones/` through `07-new-batch/` and `awesome-landing-pages-ref/` **retain their own upstream licenses**.
- Automated license audit across 255 directories:
  - `permissive`: **81** (`MIT`: 68, `ISC`: 10, `Apache-2.0`: 2, `CC0-1.0`: 1)
  - `copyleft`: **2** (`GPL-3.0`)
  - `review-required`: **7** (custom license, `UNLICENSED`, `CC-unspecified`, Codrops)
  - `unverified`: **165** (`unknown` — no license file or field detected)

Always filter with `--license permissive` when building commercial or open-source derivatives. Read [`references/licensing-policy.md`](references/licensing-policy.md) and [`references/attribution-log.md`](references/attribution-log.md).

---

## Contributing

See [`CONTRIBUTING.md`](CONTRIBUTING.md). Always run `npm run build:registry` before opening a pull request.
