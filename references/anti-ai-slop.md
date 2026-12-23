# Anti-AI-Slop Design Rules

These rules are mandatory for every template adapted or generated using **Gokulraj Templates**.

## Prohibited Patterns

1. **Generic AI gradients:** No default purple/indigo/cyan radial glow backgrounds unless explicitly requested by the brand.
2. **Random floating 3D shapes:** Every 3D mesh, sphere, torus, or particle field must serve a product showcase, spatial narrative, or interactive purpose.
3. **Meaningless glassmorphism:** Do not wrap every card and section in `backdrop-blur` translucent borders.
4. **Uniform dashboard cards everywhere:** Marketing and editorial pages should use varied rhythm, asymmetry, typography scale, and whitespace—not grids of identical rounded boxes.
5. **Unnecessary animations:** Every transition must communicate hierarchy, spatial continuity, or user feedback.
6. **Stock replacement over existing assets:** Check `registry/assets.json` before reaching for generic stock imagery or placeholder geometry.
7. **Rewriting existing components:** Reuse indexed component libraries and shader demos instead of regenerating them from scratch.
8. **Fake interactions:** Never ship dead buttons, broken links, or decorative toggles that do nothing.

## Required Design Priorities

- **Typography:** Clear display/body pairing, disciplined line lengths (`60–75ch`), intentional tracking and leading.
- **Composition:** Strong grid alignment, editorial negative space, clear focal point per viewport.
- **Realism in 3D:** Proper HDR image-based lighting (`hdr-environments`), PBR materials, and realistic shadows.
- **Contextual motion:** GSAP / ScrollTrigger / Lenis / Framer Motion curves tuned to the brand personality.
- **Accessibility:** WCAG AA contrast (`>= 4.5:1`), `prefers-reduced-motion` fallbacks, keyboard focus states, and non-WebGL fallbacks.
