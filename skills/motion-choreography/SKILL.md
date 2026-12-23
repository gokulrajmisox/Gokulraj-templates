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
