# Mandatory Rules: Direct Template Use, Contextual 3D, Every-Section Transitions, Hero Composition & Zero Technical Leakage

These rules exist to stop AI agents from **merely referencing** a template and rebuilding a generic flat page from scratch.

---

## 1. Clear 3-Tier Rule Scope: Flexible UI (Templates First → Other Styles) · Strict UX Only · Strict Real Components

- **UI / Visual Style is OPEN & FLEXIBLE:** We can build any visual style that fits the brand — never lock every site into one rigid look.
  - **Step 1 — Use matching templates directly:** Pick a matching template from `registry/templates-index.json` (`01-awwwards-clones/`, `02-apple-product/`, `03-fashion-agency/`, `04-gaming/`, `05-hidden-gems/`, `06-saas-modern/`, `07-new-batch/`, `templates/`), **open and reuse its actual source files, layout, CSS, motion timelines, and components**, and swap in the user's real business content, branding, copy, pricing, navigation, and images.
  - **Step 2 — Use other visual styles ONLY when existing templates are not enough:** If no existing template matches the desired concept or domain, freely build with another intentional visual style (editorial, luxury minimal, Swiss/brutalist, halftone photo-into-paper, kinetic typography, interactive 3D/WebGL, dashboard/SaaS, experimental art direction, etc.). Reject only generic low-effort AI slop.
