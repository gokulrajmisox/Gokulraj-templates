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
9. **Technical leakage in customer-facing UI:** Never expose `GLB`/`GLTF`/`FBX` labels, model filenames, asset IDs, file paths, component names, API endpoints, webhooks, internal service names, debug stats, library names, or `"Drag to orbit"` labels (unless genuinely building a 3D configurator). Keep implementation details strictly inside source code and developer documentation.
10. **Raw wireframes, debug 3D, or generic forced 3D viewers:** Never display untextured geometry, bounding boxes, wireframe placeholders, or forced 3D viewers on ordinary business websites. Abstract 3D behind realistic PBR materials, lighting, and context-aware presentation.

## Required Design Priorities

- **Invisible technology:** Technology powers the experience without becoming the experience (e.g., `"The Black Tuxedo"` / `"Discover the collection"`, never `"Black Tuxedo Jacket (GLB)"` / `"Drag to Orbit"`).
- **Context-aware presentation:** Match visuals to the actual industry — fashion shows editorial clothing/fabric, furniture shows interiors/materials, architecture shows convincing visualization, automotive shows cinematic vehicles, flowers show natural botanical compositions.
- **Typography:** Clear display/body pairing, disciplined line lengths (`60–75ch`), intentional tracking and leading.
- **Composition:** Strong grid alignment, editorial negative space, clear focal point per viewport.
- **Realism in 3D:** Proper HDR image-based lighting (`hdr-environments`), PBR materials, and realistic shadows.
- **Contextual motion:** GSAP / ScrollTrigger / Lenis / Framer Motion curves tuned to the brand personality.
- **Accessibility:** WCAG AA contrast (`>= 4.5:1`), `prefers-reduced-motion` fallbacks, keyboard focus states, and non-WebGL fallbacks.
