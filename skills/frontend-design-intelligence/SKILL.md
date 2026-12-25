---
name: frontend-design-intelligence
description: Apply anti-AI-slop editorial, typographic, compositional, and accessibility standards when adapting templates from Gokulraj Templates.
---

# Frontend Design Intelligence

Use this skill when adapting any template from Gokulraj Templates into a production frontend.

## Checklist Before Shipping

- **Visual identity:** Replace generic template copy, colors, and brand tokens with product-specific typography and color systems.
- **No AI slop:** Remove gratuitous purple/blue gradients, floating filler geometry, stacked glass cards, and unmotivated hover/pulse animations.
- **Real interactions:** Every button, link, nav item, modal, and filter must work or be removed.
- **Accessibility:**
  - Maintain WCAG AA contrast (`>= 4.5:1` for body text).
  - Respect `prefers-reduced-motion: reduce` for GSAP, Framer Motion, and WebGL loops.
  - Provide keyboard navigation and non-WebGL static fallbacks for 3D heroes.
- **Responsive layout:** Verify desktop, tablet, and mobile viewports before finalizing.

## Mandatory Direct Template & Hero Rules

- **Use the template directly:** Open the matched template's real layout, CSS, motion, and components and swap in the user's actual business info — do NOT merely refer to it and rebuild a generic flat page.
- **Hero photo MUCH bigger:** Full-bleed or viewport-dominant visual (`90svh–100svh`), never a cramped side thumbnail.
- **Hero title BIGGER & heavy serif:** Monumental display scale (`clamp(4rem, 13vw, 13rem)`), heavy serif weight (`700–900`), tight tracking/leading.
- **Colour from the photo:** Derive background, ink, shadows, and accent tokens directly from the actual hero photograph.
- **Tuck title BEHIND the subject:** 3-layer stack (background plate → heavy serif headline → foreground masked/cutout subject).
- **Halftone of the photo:** Add a subtle tonal halftone texture derived from the photograph's luminance/color for editorial print depth.

## Zero Technical Leakage & Context-Aware Presentation

- **Technology powers the experience — it never becomes the experience:** Never expose `GLB`/`GLTF`/`FBX` filenames, asset IDs, file paths, component names, webhooks, API endpoints, internal service names, debug stats, library names, or `"Drag to orbit"` labels in customer-facing UI (unless building a genuine 3D configurator).
- **Context-aware visuals by industry:** Fashion → editorial photography & realistic clothing/fabric; Furniture → interiors & realistic materials; Architecture → convincing visualization; Automotive → cinematic vehicles; Flowers → natural floral/botanical compositions; Technology → product-focused visuals where appropriate.
- **Preserve existing websites:** When fixing technical leakage or debug visuals, remove the exposed details without redesigning the existing site, content, identity, or layout unless redesign is explicitly requested.

See [`../../documentation/mandatory-template-hero-3d-rules.md`](../../documentation/mandatory-template-hero-3d-rules.md) and [`../../references/anti-ai-slop.md`](../../references/anti-ai-slop.md) for detailed rules.