- **Strict rules apply to UX ONLY:** Visual hierarchy, 15 UX laws, zero text/subject-face collision, separate mobile (`375px`, zero horizontal overflow, thumb reach) & desktop recomposition, `>=44px` tap targets, keyboard & ARIA accessibility, `prefers-reduced-motion`, zero CLS, form hygiene, content preservation, HDR photography default, and zero technical leakage (Rule #0D).
- **STRICTLY use real library components & motion across EVERY site (whether template-based or custom UI style):**
  - **Desktop Navigation (`components/navigation/`):** `FullScreenNav`, `MorphingNav`, `ExpandingNotchNav`, `TopDrawerNav`, `PageSwitcherNav`, `ExpandingBarNav`, `BottomFloatingNav`, `SmartHeader`.
  - **Mobile Navigation (`components/tab-bar/`):** `ShrinkingTabBar`, `FloatingPillTabBar`, `GrowingMenuTabBar`, `SwipeTabs`, `AnimatedIconTabs`, `BottomSearchBar`, `PushDrawer`, `HoldForShortcuts`, `CollapsingTitle`, `SwipeBackAnywhere`.
  - **Buttons (`components/buttons/`), Cards (`components/cards/`), Page Transitions (`components/page-transitions/`), Section Transitions (Section 3 below), Micro-interactions (`components/microinteractions/`), Cursors (`components/cursors/`), Primitives (`components/primitives/`), Showcase (`components/showcase/`), Typography (`components/typography/`), E-commerce (`components/ecommerce/`), Data Tables (`components/data-table/`).** Customize via CSS variables to match the chosen UI style.

---

## 2. Cinematic 3D Storytelling — Abstracted Into the Experience (Never Static Viewers)

- **Stop treating 3D as a static object viewer.** Do NOT default to mouse-controlled 360° model rotation, `OrbitControls` as the main interaction, objects spinning continuously in the center of the screen, random floating shapes, meaningless parallax, or static GLB previews presented as 3D experiences.
- **Use 3D only when it communicates something meaningful about the subject — do NOT force 3D into every section.**
- **Prioritize cinematic 3D craft:** scroll-driven camera journeys (dolly, tracking, crane, perspective/FOV, `CatmullRomCurve3` splines), product transformations/exploded views/progressive assembly, physics-based motion (Rapier for cloth/fluid/particles/rigid bodies when meaningful), procedural WebGL environments with realistic PBR materials & HDR/PMREM lighting, depth-based scene transitions, and scroll-controlled GLSL shader/material transitions.
- **Technology & asset discipline:** Prioritize WebGL, Three.js, React Three Fiber, GLSL, GSAP ScrollTrigger, and Lenis. Prefer procedural geometry and shaders where appropriate; when an external `.glb` genuinely improves the result, fetch ONLY **visually verified** models (`catalog/assets.json`, `visualAuditStatus: "verified"`) via `scripts/fetch-resource.mjs --model <id> --profile lite|standard|ultra` (or inspect `01-awwwards-clones/dioramas-main`) and keep **one persistent WebGL scene** where practical.
- **Scroll & fallback contract:** Connect scroll progress to camera waypoints, transforms, lighting, and shaders via smooth interpolation/damping (reversible forwards & backwards, zero abrupt jumps). Always provide mobile alternatives and static poster fallbacks for `prefers-reduced-motion` and non-WebGL devices.
- **Never** expose raw wireframes, untextured geometry, bounding boxes, debug models, technical asset viewers, file formats (`.glb`/`.gltf`), filenames, or `"Drag to orbit"` labels in customer-facing websites (unless genuinely building a 3D configurator).

---

## 3. Section Transitions Between EVERY Section

- **No abrupt stacked boxes.** Every transition from one section to the next MUST have an intentional, scroll-linked, reversible transition:
  1. **Animated Edges** (clip-path curve/diagonal/wave edge morphing on scroll)
  2. **Fullscreen Takeover** (pinned panel expanding cleanly to cover the viewport, then releasing)
  3. **Seamless Blend** (continuous palette/lighting/surface cross-fade derived from adjacent sections)
  4. **Typography Zoom** (display headline scaling/tracking smoothly through the handoff)
  5. **Expanding Panel** (media or card frame widening from inset to full-bleed on scroll)
  6. **Push-Back Effect** (outgoing section subtly scaling/darkening back as incoming section glides over)
  7. **Shared Elements** (persistent image, 3D model, or accent shape morphing seamlessly across sections)
- Reference implementation patterns: [`frontend-craft-director/references/section-transition-direction.md`](https://github.com/gokulrajmisox/frontend-craft-director/blob/main/references/section-transition-direction.md).
- Keep normal browser scrolling functional — no scroll hijacking, no broken reverse scroll, and no hidden content trapped behind animations.

---

## 4. Hero Composition Priority: Existing Templates First → Other Intentional UI Styles When Templates Aren't Enough

**Priority order:** (1) Open and directly adopt a matching template hero from this repository's **`01-awwwards-clones/`**, **`02-apple-product/`**, **`03-fashion-agency/`**, **`04-gaming/`**, **`05-hidden-gems/`**, **`06-saas-modern/`**, **`07-new-batch/`**, or **`templates/`** collections (`85–95%` preserved composition, typography scale, motion, proportions) → (2) Adapt `templates/landing-pages/unslop-hero/` (modeled on `01-awwwards-clones/rejouice-agency`) → (3) **When existing templates are not enough**, freely craft another intentional visual style (editorial lookbook, luxury minimal, Swiss/brutalist, kinetic typography, interactive 3D/WebGL, experimental art direction, or the **Editorial Halftone Photo-Into-Paper** style below).

**Banned Anti-Pattern (Hard Rule):**
- **NEVER** default to generic, low-effort AI slop — such as a boilerplate 2-column SaaS split-screen hero (left-stacked headline/paragraph/buttons + right rounded-rectangle photo box) on editorial, artist, music, fashion, luxury, portfolio, or brand websites.

| Project Domain | Verified Awwwards / Template Source in Repo | Hero Grammar to Adopt Directly |
|---|---|---|
| Artist, agency, brand flagship | `01-awwwards-clones/rejouice-agency` | `100svh` full-bleed poster media, floating minimal header + `FullScreenNav`, colossal edge-to-edge bottom letter-by-letter wordmark, immediate `#txt-wrapper` editorial statement below fold |
| Creative / personal portfolio | `01-awwwards-clones/cynthia-ugwu-locomotive` or `01-awwwards-clones/dennis-snellenberg-clone` | Monumental typographic hero, magnetic interactive hover-image work rows, magnetic circular cursor |
| Fashion & editorial lookbook | `03-fashion-agency/wibe-fashion-studio` | Full-bleed campaign frame, sculptural serif typography, horizontal lookbook showcase |
| Interactive entertainment / campaign | `01-awwwards-clones/zentry-award-winning-clone` or `01-awwwards-clones/fizzi-3d-soda` | Clip-path kinetic media frames, bold display scale, choreographed scroll reveals |
| Product flagship & storytelling | `02-apple-product/iphone-15-jsm` or `05-hidden-gems/basement-scrollytelling` | Full-bleed dark/light studio product canvas, scroll-linked narrative chapters |

**Optional Style Option — Editorial Halftone Photo-Into-Paper (use when halftone art direction fits, not mandatory on every site):**

| # | Photo-Into-Paper Fallback Rule | Implementation Standard |
|---|---|---|
| **1** | **Oversized, corner/edge-anchored photo** | Hero visual dominates (`min-height: 90svh–100svh`), anchored toward a corner/edge — NEVER a small centered rectangular image card. |
| **2** | **Huge heavy serif headline** | Monumental editorial display (`clamp(4rem, 13vw, 13rem)`, heavy serif `700–900`, tight tracking `-0.03em` to `-0.04em`, leading `0.85–0.95`). |
| **3** | **Extract colors from the photo** | Derive background paper, ink, shadows, and accents directly from the actual hero photograph — NO arbitrary gradients. |
| **4** | **Text-behind-subject with real masking** | 3-layer stack: dissolved halftone photo → monumental serif headline (`z-index: 3`) → real foreground subject cutout (`z-index: 4`, `pointer-events: none`) overlapping the letterforms. |
| **5** | **Halftone photo-into-paper transition** | Transform actual photo pixels using **`components/halftone/`** (`style="gradient"` + `transitionDirection="corner-br" | "corner-bl" | "corner-tr" | "corner-tl"`, WebGL GLSL + Canvas 2D fallback) so core subject tones break into visible printed dots and dissolve organically into paper with zero rectangular edge. **NEVER** use CSS `radial-gradient` dots. |

### Reference 3-Layer Hero + Real Pixel-Level Halftone Pattern

```tsx
import { HalftoneImage } from "./components/halftone";

/* Layer 1: Actual photo transformed by WebGL GLSL halftone (Canvas 2D fallback) */
<HalftoneImage
  src={heroPhoto}
  alt={heroAlt}
  style="fm"          // or "duotone" | "am" | "cmyk" | "monochrome" | "gradient" | "threshold"
  frequency={76}
  dotSize={1.2}
  contrast={1.35}
  grain={0.36}
  bleed={0.24}
  inkColor={sampledInk}
  secondaryInk={sampledAccent}
  paperColor={sampledPaper}
/>

/* Layer 2: Monumental heavy serif title (z-index: 3) TUCKED BEHIND subject cutout */
/* Layer 3: Transparent PNG/WebP subject cutout (z-index: 4, pointer-events: none) */
/* Never use CSS radial-gradient dotted wallpapers as a substitute for halftone. */
```

```css
.hero-stage {
  position: relative;
  min-height: 100svh;
  overflow: hidden;
  display: grid;
  place-items: center;
  background: var(--photo-bg); /* sampled from hero photo */
}

/* Layer 2: Monumental heavy serif title TUCKED BEHIND subject */
.hero-title {
  position: relative;
  z-index: 3;
  margin: 0;
  font-family: "Playfair Display", "Fraunces", Georgia, serif;
  font-weight: 800;
  font-size: clamp(4.2rem, 14vw, 13.5rem);
  line-height: 0.86;
  letter-spacing: -0.04em;
  color: var(--photo-ink);
  text-align: center;
  user-select: none;
}

/* Layer 3: Foreground subject cutout overlapping the title */
.hero-subject {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: 4;
  pointer-events: none;
  /* Use transparent PNG/WebP subject cutout OR clip-path/mask-image matching the subject silhouette */
}
```

> **Note:** On mobile (`< 640px`), scale the title (`clamp(3.25rem, 18vw, 6rem)`) and keep the subject framing centered with zero horizontal overflow and readable contrast for CTAs and nav.

---

## 5. Zero Technical Leakage & Context-Aware Presentation (Rule #0D)

*Golden principle: **Technology should power the experience, never accidentally become the experience.***

- **Zero technical leakage in customer-facing UI:** Never show `GLB`/`GLTF`/`FBX`, model filenames, webhooks, API endpoints, internal service names, asset IDs, file paths, component names, debug stats, library names, or `"Drag to orbit"` labels (unless building a genuine 3D configurator).
- **Abstract 3D into the experience:** No raw wireframes, untextured geometry, bounding boxes, debug models, or technical asset viewers on ordinary business websites.
- **Preserve existing websites:** When fixing technical leakage or debug visuals on an existing site, keep its content, brand identity, layout, and assets intact unless a redesign is explicitly requested.

| WRONG (Technical Leakage) | RIGHT (Customer-Facing Experience) |
|---|---|
| `Black Tuxedo Jacket (GLB)` | `The Black Tuxedo` |
| `Sculpted Sunglasses (GLB)` | `Sculpted Sunglasses` |
| `Drag to Orbit` | `Discover the collection` |
| `Model: mint-black-tuxedo-jacket.glb` | `Explore the look` |

**Context-aware presentation by industry:**
- **Fashion:** Editorial photography, realistic clothing and fabric.
- **Furniture:** Interior environments and realistic materials.
- **Architecture:** Convincing architectural visualization.
- **Automotive:** Cinematic vehicle presentation.
- **Flowers:** Natural floral photography and botanical compositions.
- **Technology:** Product-focused technical visuals where appropriate.

See **Rule #0D** in [`../SKILL.md`](../SKILL.md) for the authoritative standard.

---

## 6. Required Section-by-Section Transition Plan (Before Coding)

Document every section handoff before writing code:

| Section | Entrance behavior | Exit / handoff to next section | Scroll reversal | Mobile behavior | Reduced-motion fallback |
|---|---|---|---|---|---|
| `Hero` | Mask / scale settle + tucked serif title parallax | Seamless blend or animated edge into section 2 | Reversible `scrollY` / `ScrollTrigger` | Reduced parallax travel, full-bleed `svh` | Instant static composition |
| `Section N` | Scroll-triggered reveal / stagger | Push-back, expanding panel, or edge morph | Reverses cleanly on scroll up | Touch-safe, no sticky trap | Full visibility, zero transform |

Always verify both forward and reverse scroll in a real browser — never rely on source code alone.

---

## 7. AI Image Editing Priority & Tool Selection

Aligns with `frontend-craft-director` Section 35:

1. **Inspect actual tool access first.** Never claim an image was edited with an unavailable tool.
2. **Choose the right tool:**
   - **AI image editing** (e.g., Nano Banana / equivalent when available): background removal, subject isolation, object removal, cleanup, extension, reconstruction — preserving the original subject's identity, proportions, textures, and photographic quality.
   - **CSS:** layout, typography, masks (`clip-path`, `mask-image`), blending (`mix-blend-mode`), clipping, and simple tonal overlays.
   - **WebGL / GLSL shaders:** dynamic halftone, displacement, dithering, procedural textures, interactive image effects.
   - **Python / Node scripts:** batch processing, deterministic pixel ops, resizing/conversion, or when AI editing is unavailable/unsuitable.
3. **Never recreate an image from scratch** when editing the original suffices; avoid unnecessary intermediate files and scripts.

---

## 8. Evidence-Based Pre-Delivery Audit

A checkbox is **not** proof. Run the executable verifier against every built page or project and attach concrete evidence (catalog IDs, imported source paths, image tool provenance, and rendered browser screenshots):

```bash
npm run audit -- <path-to-site-or-html>
```

The audit verifies: component source integration against `components/catalog.json`, button/navigation states & dead `href="#"` links, section transitions & scroll-reversal cues, Python image-script provenance & placeholder URLs, mobile/touch readiness (`viewport`, `@media`, `>=44px`), `prefers-reduced-motion: reduce`, Rule #0D technical leakage, and duplicate animation/scroll engines in `package.json`.


