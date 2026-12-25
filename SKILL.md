---
name: gokulraj-templates
description: Frontend design intelligence library, Interactive UI Component Arsenal (69 components), 3,007+ verified GLB/GLTF 3D Asset Vault, 1,125 validated & optimized production GLBs, and 255 reusable templates. Enforces direct template reuse (never rebuild from scratch), default 3D GLB + animations, transitions between every section, and the 5-rule monumental halftone subject-overlap hero. Governed by frontend-craft-director.
---

# Gokulraj Templates — Frontend Design, Component Arsenal & 3D Asset Ecosystem

Always query this library's **JSON registries** and **USE the selected template directly** — never merely "refer to" a template and then recreate a generic flat page from scratch.

**Governing design & engineering standard:** [frontend-craft-director](https://github.com/gokulrajmisox/frontend-craft-director)

---

## RULE #0 (HIGHEST PRIORITY): Use the Template Directly + Preserve User Content

**CHANGE THE DESIGN, NOT THE BUSINESS — AND ACTUALLY USE THE TEMPLATE.**

- **DO NOT** merely "refer to" a template and then hand-code a different flat layout from scratch.
- **DO** open the matched template's actual layout, CSS, animations, 3D rig, and components, and **update the user's real business content inside it**.

Whenever someone requests a website redesign from a URL, repository, or existing frontend:

1. **Existing website content is the source of truth.** Inspect it completely and extract brand name, logo, headlines, descriptions, about copy, products/services, pricing, genuine testimonials, team members, portfolio projects, contact info, navigation destinations, and existing images/videos/assets.
2. **Create a content-to-template mapping BEFORE editing:**

| Original Website | Template Destination |
|---|---|
| Brand name & logo | Header / footer identity |
| Original hero headline | Template hero headline |
| Original hero image | Template hero visual |
| Original about content | Template about section |
| Original products / services | Template showcase |
| Genuine testimonials | Template testimonial section |
| Original CTA & contact details | Template CTA / contact |

3. **Reuse priority order:** Existing Gokulraj template (used directly) → Existing UI Arsenal component → Verified open-source component → Custom code only when necessary.
4. **Image replacement intelligence:** Match original images to slots by purpose (`hero → hero`, `team → team`, `product → product`, `portfolio → portfolio`). Only run the Intelligent Image Fallback Engine when a slot is missing or broken.
5. **Strict prohibitions:**
   - NEVER invent company info, fake testimonials, stats, pricing, or team members.
   - NEVER replace real content with Lorem Ipsum or filler text.
   - NEVER replace user images randomly with stock or AI-generated images.
   - NEVER drop important website sections or functionality just to make a template fit.
   - NEVER alter brand identity or the meaning of headlines.

---

## RULE #0B (CRITICAL): Selective Asset Adoption & Zero-Bloat Architecture

**The library is a supermarket, not a package deal.**

- **NEVER** clone, download, or copy the entire template repository just to use one component or template.
- **NEVER** install all 1,000+ GLB models, textures, videos, fonts, templates, or unused dependencies by default.
- Retrieve **only** the exact requested cursor, card, template entry files, or single GLB model + chosen quality variant (`lite` / `standard` / `ultra`) using [`scripts/fetch-resource.mjs`](scripts/fetch-resource.mjs):

```bash
node scripts/fetch-resource.mjs --component cursor-magnetic --dest ./src/components
node scripts/fetch-resource.mjs --model threejs-robotexpressive --profile lite --dest ./public/models
node scripts/fetch-resource.mjs --template <template-id> --dest ./src/templates
node scripts/fetch-resource.mjs --list --type models --query "chair" --limit 8
```

- **Dependency isolation:** Inspect the host `package.json` first; reuse existing libraries and install **only** missing packages required by the selected resource.
- **Storage & performance budget:** Track downloaded byte size, keep zero unused assets in the final build, remove temporary downloads after integration, and lazy-load heavy assets.

See [`documentation/selective-adoption.md`](documentation/selective-adoption.md).

---

## RULE #0C (MANDATORY): 3D GLB + Animations, Every-Section Transitions & Hero Composition

See full implementation spec & CSS pattern: [`documentation/mandatory-template-hero-3d-rules.md`](documentation/mandatory-template-hero-3d-rules.md).

1. **Every website needs a real 3D GLB + its animations by default:**
   Select ONE domain-relevant `.glb` model (`scripts/fetch-resource.mjs --model <id> --profile lite|standard|ultra`), render it live with its embedded animation clips and/or scroll-driven camera/model choreography, and never leave a downloaded `.glb` unused. Provide a static poster fallback for `prefers-reduced-motion` / non-WebGL devices.
2. **Section transitions between EVERY section (no abrupt stacked boxes):**
   Connect every adjacent section using intentional, scroll-linked, reversible transitions (Animated Edges, Fullscreen Takeover, Seamless Blend, Typography Zoom, Expanding Panel, Push-Back Effect, or Shared Elements) — keeping normal browser scroll intact.
3. **5 Mandatory Hero Page Rules:**
   - **Make the photo MUCH bigger:** Full-bleed / commanding viewport-dominant hero visual (`90svh–100svh`), never a cramped side box.
   - **Make the title BIGGER and heavy serif:** Monumental display scale (`clamp(4rem, 13vw, 13rem)`), heavy serif weight (`700–900`), tight tracking and leading.
   - **Reuse the colour from the photo:** Derive background, ink, shadows, and accent tokens directly from the actual hero photograph.
   - **Tuck the title BEHIND the subject:** 3-layer stack — background photo → monumental heavy serif title → foreground masked/cutout subject overlapping the letters (`pointer-events: none`).
   - **Put a halftone texture of the photo:** Subtle print-editorial tonal halftone screen/dot pass derived from the photograph's luminance/color.

---

## The 10 Mandatory Ecosystem Rules

1. Existing user website content is the source of truth.
2. Gokulraj Templates supplies the design system, layout, interactions, and components.
3. Preserve original text, images, brand identity, and functionality.
4. Replace template demo content with the user's actual website content.
5. Search the **3,007-model 3D Asset Vault** (`assets/3d/catalog/index.json`) before creating new 3D models.
6. Use the **5-tier Intelligent Image Fallback Engine** (`components/image-fallback/engine.ts`) with approved APIs when original images are missing.
7. Never invent business information, customer metrics, or testimonials.
8. Verify every component and asset license individually (never assume an entire repo shares one license).
9. Optimize every external image and 3D model (`scripts/optimize-models/`, lazy loading, locked aspect ratios).
10. Never load unused assets — never spawn multiple idle WebGL canvases.

---

## Intelligent Component Selection Workflow

1. Inspect the existing project, design language, tech stack, and interaction opportunities.
2. Search the **UI Component Arsenal** (`components/catalog.json`):
   ```bash
   node scripts/search-registry.mjs --arsenal --category cursors
   node scripts/search-registry.mjs --arsenal --query "magnetic"
   ```
3. Search **255 existing templates** (`registry/templates-index.json`):
   ```bash
   node scripts/search-registry.mjs --query "portfolio" --limit 10
   node scripts/search-registry.mjs --stack r3f,gsap --license permissive
   node scripts/search-registry.mjs --info <template-id>
   ```
4. Compare alternatives from the **10 verified component discovery sources** in [`sources/README.md`](sources/README.md):
   - React Bits (`reactbits.dev` — **MIT + Commons Clause v1.0**; local snapshot in `06-saas-modern/react-bits-animated/`)
   - Craftwork (`craftwork.design` — verify per item)
   - unstill (`unstill.dev` — verify per item)
   - 21st.dev (`21st.dev` — verify per component)
   - shadcn/ui (`ui.shadcn.com` — MIT)
   - Untitled UI (`untitledui.com` — mixed MIT/Commercial; verify)
   - ReUI (`reui.io` — verify per component)
   - Intent UI (`intentui.com` — MIT; verify latest)
   - Kibo UI (`kibo-ui.com` — MIT; verify latest)
   - Animate UI (`animate-ui.com` — **MIT + Commons Clause**; local snapshot in `06-saas-modern/animate-ui-motion/`)
5. Choose the **smallest useful dependency set**. Customize typography, colors, textures, spacing, and motion to match the real business.
6. Test desktop, mobile, keyboard navigation, and `prefers-reduced-motion`.

---

## 3,007+ Verified 3D Asset Vault

Search the compact vault index (`assets/3d/catalog/index.json` — 29/29 categories populated, 2,754 CC0-1.0, 100 MIT, 62 CC-BY-4.0, 1 Apache-2.0):

```bash
node scripts/search-registry.mjs --vault --category automotive --license CC0-1.0 --limit 10
node scripts/search-registry.mjs --vault --query "chair" --limit 10
node scripts/search-registry.mjs --vault --animated --limit 10
```

- **Intelligent selection:** Match models strictly to the site's industry (`architecture → buildings/interiors`, `automotive → cars/engines`, `technology → electronics/robotics`, `education → educational`, `medical → medical`). Never insert random 3D objects.
- **Lazy rendering:** Use [`SmartModel`](components/smart-model/SmartModel.tsx) and [`SmartModelViewer`](components/model-viewer/SmartModelViewer.tsx) — max ONE active WebGL context inside [`AssetVaultBrowser`](components/asset-browser/AssetVaultBrowser.tsx).
- **Pipeline scripts:** `scripts/ingest-models/`, `scripts/deduplicate-assets/`, `scripts/validate-models/`, `scripts/generate-thumbnails/`, `scripts/optimize-models/`, `scripts/build-catalog/`.

---

## 5-Tier Intelligent Image Fallback Engine

Priority order enforced by [`components/image-fallback/engine.ts`](components/image-fallback/engine.ts) and [`components/smart-image/SmartImage.tsx`](components/smart-image/SmartImage.tsx):

1. Existing image from the user's website.
2. Existing image from the user's repository / assets folder.
3. Relevant image from user-supplied resources.
4. Context-aware search via official APIs (Openverse, Wikimedia Commons, Unsplash with required attribution + download tracking, Pexels, Pixabay). Never scrape or bypass limits.
5. Neutral SVG placeholder (`assets/images/placeholders/neutral-slot.svg`) only if no licensed image is available.

Verify image source availability: `node scripts/verify-image-sources/index.mjs`.

---

## Anti-AI-Slop Design Standards

Read [`references/anti-ai-slop.md`](references/anti-ai-slop.md) and govern every decision with `frontend-craft-director`:

- No generic blue/purple gradients without brand justification.
- No unnecessary glassmorphism stacked everywhere.
- No random floating 3D shapes or decorative interactions without purpose.
- No generic dashboard card grids on editorial pages.
- No default button styling or dead controls.
- No replacing real content with filler text.
- Zero unnecessary dependencies.

---

## Documentation, Gallery & Attribution

- Interactive Preview Gallery: [`previews/index.html`](previews/index.html)
- Component Arsenal Guide: [`documentation/component-arsenal.md`](documentation/component-arsenal.md)
- 3D Asset Catalogue Guide: [`documentation/3d-asset-catalogue.md`](documentation/3d-asset-catalogue.md)
- Asset Licensing Policy: [`documentation/asset-licensing.md`](documentation/asset-licensing.md)
- Image Fallback System: [`documentation/image-fallback-system.md`](documentation/image-fallback-system.md)
- Asset Ingestion Guide: [`documentation/asset-ingestion-guide.md`](documentation/asset-ingestion-guide.md)
- 3D Web Experience & Interaction Director: [`documentation/3d-web-experience-director.md`](documentation/3d-web-experience-director.md) & [`ScrollCameraRig`](components/3d-interactions/ScrollCameraRig.tsx)
- Production 3D GLB Asset Library (`1,125` unique validated models): [`documentation/production-3d-glb-library.md`](documentation/production-3d-glb-library.md) & [`previews/3d-library.html`](previews/3d-library.html)
- Third-Party Notices & Origin Matrix: [`attribution/THIRD_PARTY_NOTICES.md`](attribution/THIRD_PARTY_NOTICES.md)
- Worked Redesign Example: [`examples/redesign-with-content-preservation.md`](examples/redesign-with-content-preservation.md)
- Sub-skills: [`skills/token-efficient-discovery/SKILL.md`](skills/token-efficient-discovery/SKILL.md), [`skills/frontend-design-intelligence/SKILL.md`](skills/frontend-design-intelligence/SKILL.md), [`skills/threejs-asset-reuse/SKILL.md`](skills/threejs-asset-reuse/SKILL.md), [`skills/motion-choreography/SKILL.md`](skills/motion-choreography/SKILL.md)
