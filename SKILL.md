---
name: gokulraj-templates
description: Frontend design intelligence library, Interactive UI Component Arsenal (236 entries incl. MorphNav, Desktop & Mobile Navigation, 7 Footers, 16 Code-Drawn Loaders, Named Transitions/Specimens/Object-Metaphor Toggles/Inbox Micro-Interactions, Premium Detail Layer Addendum [StickyStack, ExpandingPanel, PinnedSwap, Subtle Parallax, PixelWaveTransition, SafeViewTransition, Cursor Whitelist, Media Showcase Entrances], Scroll-Driven 3D [ScrollCameraScene, StationsScene, VelocityGrid, RefractiveHero], Bounded 3D World Templates [WorldShell, IslandPortfolio, CitySitemap, MuseumHall, LandscapeDiorama], Optimistic Performance Patterns, 20-Principle Ethical Psychology, Buttons, Cards, Page Transitions, 10 Named Micro-Interactions, Global Halftone, Strict-UX Commerce Templates & 5 Product-Variant Heroes), 406 visually verified production GLBs (343 photoreal + 63 stylized), and 275 reusable templates. Enforces flexible UI visual direction (existing templates first, other intentional styles allowed when templates aren't enough), strict UX rules only, and strict adoption of real library components, mobile & desktop navigations, footers, loaders, buttons, cards, page/section transitions, and animations, plus zero technical leakage (Rule #0D). Governed by frontend-craft-director.
---

# Gokulraj Templates — Frontend Design, Component Arsenal & 3D Asset Ecosystem

Always query this library's **JSON registries** and **USE the selected template directly** — never merely "refer to" a template and then recreate a generic flat page from scratch.

**Governing design & engineering standard:** [frontend-craft-director](https://github.com/gokulrajmisox/frontend-craft-director)

---

## RULE #0 (HIGHEST PRIORITY): Clear 3-Tier Rule Scope + Preserve User Content

**CHANGE THE DESIGN, NOT THE BUSINESS — FLEXIBLE UI, STRICT UX, STRICT REAL COMPONENTS & MOTION.**

1. **UI / Visual Style is OPEN & FLEXIBLE (Diverse Templates First → Zero Hero Repetition · Other Styles Only When Templates Aren't Enough):**
   - We can design **any UI aesthetic, layout, or visual direction** that fits the user's brand — **NEVER recycle the same hero style across different websites.**
   - **Hard Anti-Repetition Rule:** Do **NOT** default to a 2–3 image rotating background switcher + bottom wordmark + side dot rail (`templates/landing-pages/unslop-hero/` / `rejouice-agency` poster pattern) for every website. `UnslopHero` is **only 1 of 275 templates** in this repository — never a universal hero formula. Most websites belong on **one decisive hero image**, a typographic + hover-reveal portfolio stage, an editorial magazine spread, a 3D/WebGL product showcase, a dark SaaS product canvas, a split editorial layout, a clip-path reveal, or an architectural minimal hero. Add a multi-image hero switcher **only** when the selected template or user explicitly wants scene switching.
   - **First:** Query `registry/templates-index.json` via `node scripts/search-registry.mjs` across all **275 indexed templates** (`01-awwwards-clones/`, `02-apple-product/`, `03-fashion-agency/`, `04-gaming/`, `05-hidden-gems/`, `06-saas-modern/`, `07-new-batch/`, `templates/`), shortlist **2–3 genuinely distinct templates** for the domain, **open and read the chosen template's actual hero source files**, and reuse **that template's real hero structure and image count** — updating the user's real business content, branding, and images inside it.
   - **Only when existing templates are not enough:** Freely build with **other intentional visual styles** (editorial, luxury minimal, Swiss/brutalist, halftone photo-into-paper, kinetic typography, interactive 3D/WebGL, dashboard/SaaS, experimental art direction, etc.). Reject only generic, low-effort AI slop.
2. **STRICT RULES APPLY TO UX ONLY (Non-Negotiable Across Every UI Style):**
   - Strict rules govern **UX — not arbitrary UI aesthetics**: clear hierarchy & 1-second primary action, the 15 UX laws (`skills/design-intelligence/SKILL.md`), zero text/subject-face collision, separate mobile (`375px`, zero horizontal overflow, thumb reach) & desktop recomposition, `>=44px` tap targets, full keyboard & ARIA accessibility, `prefers-reduced-motion: reduce`, zero CLS, form & error-recovery hygiene, content preservation, HDR real imagery default, and zero technical leakage (Rule #0D).
3. **STRICTLY USE REAL COMPONENTS, NAVIGATIONS (MOBILE & DESKTOP), BUTTONS, CARDS, PAGE & SECTION TRANSITIONS & ANIMATIONS:**
   - Whether starting from an existing template **or** another custom UI style, **STRICTLY adopt and theme real implementations from `components/`** (via CSS variables — never leave browser-default widgets or abrupt stacked boxes):
     - **Desktop Navigation:** `components/navigation/` (`MorphNav`, `FullScreenNav`, `MorphingNav`, `ExpandingNotchNav`, `TopDrawerNav`, `PageSwitcherNav`, `ExpandingBarNav`, `BottomFloatingNav`, `SmartHeader`).
     - **Mobile Navigation:** `components/tab-bar/` (`ShrinkingTabBar`, `FloatingPillTabBar`, `GrowingMenuTabBar`, `SwipeTabs`, `AnimatedIconTabs`, `BottomSearchBar`, `PushDrawer`, `HoldForShortcuts`, `CollapsingTitle`, `SwipeBackAnywhere`) + responsive drawers/sheets.
     - **Buttons:** `components/buttons/` (magnetic, liquid, gooey, animated-border, text-swap, arrow-reveal, icon-transition, 3D tactile, elastic, loading, toggle — with hover, `:active` `scale(0.97)`, `:focus-visible`, disabled/loading, and real actions).
     - **Cards:** `components/cards/` (3D tilt, perspective, spotlight, image-reveal, magnetic, flip, expandable, stacking, scroll-driven, parallax, editorial/product/pricing/profile/video/before-after).
     - **Page Transitions:** `components/page-transitions/` (`BendingImages`, `ScribbleReveal`, `ClipReveal`, `FadeSweep`, `ColorStack`, `DiagonalClipReveal`, `LogoCover` — interruptible, instant under reduced motion).
     - **Section Transitions:** Reversible scroll-linked transitions between **every section** (Animated Edges, Fullscreen Takeover, Seamless Blend, Typography Zoom, Expanding Panel, Push-Back, Shared Elements).
     - **Animations, Cursors, Micro-interactions & Primitives:** `components/microinteractions/` (all 10 named specs incl. `LiquidHeart`, `GlidingTabs`, `ToggleSquash`, `HoldToDelete`, `MenuFromButton`, `SkeletonHandoff`, `ButtonToProgress`, `SearchUnroll`, `DragTiltCard`, `ElasticPull`), `components/cursors/`, `components/primitives/`, `components/showcase/`, `components/typography/`, `components/ecommerce/`, `components/data-table/`, plus `components/halftone/` and `components/3d-interactions/` where fitting.
     - **Footers, Loaders, Specimens, Detail Layer, Performance, Ethical Psychology & Templates (FCD §38):** `components/footers/` (7 patterns), `components/loaders/` (16 code-drawn specimens), `components/specimens/` (9 Named Transitions, Button Feedback Taxonomy, 7 showcase-only Object-Metaphor Toggles), `components/detail-layer/` (7 finishing layers), `components/performance/` (`OptimisticList`, `OptimisticForm`, `LazyAspectMedia`, `SkeletonContentHandoff`), `components/psychology/` (20 principles w/ ethical guardrails), `templates/e-commerce/order-tracking/`, `templates/e-commerce/account-list/`, `templates/e-commerce/editorial-product-page/`, and `templates/landing-pages/variant-heroes/` (5 variant-cycler archetypes with copy-paste prompts).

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

3. **Reuse priority order:** Existing Gokulraj template (used directly) → Other intentional UI style (when templates aren't enough) paired strictly with existing UI Arsenal components → Verified open-source component → Custom code only when necessary.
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

## RULE #0C (MANDATORY): Cinematic 3D Storytelling, Every-Section Transitions & Flexible Hero Direction

See full implementation specs: [`documentation/mandatory-template-hero-3d-rules.md`](documentation/mandatory-template-hero-3d-rules.md) and [`documentation/3d-web-experience-director.md`](documentation/3d-web-experience-director.md).

1. **Cinematic 3D Storytelling — stop treating 3D as a static object viewer:**
   - **Use 3D only when it communicates something meaningful about the website's subject** — never force 3D into every section, and never default to mouse-controlled 360° model rotation, `OrbitControls` as the main interaction, objects spinning continuously in the center of the screen, random floating shapes, meaningless parallax, unfinished wireframes, or static GLB previews presented as 3D experiences.
   - **Prioritize director-grade 3D craft:** (1) scroll-driven camera journeys through real environments, (2) cinematic camera dolly, tracking, crane, perspective, and spline-path (`CatmullRomCurve3`) movement, (3) product transformations, exploded views, and progressive assembly, (4) physics-based cloth, fluid, particles, and environmental motion (e.g., Rapier when physically meaningful), (5) procedural WebGL environments with realistic PBR materials, HDR/IBL lighting, shadows, and atmosphere, (6) depth-based scene transitions, (7) scroll-controlled GLSL shader deformation and material transitions, and (8) section-based 3D storytelling with meaningful visual progression.
   - **Technology & asset discipline:** Prioritize WebGL, Three.js, React Three Fiber, GLSL, GSAP ScrollTrigger, and Lenis. Use procedural geometry and shaders wherever appropriate; fetch optimized external `.glb` assets ONLY when they genuinely improve the result — selecting strictly **visually verified** models (`catalog/assets.json`, `visualAuditStatus: "verified"`, via `scripts/fetch-resource.mjs --model <id> --profile lite|standard|ultra`) or studying full-page references like `01-awwwards-clones/dioramas-main`. Keep **one persistent WebGL scene** where practical, and always provide responsive mobile alternatives and `prefers-reduced-motion` / non-WebGL fallbacks.
2. **Intentional, reversible scroll behavior & transitions between EVERY section (no abrupt stacked boxes):**
   - Pin the 3D scene when appropriate while typography and content move around it. Connect scroll progress to camera waypoints, object transformations, lighting, shaders, and environmental effects using smooth interpolation/damping (`damp()` / single master scrubbed GSAP timeline writing to mutable state for zero React re-renders).
   - Make every animation **reversible when scrolling backwards**, coordinate typography, imagery, and 3D motion, avoid abrupt camera jumps or disconnected animations, and connect adjacent sections with intentional scroll-linked transitions (Animated Edges, Fullscreen Takeover, Seamless Blend, Typography Zoom, Expanding Panel, Push-Back Effect, or Shared Elements) while keeping native browser scroll functional.
3. **Hero Design Priority (Diverse Real Templates First — Zero Hero Repetition → Other Intentional Visual Styles When Templates Aren't Enough):**
   - **First — Query & Adopt Diverse Real Templates Directly:** Search `registry/templates-index.json` via `node scripts/search-registry.mjs` across all **275 indexed templates** (`01-awwwards-clones/` through `07-new-batch/` & `templates/`), consult the **10-Archetype Hero Diversity Matrix** in [`documentation/mandatory-template-hero-3d-rules.md §4`](documentation/mandatory-template-hero-3d-rules.md), open the selected template's real hero source files, and adopt **that template's real hero composition and image count** (preserving ~85–95% of its architectural grammar while swapping in the user's real brand, content, palette, and HDR photography).
   - **Hard Anti-Repetition Rule:** NEVER recycle the same hero pattern across different websites — specifically do **NOT** default to a **2–3 image rotating background switcher + bottom wordmark + side dot rail** (`UnslopHero` / `rejouice-agency`) on every project. Most templates use one decisive image, typographic + hover-reveal rows, a magazine grid, a 3D/WebGL stage, or a crisp SaaS product canvas; multi-image hero switchers are strictly optional.
   - **When existing templates are not enough — Other UI Styles Allowed:** Freely design another intentional visual style (editorial lookbook, luxury minimal, Swiss/brutalist, kinetic typography, interactive 3D/WebGL, experimental art direction, or the **Editorial Halftone Photo-Into-Paper** style below). **Never** default to lazy generic AI slop (e.g., a generic 2-column SaaS split-screen hero with left-stacked boilerplate text + right rounded-rectangle photo box on editorial/artist/fashion/brand sites).
   - **Optional Style Option — Editorial Halftone Hero (when halftone art direction fits):**
     - **Oversized edge/corner-anchored photo:** Dominates the composition (`90svh–100svh`), never a small rectangular pasted card.
     - **Huge heavy serif title:** Monumental magazine-cover scale (`clamp(4rem, 13vw, 13rem)`), weight `700–900`, tight tracking/leading.
     - **Photo-derived color palette:** Sample background, ink, shadows, and accent tokens straight from the actual photograph.
     - **Text-behind-subject with real masking:** 3-layer stack — background/dissolved photo → monumental serif headline → real foreground cutout subject (`pointer-events: none`) overlapping the letterforms.
     - **Halftone photo-into-paper transition (NO fake CSS dots):** Use [`components/halftone/`](components/halftone/README.md) (`transitionDirection: "corner-br" | "corner-bl" | "corner-tr" | "corner-tl"`, WebGL GLSL + Canvas 2D fallback) so detailed tones around the subject break into clearly visible printed dots and dissolve organically into the background paper. **NEVER** substitute repeating CSS `radial-gradient` dots for halftone.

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
3. Search **275 existing templates** (`registry/templates-index.json`), including **20 individually indexed Dioramas 3D worlds** (`dioramas-horologie`, `dioramas-nocturne`, `dioramas-monolith`, `dioramas-sucre`, `dioramas-florae`, `dioramas-racer`, `dioramas-artemis`, etc.):
   ```bash
   node scripts/search-registry.mjs --query "portfolio" --limit 10
   node scripts/search-registry.mjs --stack r3f,gsap --license permissive
   node scripts/search-registry.mjs --info <template-id>
   ```
4. **Retrieve actual source files** (do not stop at reading component names — inspect dependencies, variants, and usage before integrating and customizing to match the project's art direction):
   ```bash
   node scripts/fetch-resource.mjs --component <catalog-id> --dest ./src/components
   ```
5. Compare alternatives from the **10 verified component discovery sources** in [`sources/README.md`](sources/README.md):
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
6. **Plan transitions & image tools BEFORE coding:**
   - Write the section-by-section transition plan (`Entrance`, `Exit/Handoff`, `Scroll Reversal`, `Mobile`, `Reduced-Motion Fallback`) per [`documentation/mandatory-template-hero-3d-rules.md`](documentation/mandatory-template-hero-3d-rules.md).
   - Check actual available image-editing tools first; prefer AI editing (e.g., Nano Banana / equivalent) for cleanup/cutouts, CSS for masks/blending, shaders for dynamic effects, and Python only for batch/deterministic automation.
7. Choose the **smallest useful dependency set** (one engine per job). Customize typography, colors, textures, spacing, and motion to match the real business.
8. **Run executable verification + live browser test** (desktop, `375px` mobile, forward + reverse scroll, keyboard navigation, and `prefers-reduced-motion`):
   ```bash
   npm run audit -- <path-to-site-or-html>
   ```

---

## Audited 3D Asset Library (`406` Visually Verified Models)

Search the **verified** production catalog (`catalog/assets.json` — `406` visually verified GLBs: `343` photoreal PBR + `63` stylized; `398` CC0-1.0, `4` CC-BY-4.0, `4` MIT). The broader remote vault (`assets/3d/catalog/index.json`) holds `1,762` entries after removing `1,245` low-poly/wireframe/test items; uninspected entries are tagged `unverified` and MUST NOT be auto-selected.

```bash
node scripts/search-registry.mjs --vault --category automotive --license CC0-1.0 --limit 10
node scripts/search-registry.mjs --vault --query "chair" --limit 10
node scripts/search-registry.mjs --vault --animated --limit 10
```

- **Intelligent selection:** Match models strictly to the site's industry (`architecture → buildings/interiors`, `automotive → cars/engines`, `technology → electronics/robotics`, `education → educational`, `medical → medical`). Never insert random 3D objects.
- **Persistent WebGL scene & internal QC scoping:** Keep **one persistent WebGL context** (`ScrollCameraRig` + scroll-driven scene graph) on customer-facing sites — never drop a generic `OrbitControls` / spinning turntable onto a brand page. [`SmartModel`](components/smart-model/SmartModel.tsx) and [`SmartModelViewer`](components/model-viewer/SmartModelViewer.tsx) exist **strictly for internal catalog QC/browsing** inside [`AssetVaultBrowser`](components/asset-browser/AssetVaultBrowser.tsx) or genuine 3D configurators.
- **Pipeline scripts:** `scripts/ingest-models/`, `scripts/deduplicate-assets/`, `scripts/validate-models/`, `scripts/generate-thumbnails/`, `scripts/optimize-models/`, `scripts/build-catalog/`.

---

## Image Source Rule — HDR Web Images by Default (FCD Section 37)

Priority order enforced by [`components/image-fallback/engine.ts`](components/image-fallback/engine.ts), [`components/smart-image/SmartImage.tsx`](components/smart-image/SmartImage.tsx), and [`documentation/image-fallback-system.md`](documentation/image-fallback-system.md):

- **User images given** → use user images first; never replace them with stock/web images.
- **User images NOT given** → automatically source license-safe **HDR-style real web photography** and finish without asking (no empty placeholders, grey boxes, broken slots, or generic AI filler).

1. Existing image from the user's website.
2. Existing image from the user's repository / assets folder.
3. Relevant image from user-supplied resources.
4. License-safe HDR web photography via official APIs/press sources (Openverse, Wikimedia Commons, Unsplash with attribution + download tracking, Pexels, Pixabay). **Never hotlink random Google Images results.** Hero minimum: **`2400px` on the long edge** where available; match template role, crop, `aspect-ratio`, focal point, and negative space for headline overlays; reuse image colors for accents/overlays.
5. Photorealistic generated image only when no suitable HDR web photo exists for a very specific subject.
6. Neutral SVG placeholder (`assets/images/placeholders/neutral-slot.svg`) strictly as a runtime load-error fallback.

Optimize delivery (responsive sizes, WebP/AVIF, lazy below the fold, `priority` on hero media, explicit `width`/`height` or `aspect-ratio`, meaningful `alt`), log credit/attribution, and **verify every image URL loads** before finishing: `node scripts/verify-image-sources/index.mjs`.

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
- Sub-skills: [`skills/design-intelligence/SKILL.md`](skills/design-intelligence/SKILL.md), [`skills/seo-longtail/SKILL.md`](skills/seo-longtail/SKILL.md), [`skills/token-efficient-discovery/SKILL.md`](skills/token-efficient-discovery/SKILL.md), [`skills/frontend-design-intelligence/SKILL.md`](skills/frontend-design-intelligence/SKILL.md), [`skills/threejs-asset-reuse/SKILL.md`](skills/threejs-asset-reuse/SKILL.md), [`skills/motion-choreography/SKILL.md`](skills/motion-choreography/SKILL.md)
