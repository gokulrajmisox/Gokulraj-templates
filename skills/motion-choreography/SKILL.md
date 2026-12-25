---
name: motion-choreography
description: Reuse verified GSAP, ScrollTrigger, Lenis, Locomotive Scroll, Framer Motion, and Barba.js motion implementations from Gokulraj Templates.
---

# Motion Choreography

131 templates in this collection include established animation libraries. Always inspect existing choreography before writing new animation boilerplate.

## Discovery Commands

```bash
node scripts/search-registry.mjs --stack gsap,lenis --limit 10
node scripts/search-registry.mjs --stack framer-motion --limit 10
node scripts/search-registry.mjs --stack barba --limit 10
```

## Implementation Rules

- Scope GSAP animations cleanly (`gsap.context()` / `useGSAP`) and kill ScrollTriggers on unmount.
- Animate compositor-friendly properties (`transform`, `opacity`, `clip-path`) instead of layout properties (`top`, `left`, `width`, `height`).
- Gate intensive scroll-scrubbed timelines and smooth scroll wrappers behind `prefers-reduced-motion: no-preference`.
- Avoid duplicating multiple smooth-scroll libraries (pick either Lenis or Locomotive Scroll, never both).
- **Section transitions for EVERY section:** No abrupt stacked boxes — connect every adjacent section with a scroll-linked, reversible transition (Animated Edges, Fullscreen Takeover, Seamless Blend, Typography Zoom, Expanding Panel, Push-Back Effect, or Shared Elements).
- **Contextual, abstracted 3D (never forced):** When a real domain-relevant `.glb` model genuinely improves the brand experience (`scripts/fetch-resource.mjs --model <id> --profile lite|standard|ultra`), render it with realistic PBR materials, textures, lighting, and scroll-linked/clip motion plus a static poster fallback for reduced motion or non-WebGL. Do NOT force 3D into every section, and never expose wireframes, debug visuals, `.glb` filenames, or `"Drag to orbit"` labels in customer-facing UI.

See [`../../documentation/mandatory-template-hero-3d-rules.md`](../../documentation/mandatory-template-hero-3d-rules.md).
