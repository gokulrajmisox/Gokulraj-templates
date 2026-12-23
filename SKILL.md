---
name: gokulraj-templates
description: Token-efficient frontend design intelligence library and agent skill for discovering, evaluating, reusing, and adapting 255 real frontend templates, 690 assets (287 3D models, 37 HDRs, 223 GLSL shaders, 4 textures, 139 icons), and 33 reusable component/shader libraries. Use before designing or coding any landing page, portfolio, SaaS site, e-commerce showcase, editorial site, 3D experience, or interactive scroll story.
---

# Gokulraj Templates — Frontend Design Intelligence Skill

Always query this library's **JSON registry** before generating new UI, 3D scenes, shaders, or motion code from scratch.

## Mandatory Token-Efficient Workflow

```
REQUEST → SEARCH REGISTRY → SELECT TEMPLATE → INSPECT RELEVANT FILES → REUSE ASSETS → ADAPT → VALIDATE
```

**NEVER** load the entire template collection or dump whole folders into conversation context.

1. Start with `registry/stats.json` or `npm run search -- ...` (returns compact matches).
2. Read `registry/templates-index.json` only when browsing a broad category.
3. Inspect a single template's metadata with `npm run search -- --info <id>`.
4. Open only the specific `entryFiles` (2–4 files) you need to adapt.
5. Check license status before reusing or redistributing third-party code or assets.

## The 10 Core Rules

1. **Inspect before designing:** Always search `registry/` before proposing layouts, animations, or 3D scenes.
2. **Search the registry first:** Use `node scripts/search-registry.mjs` with `--query`, `--category`, `--stack`, `--assets`, or `--license`.
3. **Match templates to product requirements:** Pick the closest architectural, visual, and stack match (React, Next.js, Vite, Astro, Vue, Svelte, SolidJS, HTML/CSS/JS).
4. **Reuse existing assets:** Check `registry/assets.json` for `.glb`, `.gltf`, `.hdr`, `.exr`, `.tif`, `.glsl`, `.fbx`, `.obj`, `.blend`, and `.ico` files before generating or downloading replacements.
5. **Reuse existing motion code:** Inspect existing GSAP, ScrollTrigger, Lenis, Locomotive Scroll, Framer Motion, and Barba.js implementations (`131` templates use animation libraries).
6. **Adapt instead of regenerating:** Refactor and rebrand existing templates cleanly rather than rewriting layout and scroll mechanics from scratch.
7. **Preserve attribution & licensing:** Check each template's `license` and `licenseStatus` (`permissive`, `copyleft`, `review-required`, `unverified`). Preserve `LICENSE` files and credit original authors.
8. **Avoid unnecessary dependencies:** Reuse dependencies already present in the selected template's `package.json`.
9. **Reuse component libraries:** Pull UI primitives and effects from indexed libraries in `registry/components.json` (`33` reusable libraries & shader demos).
10. **Build new only when unsuitable:** Write fresh code only after verifying no suitable template, component, shader, or 3D asset exists in the registry.

## Quick Discovery Commands

```bash
# Search templates by keyword
node scripts/search-registry.mjs --query "portfolio" --limit 10

# Filter by category
node scripts/search-registry.mjs --category 3d-experiences --limit 10

# Filter by tech stack
node scripts/search-registry.mjs --stack r3f,gsap --limit 10

# Filter by permissive license only
node scripts/search-registry.mjs --license permissive --limit 15

# Search 3D models, HDR environments, textures, or shaders
node scripts/search-registry.mjs --assets models-3d --query "drone"
node scripts/search-registry.mjs --assets hdr-environments --limit 10
node scripts/search-registry.mjs --assets shaders --query "water"

# Inspect a single template + its linked assets
node scripts/search-registry.mjs --info bernie-skateboard-customizer
```

## Loading Assets From Correct Paths

Every asset record in `registry/assets.json` has a repository-relative `path`, `templateId`, `category`, `sizeBytes`, `sha256`, and `licenseStatus`.

- Copy only the specific asset needed into your target project's `public/` directory (e.g., `public/models/` or `public/environments/`).
- Preserve any companion `.bin` or texture files when copying `.gltf` models.
- For large `.glb` / `.hdr` assets, prefer compressed versions (e.g., `drone_compressed_final.glb` instead of `drone.glb`) when available.
- Note on current repository snapshot: **2D raster images (`.png`/`.jpg`/`.webp`), videos (`.mp4`/`.webm`), GIFs, fonts, and SVGs are not bundled** in this snapshot — do not assume they exist locally. Verify paths against `registry/assets.json`.

## Anti-AI-Slop Design Rules (Mandatory)

Read [`references/anti-ai-slop.md`](references/anti-ai-slop.md) for the complete checklist. Never introduce:

- Generic AI-generated purple/blue gradients or neon glows without brand justification.
- Random floating 3D shapes or decorative WebGL without functional or narrative purpose.
- Meaningless glassmorphism stacked everywhere.
- Generic identical dashboard cards for editorial/marketing pages.
- Unnecessary or jittery animations with no clear motion hierarchy.
- Fake interactions, dead buttons, or placeholder links.

Prioritize: strong typography, intentional composition, editorial layouts, realistic PBR lighting/textures, contextual 3D (Three.js / R3F / Drei), meaningful scroll choreography (GSAP / ScrollTrigger / Lenis / Framer Motion), accessibility (`prefers-reduced-motion`, WCAG AA contrast), and responsive layouts.

## Sub-Skills & References

- [`skills/token-efficient-discovery/SKILL.md`](skills/token-efficient-discovery/SKILL.md) — Minimal-context search workflow
- [`skills/frontend-design-intelligence/SKILL.md`](skills/frontend-design-intelligence/SKILL.md) — Layout, typography, and anti-AI-slop rules
- [`skills/threejs-asset-reuse/SKILL.md`](skills/threejs-asset-reuse/SKILL.md) — Reusing GLB/GLTF, HDR, textures, and GLSL shaders
- [`skills/motion-choreography/SKILL.md`](skills/motion-choreography/SKILL.md) — Reusing GSAP, ScrollTrigger, Lenis, and Framer Motion patterns
- [`references/licensing-policy.md`](references/licensing-policy.md) — Attribution & redistribution rules
- [`examples/`](examples/) — Worked examples of reusing existing GLB models, R3F scroll scenes, and WebGL shaders
