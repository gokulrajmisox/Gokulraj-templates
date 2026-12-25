---
name: gokulraj-templates
description: Frontend design intelligence library, Interactive UI Component Arsenal (69 components), 406 visually verified production GLBs (343 photoreal + 63 stylized), and 255 reusable templates. Enforces direct template reuse, verified-only contextual 3D, zero technical leakage (Rule #0D), transitions between every section, and the 5-rule monumental halftone subject-overlap hero. Governed by frontend-craft-director.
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

## RULE #0C (MANDATORY): Contextual 3D, Every-Section Transitions & Hero Composition

See full implementation spec & CSS pattern: [`documentation/mandatory-template-hero-3d-rules.md`](documentation/mandatory-template-hero-3d-rules.md).

1. **Use 3D only when it meaningfully improves the brand experience — never force it:**
   When a 3D model genuinely elevates the story or product, select ONE **visually verified** domain-relevant `.glb` model (`catalog/assets.json`, `visualAuditStatus: "verified"` — enforced by `scripts/fetch-resource.mjs --model <id> --profile lite|standard|ultra`), render it with **realistic PBR materials, lighting, and natural motion** (embedded clips and/or scroll-driven choreography), and never leave a downloaded `.glb` unused. **Never auto-select an unverified model**, do NOT force 3D into every section, and never display raw wireframes, untextured geometry, bounding boxes, or debug viewers. Always keep a static poster fallback for `prefers-reduced-motion` / non-WebGL devices.
2. **Section transitions between EVERY section (no abrupt stacked boxes):**
   Connect every adjacent section using intentional, scroll-linked, reversible transitions (Animated Edges, Fullscreen Takeover, Seamless Blend, Typography Zoom, Expanding Panel, Push-Back Effect, or Shared Elements) — keeping normal browser scroll intact.
3. **5 Mandatory Hero Page Rules:**
   - **Make the photo MUCH bigger:** Full-bleed / commanding viewport-dominant hero visual (`90svh–100svh`), never a cramped side box.
   - **Make the title BIGGER and heavy serif:** Monumental display scale (`clamp(4rem, 13vw, 13rem)`), heavy serif weight (`700–900`), tight tracking and leading.
   - **Reuse the colour from the photo:** Derive background, ink, shadows, and accent tokens directly from the actual hero photograph.
   - **Tuck the title BEHIND the subject:** 3-layer stack — background photo → monumental heavy serif title → foreground masked/cutout subject overlapping the letters (`pointer-events: none`).
   - **Put a halftone texture of the photo:** Subtle print-editorial tonal halftone screen/dot pass derived from the photograph's luminance/color.

---

## RULE #0D (MANDATORY): Zero Technical Leakage & Context-Aware Presentation

**Golden principle: Technology should power the experience, never accidentally become the experience.**

1. **Never expose internal implementation details in customer-facing UI.** Strictly prohibit displaying:
   - File formats & filenames (`GLB`, `GLTF`, `FBX`, `mint-black-tuxedo-jacket.glb`).
   - Webhooks, API endpoints, internal service names, asset IDs, file paths, and component names.
   - Debug info, developer controls, rendering stats, or library/framework names (`Three.js`, `React Three Fiber`, etc.).
   - Technical labels like `"Drag to orbit"` unless the website is genuinely a 3D configurator.
   Keep technical details strictly inside source code, developer docs, or internal tooling.
2. **Abstract 3D into the finished brand experience:**
   Present the subject naturally with realistic materials, textures, and lighting — never raw wireframes, untextured geometry, bounding boxes, or technical asset viewers.

| WRONG (Technical Leakage) | RIGHT (Customer-Facing Experience) |
|---|---|
| `Black Tuxedo Jacket (GLB)` | `The Black Tuxedo` |
| `Sculpted Sunglasses (GLB)` | `Sculpted Sunglasses` |
| `Drag to Orbit` | `Discover the collection` |
| `Model: mint-black-tuxedo-jacket.glb` | `Explore the look` |

3. **Context-aware industry presentation:**
   Match presentation to the actual business — Fashion: editorial photography & realistic clothing/fabric; Furniture: interior environments & realistic materials; Architecture: convincing architectural visualization; Automotive: cinematic vehicle presentation; Flowers: natural floral photography & botanical compositions; Technology: product-focused technical visuals only where appropriate. Never reuse one generic 3D viewer for every industry.
4. **Preserve existing websites when fixing leakage:**
   Do NOT redesign an existing website just to apply these rules — remove technical labels, debug visuals, and exposed implementation details while preserving existing content, identity, layout, and assets.

---

## The 10 Mandatory Ecosystem Rules

1. Existing user website content is the source of truth.
2. Gokulraj Templates supplies the design system, layout, interactions, and components.
3. Preserve original text, images, brand identity, and functionality.
4. Replace template demo content with the user's actual website content.
5. Search the **406 visually verified production GLBs** (`catalog/assets.json`, `visualAuditStatus: "verified"`) before creating new 3D models — never auto-select unverified remote vault entries.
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

## Audited 3D Asset Library (`406` Visually Verified Models)

Search the **verified** production catalog (`catalog/assets.json` — `406` visually verified GLBs: `343` photoreal PBR + `63` stylized; `398` CC0-1.0, `4` CC-BY-4.0, `4` MIT). The broader remote vault (`assets/3d/catalog/index.json`) holds `1,762` entries after removing `1,245` low-poly/wireframe/test items; uninspected entries are tagged `unverified` and MUST NOT be auto-selected.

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
- Production 3D GLB Asset Library (`406` visually verified models): [`documentation/production-3d-glb-library.md`](documentation/production-3d-glb-library.md) & [`previews/3d-library.html`](previews/3d-library.html)
- Third-Party Notices & Origin Matrix: [`attribution/THIRD_PARTY_NOTICES.md`](attribution/THIRD_PARTY_NOTICES.md)
- Worked Redesign Example: [`examples/redesign-with-content-preservation.md`](examples/redesign-with-content-preservation.md)
- Sub-skills: [`skills/token-efficient-discovery/SKILL.md`](skills/token-efficient-discovery/SKILL.md), [`skills/frontend-design-intelligence/SKILL.md`](skills/frontend-design-intelligence/SKILL.md), [`skills/threejs-asset-reuse/SKILL.md`](skills/threejs-asset-reuse/SKILL.md), [`skills/motion-choreography/SKILL.md`](skills/motion-choreography/SKILL.md)
