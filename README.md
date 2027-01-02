# Gokulraj Templates v2.0

**Stop letting AI build you generic, boring websites.**
Give your AI agent **275 real Awwwards-level websites (including 20 individually indexed full-page 3D worlds from `dioramas-main`), 236 reusable UI & rendering components/templates, 406 visually verified production GLB 3D models (`343` photoreal PBR + `63` stylized), a 5-tier Intelligent Image Fallback Engine, 223 GLSL shaders, and 151 animated sites** — governed by [`frontend-craft-director`](https://github.com/gokulrajmisox/frontend-craft-director).

> **Highest-Priority Rules (3-Tier Scope + Zero Hero Repetition):**
> - **Rule #0 — Flexible UI (Diverse Templates First → Zero Hero Repetition · Other Styles Allowed) & Preserve User Content:** We can build any visual UI style. Query `registry/templates-index.json` (`scripts/search-registry.mjs`) across all **275 templates** (`01-awwwards-clones/` through `07-new-batch/` & `templates/`), open the matching template's real source files, and adopt **its actual hero & layout structure** — **NEVER** recycle one 2–3 image rotating poster switcher (`UnslopHero` / `rejouice-agency`) across every website. **Only when existing templates are not enough**, freely craft another intentional visual style (reject only generic AI slop).
> - **Strict UX Rules Only + Strict Component & Motion Adoption:** Non-negotiable hard rules apply to **UX** (hierarchy, 15 UX laws, Strict-UX commerce/account rules, 20 Anti-Slop Tells, 17 Craft Details, Motion Tiers, mobile `375px` & desktop recomposition, accessibility, reduced motion, zero CLS, HDR real photography default) — and every site MUST **strictly adopt real library components**: desktop navigation (`components/navigation/` incl. `MorphNav`), mobile navigation (`components/tab-bar/`), 7 footers (`components/footers/`), 16 code-drawn loaders (`components/loaders/`), buttons (`components/buttons/`), cards (`components/cards/`), specimens (`components/specimens/`), detail layers (`components/detail-layer/`), scroll-driven 3D (`components/scroll-3d/`) & bounded 3D worlds (`templates/3d-experiences/worlds/`), optimistic performance patterns (`components/performance/`), ethical product psychology (`components/psychology/`), page transitions (`components/page-transitions/` incl. `PixelWaveTransition` & `startSafeViewTransition`), reversible transitions between **every** section, and animations/micro-interactions (`components/microinteractions/`, `components/cursors/`, `components/primitives/`, `components/showcase/`).
> - **Rule #0C — Contextual Cinematic 3D & Optional Halftone:** Use 3D only when it elevates the subject (4 fallback tiers, cheap-device FPS gate, pre-build Asset Budget Table, HTML LCP-first — never static `OrbitControls` viewers), and use pixel-level halftone (`components/halftone/`) only when halftone art direction fits (never fake CSS dots). See [`documentation/mandatory-template-hero-3d-rules.md`](documentation/mandatory-template-hero-3d-rules.md) and [`documentation/3d-web-experience-director.md`](documentation/3d-web-experience-director.md).
> - **Rule #0D — Zero Technical Leakage:** *Technology should power the experience, never accidentally become the experience.* Never display `GLB`/`GLTF`/`FBX`, filenames, asset IDs, API/webhook names, component names, debug wireframes, or `"Drag to orbit"` labels in customer-facing UI.

---

## What's New in v2.0 (Audited)

- **Search Bars & Command Palettes (`components/search/` — [`previews/search.html`](previews/search.html)):** Added 5 production components implementing `frontend-craft-director` Section 45 (`PillSearch` 6 states + concrete rotating placeholders, `ExpandingSearch` click/tap/focus `<=260ms`, `CommandPalette` native `<dialog>` + real scored fuzzy matching + platform `⌘K`/`Ctrl+K` + recents, `AutocompleteSearch` Recents→Trending→Hints + WAI-ARIA 1.2 combobox, `NamePillTabSearch` mobile thumb-zone Name Pill bar) — `>=16px` inputs, `>=44px`/`>=48px` targets, focus restoration, and static reduced-motion fallbacks.
- **Typography System & Micro-Typography (`components/typography/` — [`previews/typography.html`](previews/typography.html)):** Added production React + TypeScript components implementing `frontend-craft-director` Section 44 (`SingleTypefaceSystem`, `ContrastPairingPreset` using SIL OFL-1.1 verified families only, `OversizedDisplay`, `KineticTypeMoment`, `ScrollReactiveMarquee`, and 8 `MicroTypography` utilities incl. `ReservedBoldTab`, Baseline-2026 `TrimmedLabel`, `OffsetLink`, `SmallCapsAcronym`, `MiddleTruncate`, `ClampedCardTitle`, `HyphenatedProse`, `FluidTypeScale`).
- **Hero Archetype Collection (`components/heroes/` — [`previews/heroes.html`](previews/heroes.html)):** Added 13 production job-driven Hero archetypes implementing `frontend-craft-director` Section 43 (`CenteredMinimal`, `SplitInterleaved`, `FullBleedCover`, `CinematicProduct`, `GalleryRow`, `OrbitHero`, `BentoHero`, `InterfaceProduct`, `Masthead`, `Wordmark`, `InlineMediaHeadline`, `FormLedLead` with exact 3 objection bullets, `CommerceProductHero` with price + Add to Cart) — single eager `fetchPriority="high"` LCP asset, HDR web photography defaults, `100svh` sizing, `375px` mobile recomposition, and static reduced-motion fallbacks.
- **Mobile Navigation System (`components/mobile-nav/` — [`previews/mobile-nav.html`](previews/mobile-nav.html)):** Added 8 production components implementing `frontend-craft-director` Section 42 (`BottomTabBar`, `FloatingPillNav`, `AdaptiveTabBar`, `DrawerNav`, `BottomSheet`, `SegmentedControl`, `StickyShrinkHeader`, `HubSpokeGrid`) — all `<300ms` transitions, `>=44px` targets (`>=48px` coarse pointer), `env(safe-area-inset-bottom)`, Title Case labels, `overscroll-behavior: contain`, keyboard/focus traps, and zero hover-gated primary actions.
- **Detail Layer Addendum, Scroll-Driven 3D & Bounded 3D World Websites (`previews/detail-and-3d-worlds.html`):** Added Motion Tiers, CSS-only `StickyStack`, `ExpandingPanel`, `PinnedSwap`, `WordOpacityManifesto`, `SectionEdge`, `PixelWaveTransition` + `startSafeViewTransition` (with duplicate `view-transition-name` audit check in `npm run audit`), subtle parallax (`InnerImageParallax`, `ColumnWrapGallery`, `FloatingOverText`, `DataSpeedLayer`), `ScrollProgressBar` (`scaleX`), approved Cursor Whitelist (`StickySnapCursor`, `CardSpotlight`, `CursorDotGrid`, 34-pt SVG `CometTrailCursor`, `ClickRippleLayer`, `MagnetField`, `PressToFlattenHero`), Media Showcase Entrances (`SvgMaskReveal`, `TypeAsMaskHero`, `PixelStepReveal`, `KeyholeIntro`), Micro-Interactions + Inbox Suite, Scroll-Driven 3D (`components/scroll-3d/`: `ScrollCameraScene`, `StationsScene`, `VelocityGrid`, `RefractiveHero`), and Bounded 3D Worlds (`templates/3d-experiences/worlds/`: `WorldShell`, `IslandPortfolio`, `CitySitemap`, `MuseumHall`, `LandscapeDiorama`) with 4 fallback tiers & HTML-first LCP.
- **Craft UX, Commerce, Footers, Loaders, Specimens, Performance & Ethical Psychology (`previews/craft-ux-arsenal.html`):** Added `MorphNav` (frosted two-phase width→height surface), 7 intentional Footers (`components/footers/`), 16 code-drawn Loaders (`components/loaders/`), 9 Named Transitions + Button Feedback Taxonomy + 7 showcase-only Object-Metaphor Toggles (`components/specimens/`), 7 Premium Detail Layers (`components/detail-layer/`), Optimistic UI + Lazy Aspect Media (`components/performance/`), 20-Principle Ethical Product-Psychology Patterns (`components/psychology/`), Strict-UX `OrderTrackingTemplate` & `AccountListTemplate`, 8-Decision `EditorialProductPage` (Subtraction Audit), 5 Product-Variant Hero Archetypes (`templates/landing-pages/variant-heroes/`), and automated Anti-Slop Tells + Craft-Detail checks in `npm run audit`.
- **Global Halftone Rendering System (`components/halftone/` — [`previews/halftone.html`](previews/halftone.html)):** Real pixel-level halftone printing via WebGL GLSL fragment shaders + Canvas 2D software fallback (`am`, `fm`, `cmyk`, `duotone`, `monochrome`, `gradient`, `threshold`) with ink grain, bleed, plate registration, and transparent PNG preservation — zero fake CSS `radial-gradient` dots.
- **Interactive UI Component Arsenal (`components/` — 244 searchable entries):** Unified single-rAF Custom Cursor System + Whitelist Addendum, Premium Buttons (18 variants), Glass-Free Interactive Cards (18 types), Micro-interactions + Specimens + Inbox Suite, **Mobile Navigation System (8 — Section 42)**, **Navigation Patterns (9 — incl. `MorphNav` & `SmartHeader`)**, **7 Footers**, **16 Code-Drawn Loaders**, **Detail Layer & Media Showcase Entrances**, **Scroll-Driven 3D (`components/scroll-3d/`)**, **Bounded 3D World Websites (`templates/3d-experiences/worlds/`)**, **Performance & Optimistic UI**, **Ethical Psychology**, **Page Transitions (9 — incl. `PixelWaveTransition` & `startSafeViewTransition`)**, **App Tab Bars (10)**, **Named App Primitives (12)**, **Showcase Animations (5)**, **E-commerce Conversion Patterns (12)**, **Dashboard `DataTable`**, **Global Halftone**, **Strict-UX Commerce & Variant Hero Templates**, `SmartModelViewer`, `SmartModel`, `AssetVaultBrowser`, and `SmartImage`.
- **Agent Intelligence Skills (`skills/`):** [`skills/design-intelligence/`](skills/design-intelligence/SKILL.md) (19 UX/animation terms, 15 UX laws with numbers, 20 unslop rules, $30K rules, 20 practical tips, 10 niche hacks, per-part easing system, Module 12 micro-polish, 4 gradient presets, conflict resolutions & naming dictionary) and [`skills/seo-longtail/`](skills/seo-longtail/SKILL.md) (Google Search Console 8+ word regex playbook + copyable template checklist).
- **10 Verified Component Discovery Sources (`sources/`):** React Bits (`MIT + Commons Clause v1.0`), Craftwork, unstill, 21st.dev, shadcn/ui (`MIT`), Untitled UI, ReUI, Intent UI, Kibo UI, and Animate UI (`MIT + Commons Clause`) — with honest per-source license notices in [`attribution/THIRD_PARTY_NOTICES.md`](attribution/THIRD_PARTY_NOTICES.md).
- **Audited 3D Asset Library (`406` visually verified GLBs — [`documentation/production-3d-glb-library.md`](documentation/production-3d-glb-library.md)):** Rendered in Three.js PBR WebGL and manually inspected (`719` low-poly/wireframe/test/primitive/artifact catalog entries + `111` duplicate GLBs deleted from disk; `406` `standard`, `402` `lite`, `52` `ultra`; saved `177.98 MB` / `35.9%`), **`406` real WebP PBR previews** (`0.65 MB`), 8 reusable R3F components (`components/3d-library/`), and local Three.js QC browser ([`previews/3d-library.html`](previews/3d-library.html)).
- **Cleaned Remote Vault Index (`assets/3d/catalog/`):** `1,762` entries after removing `1,245` low-poly/wireframe/test items (`402` visually verified, `1,360` explicitly flagged `unverified` so AI agents never auto-select them).
- **HDR Web Images by Default (`components/image-fallback/` — [`documentation/image-fallback-system.md`](documentation/image-fallback-system.md)):** User images first; when omitted, automatically source license-safe HDR real photography (`2400px+` hero target, crop/layout lock, attribution, URL verification, priority hero loading) via official APIs (Openverse, Wikimedia Commons, Unsplash, Pexels, Pixabay) — photorealistic generation fallback for hyper-specific subjects, and neutral SVG placeholder strictly for runtime load errors.
- **Interactive Preview Gallery:** Open [`previews/index.html`](previews/index.html), [`previews/mobile-nav.html`](previews/mobile-nav.html), [`previews/craft-ux-arsenal.html`](previews/craft-ux-arsenal.html), or [`previews/detail-and-3d-worlds.html`](previews/detail-and-3d-worlds.html) over a local HTTP server to browse all `244` entries and inspect all `406` verified 3D models lazily.

---

## 3D Asset Vault (`3d-assets-v2.0.0-audited`)

Retrieve ONLY the exact verified model you need (zero-bloat selective adoption — unverified models are blocked by default):

```bash
# Preferred — selective single-resource retrieval ("supermarket, not a package deal"):
node scripts/fetch-resource.mjs --component cursor-magnetic --dest ./src/components
node scripts/fetch-resource.mjs --model mint-leather-armchair --profile standard --dest ./public/models
node scripts/fetch-resource.mjs --list --type models --tier photoreal --query "chair" --limit 8
node scripts/fetch-resource.mjs --template <template-id> --dest ./src/templates
```

> **Release archive status:** Previous `3d-assets-v1.0.0` archives are **superseded** (`719` rejected models removed during the 2026-12-25 visual audit) and were never uploaded (`uploads.github.com` returned `HTTP 401`). See [`documentation/3d-asset-downloads.md`](documentation/3d-asset-downloads.md) for the audited `406`-model rebuild procedure (`406` `standard` / `402` `lite` / `52` `ultra`).

See [`documentation/selective-adoption.md`](documentation/selective-adoption.md) for the Zero-Bloat rule, [`documentation/3d-asset-downloads.md`](documentation/3d-asset-downloads.md) for licensing/status, and [`previews/3d-library.html`](previews/3d-library.html) for the local Three.js QC browser.

---

## Step 0: Paste This Into Any AI Agent (10 Seconds)

Open **Cursor, Claude Code, Antigravity, Windsurf, Codex, or ChatGPT** and paste this **right now**:

```text
Clone https://github.com/gokulrajmisox/Gokulraj-templates, read `SKILL.md` first, and treat it as your mandatory design library (governed by https://github.com/gokulrajmisox/frontend-craft-director).

Before you design or write a single line of frontend code:
1. Preserve my real website content, brand identity, assets, and functionality (Rule #0: Change the design, not the business).
2. Search `scripts/search-registry.mjs` and `scripts/fetch-resource.mjs --list --type models --tier photoreal` for matching templates, UI components, and visually verified 3D models.
3. Reuse verified open-source components and assets — check licenses individually and keep attribution.
4. Fill only genuinely missing image slots via the 5-tier Image Fallback Engine; never invent filler copy or fake testimonials.
```

That's it. Your AI just went from *"generic landing page generator"* to **senior design engineer with 275 templates, 76 UI components, and 406 visually verified 3D assets on speed dial**.

---

## The Unfair Advantage

Why spend hours tweaking prompts (and burning thousands of tokens) when the hard part is already solved?

| Without Gokulraj Templates | With Gokulraj Templates |
|---|---|
| Generic purple gradients & cookie-cutter cards | **275 real websites** across 9 categories (including 20 Dioramas 3D worlds) |
| AI invents ugly primitive boxes for 3D | **376 real 3D models** in templates + **406 audited PBR GLBs** |
| Flat, plastic-looking lighting | **37 real HDR/EXR environments** for studio-grade Three.js / R3F |
| Broken, jittery scroll animations | **151 proven GSAP, ScrollTrigger, Lenis & Framer Motion setups** |
| Boring static hero sections | **223 GLSL shaders** (water, glass, distortion, particles, fluids) |
| Huge token bills from dumping giant repos | **Instant JSON registry** — AI reads only what it needs |
| Starting every project from zero | **33 plug-and-play component & WebGL effect libraries** |

> **Built for speed. Built for taste. Zero AI slop.**

---

## Quick Start (Copy & Paste)

### 1. Download the Repo

Make sure you have [Git](https://git-scm.com/), [Git LFS](https://git-lfs.com/), and [Node.js](https://nodejs.org/) (18+) installed.

```bash
git clone https://github.com/gokulrajmisox/Gokulraj-templates.git
cd Gokulraj-templates
git lfs pull
```

### 2. Find a Website or 3D Model

No `npm install` needed! Just copy and paste any of these:

```bash
# Search websites by keyword
node scripts/search-registry.mjs --query "portfolio"

# Search 3D experiences
node scripts/search-registry.mjs --category 3d-experiences

# Search by tech stack (React Three Fiber + GSAP)
node scripts/search-registry.mjs --stack r3f,gsap

# Find a 3D model (.glb / .gltf)
node scripts/search-registry.mjs --assets models-3d --query "drone"

# Find an HDR lighting map
node scripts/search-registry.mjs --assets hdr-environments

# Find a shader effect
node scripts/search-registry.mjs --assets shaders --query "water"

# Only show MIT / open-source permissive templates
node scripts/search-registry.mjs --license permissive

# See full details and file paths for one template
node scripts/search-registry.mjs --info bernie-skateboard-customizer
```

### 3. Run Any Template

```bash
cd 04-gaming/bernie-skateboard-customizer
npm install
npm run dev
```

Open the local link printed in your terminal and you're live!

---

## Use With Your AI Coding Agent (Copy & Paste)

This repo includes a root [`SKILL.md`](SKILL.md) plus 4 focused sub-skills under [`skills/`](skills/).

### Option A — Tell Your AI Directly

Paste this prompt into Antigravity, Claude Code, Cursor, or Codex:

```text
Read SKILL.md in Gokulraj-templates first.
Search the registry with scripts/search-registry.mjs before designing anything.
Reuse the closest matching template, 3D model, shader, and animations instead of generating from scratch.
```

### Option B — Install as a Global Skill

**Mac / Linux:**

```bash
mkdir -p ~/.agents/skills/gokulraj-templates
ln -s "$(pwd)/SKILL.md" ~/.agents/skills/gokulraj-templates/SKILL.md
```

**Windows (PowerShell):**

```powershell
New-Item -ItemType Directory -Force "$HOME\.agents\skills\gokulraj-templates"
Copy-Item ".\SKILL.md" "$HOME\.agents\skills\gokulraj-templates\SKILL.md"
```

---

## How to Upload Your Own Images, GLB Models, Videos & Templates

Want to add your own cool stuff? It takes 3 tiny steps!

### Step 1 — Drop Your Files Into the Right Folder

Put your files in a new folder inside the matching group (or inside an existing template):

| What you're adding | Where to put it |
|---|---|
| **Images** (`.png`, `.jpg`, `.webp`, `.gif`) | `assets/images/` or `<your-template>/public/images/` |
| **Videos** (`.mp4`, `.webm`, `.mov`) | `assets/videos/` or `<your-template>/public/videos/` |
| **3D Models** (`.glb`, `.gltf`, `.fbx`, `.obj`, `.blend`) | `assets/models-3d/` or `<your-template>/public/models/` |
| **HDR Lighting** (`.hdr`, `.exr`) | `assets/hdr-environments/` or `<your-template>/public/hdr/` |
| **Textures** (`.tif`, `.ktx2`, `.png`) | `assets/textures/` or `<your-template>/public/textures/` |
| **Fonts** (`.woff2`, `.ttf`, `.otf`) | `assets/fonts/` or `<your-template>/public/fonts/` |
| **SVGs / Icons** (`.svg`) | `assets/svgs-icons/` or `<your-template>/public/icons/` |
| **A whole new website** | `01-awwwards-clones/` through `07-new-batch/` (e.g. `06-saas-modern/my-cool-site/`) |

> **Tip:** Large 3D files (`.glb`, `.gltf`, `.hdr`, `.exr`, `.blend`, `.fbx`, `.obj`, `.bin`, `.tif`) are automatically tracked by **Git LFS** thanks to [`.gitattributes`](.gitattributes).

### Step 2 — Update the Search Index (1 Command)

```bash
npm run build:registry
```

This automatically scans your new files, updates the JSON registry, detects duplicates, and checks that every link works.

### Step 3 — Push to GitHub

```bash
git add .
git commit -m "feat: add my new assets and templates"
git push origin main
```

That's it! Everyone (and every AI agent) can now search and use what you uploaded.

---

## Browse by Category

| Category | Explore |
|---|---|
| Landing Pages | [`templates/landing-pages/`](templates/landing-pages/) |
| Portfolios | [`templates/portfolios/`](templates/portfolios/) |
| SaaS Websites | [`templates/saas-websites/`](templates/saas-websites/) |
| Dashboards | [`templates/dashboards/`](templates/dashboards/) |
| E-commerce | [`templates/e-commerce/`](templates/e-commerce/) |
| Editorial Websites | [`templates/editorial-websites/`](templates/editorial-websites/) |
| Experimental Websites | [`templates/experimental-websites/`](templates/experimental-websites/) |
| 3D Experiences | [`templates/3d-experiences/`](templates/3d-experiences/) |
| Interactive Storytelling | [`templates/interactive-storytelling/`](templates/interactive-storytelling/) |

---

## Folder Map (Simple Version)

```text
Gokulraj-templates/
├── SKILL.md              # Main instructions for AI agents
├── skills/               # Specialized AI skills (discovery, design, 3D, motion)
├── templates/            # Browse websites by category
├── assets/               # Browse (and upload!) images, GLBs, videos, shaders, HDRs
├── registry/             # Fast JSON index that keeps AI token usage tiny
├── scripts/              # Scan, search, and validate commands
├── references/           # Design rules, motion guides, and licensing info
├── examples/             # Step-by-step reuse walkthroughs
└── 01-* .. 07-*/         # All 255 template source folders
```

---

## Examples

See how an AI agent reuses existing assets instead of rebuilding from scratch:

- [Reuse a 3D GLB Product Showcase](examples/reuse-glb-product-showcase.md)
- [Reuse an R3F + GSAP Scroll Scene](examples/reuse-r3f-gsap-scroll.md)
- [Reuse a WebGL Shader Effect](examples/reuse-webgl-shader-transition.md)

---

## Useful Commands

```bash
npm run scan             # Re-scan templates and assets into registry/
npm run validate         # Verify JSON, file paths, links, and skills
npm run build:registry   # Scan + validate in one go
npm run search -- --query "saas" --limit 10
```

---

## Contributing & License

Contributions are welcome! Check [`CONTRIBUTING.md`](CONTRIBUTING.md) for quick guidelines.

- The repo tooling, scripts, skills, and docs are **MIT licensed** ([`LICENSE`](LICENSE)).
- Third-party templates and assets keep their original upstream licenses — see [`references/licensing-policy.md`](references/licensing-policy.md) and [`references/attribution-log.md`](references/attribution-log.md).
- Use `node scripts/search-registry.mjs --license permissive` whenever you want MIT/ISC/Apache/CC0 templates only.
