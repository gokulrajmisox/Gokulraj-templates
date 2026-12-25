---
name: motion-choreography
description: Direct cinematic scroll-driven 3D camera choreography, reversible section transitions, and GSAP ScrollTrigger + Lenis + Framer Motion + Barba.js orchestration in Gokulraj Templates. Governed by frontend-craft-director.
---

# Cinematic Motion & Scroll Choreography

**Governing standard:** [frontend-craft-director](https://github.com/gokulrajmisox/frontend-craft-director)

> **Final principle:** Scrolling should feel like directing a cinematic experience. Every important section transition has intentional, reversible motion that connects typography, imagery, and 3D environments into one continuous journey.

## Discovery Commands

```bash
node scripts/search-registry.mjs --stack gsap,lenis --limit 10
node scripts/search-registry.mjs --stack three,gsap,lenis --limit 10
node scripts/search-registry.mjs --stack framer-motion --limit 10
node scripts/search-registry.mjs --stack barba --limit 10
node scripts/search-registry.mjs --query "dioramas" --limit 20
```

## Scroll Behavior Rules (Mandatory)

1. **Pin 3D scenes intentionally while content moves around them:** Use a single persistent fixed/pinned WebGL canvas behind semantic HTML sections when building a continuous 3D narrative; release pinned sections cleanly so native scroll stays responsive.
2. **Connect scroll progress to the whole scene — not just Y-offset parallax:** Tie normalized scroll progress (`0..1`) to camera waypoints (dolly, tracking, crane, FOV, `CatmullRomCurve3` splines), object transformations (assembly, exploded views, GLB animation clips), lighting color/direction, GLSL shader uniforms, and environmental atmosphere.
3. **Reversible bidirectional scrolling:** Every scroll-scrubbed transition and 3D state change MUST reverse cleanly when scrolling backwards, and remain deterministic on fast scroll jumps, anchor links, or `End` key navigation.
4. **Smooth interpolation & zero-re-render 3D bridge:**
   - Use **one master scrubbed GSAP ScrollTrigger timeline** (time axis mapped to scroll pixels or normalized `[0..1]`) writing to a plain mutable state object, read and exponentially damped (`damp(current, target, lambda, dt)`) inside the 3D render loop.
   - **Never** assign raw `scrollY` directly to mesh transforms (causes stepped 1px snapping) and **never** call React `setState` inside `useFrame` or scroll handlers.
5. **Coordinate typography, images, and 3D motion:** Time display headline reveals, image masks/scales, and camera waypoints to the same section beats — avoid abrupt camera jumps, disconnected timelines, or constant pointless spinning.
6. **Section transitions between EVERY section (no abrupt stacked boxes):** Connect adjacent sections using intentional, reversible scroll-linked transitions (Animated Edges, Fullscreen Takeover, Seamless Blend, Typography Zoom, Expanding Panel, Push-Back Effect, or Shared Elements) without aggressive scroll hijacking.

## Engineering & Accessibility Rules

- Scope GSAP timelines cleanly (`gsap.context()` / `useGSAP`) and kill only component-owned `ScrollTrigger` instances on unmount (never nuke another mounted page's active ScrollTriggers during SPA transitions).
- Animate compositor-friendly properties (`transform`, `opacity`, `clip-path`) instead of layout properties (`top`, `left`, `width`, `height`).
- Pick **one** smooth-scroll engine (prefer **Lenis** driven by the GSAP ticker; never combine Lenis and Locomotive Scroll) and disable smooth scroll + heavy scrub motion under `prefers-reduced-motion: reduce`.
- Provide responsive mobile motion budgets (shorter scroll distances, native touch scroll preserved, static/simplified 3D fallback on low-tier devices).
- **No static 3D viewer crutches:** Never default to `OrbitControls`, 360° mouse turntables, continuous center-screen spinning, or random floating shapes; never expose wireframes, `.glb` filenames, or `"Drag to orbit"` labels in customer-facing UI.

## Reference Pattern Sources (Extract Patterns, Do Not Blindly Copy)

- Local: [`01-awwwards-clones/dioramas-main`](../../01-awwwards-clones/dioramas-main) (20 full-page Three.js + GSAP + Lenis + Rapier scroll worlds)
- [`orbital-portfolio`](https://github.com/IsmoiljonVahobjonov/orbital-portfolio) (single master pixel-timed GSAP timeline → mutable state → damped R3F camera rig)
- [`awwwards-3d`](https://github.com/tsogjavklann/awwwards-3d) (`damp()` lerp architecture, spline camera walkthroughs, anti-snap rules)
- [`scroll-storytelling`](https://github.com/decriptcypher/scroll-storytelling) (scroll-scrubbed GLB clips, CSS `mask-image` reveals, canvas frame sequences, exploded layers)
- [`threejs-scroll-scene`](https://github.com/Grantmantek/threejs-scroll-scene) (ScrollTrigger camera path + reduced-motion fallback)
- [`jawad-portfolio-v2`](https://github.com/jawadhaider0024/jawad-portfolio-v2) (fixed persistent R3F canvas synchronized with semantic HTML scroll reveals)

See [`../../documentation/3d-web-experience-director.md`](../../documentation/3d-web-experience-director.md) and [`../../documentation/mandatory-template-hero-3d-rules.md`](../../documentation/mandatory-template-hero-3d-rules.md).
