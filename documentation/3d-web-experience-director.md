# Reference Module: `3d-web-experience-director`

**Canonical skill:** [`../SKILL.md`](../SKILL.md) (Section 30)
**Companion implementation:** `Gokulraj-templates/components/3d-interactions/ScrollCameraRig.tsx`

> **The Golden Rule & Final Principle:**
> Stop treating 3D as a static object viewer. Scrolling should feel like directing a cinematic experience: the camera travels through real environments, lighting and shaders evolve, objects transform, and sections connect through meaningful motion.
> If removing the 3D makes the website's experience better, the 3D was implemented incorrectly.

---

## 0. Core Requirement: Cinematic 3D Storytelling vs. Prohibited Defaults

### Do NOT Default To:
- Mouse-controlled 360° model rotation or `OrbitControls` as the main interaction.
- Objects spinning continuously in the center of the screen (`autoRotate` turntables).
- Random floating shapes, wireframe primitives, or meaningless parallax.
- Static GLB previews presented as 3D web experiences (keep `SmartModelViewer` strictly inside internal catalog QC tools or genuine user-requested 3D configurators).
- Multiple competing WebGL contexts or forcing 3D into every section.

### Prioritize Instead:
1. **Scroll-driven camera journeys** through real environments.
2. **Cinematic camera choreography** — dolly, tracking, crane, perspective/FOV shifts, and smooth spline paths (`CatmullRomCurve3`).
3. **Product transformations** — exploded views, cutaways, and progressive assembly.
4. **Physics-based motion** — cloth, fluid, environmental particles, and rigid-body simulation (e.g., **Rapier**) when physically meaningful.
5. **Procedural WebGL environments** with realistic PBR materials, HDR/PMREM lighting, shadows, planar reflections, and atmosphere.
6. **Depth-based transitions** between distinct scenes and sections.
7. **Scroll-controlled GLSL shader deformation & material transitions.**
8. **Section-based 3D storytelling** with meaningful visual progression synchronized to typography and imagery.

### Reference Experiences (Extract Reusable Patterns — Never Blindly Copy)

| Reference | Extracted Architecture & Animation Pattern |
|---|---|
| Local: [`01-awwwards-clones/dioramas-main`](../01-awwwards-clones/dioramas-main) (`MIT`) | 20 full-page cinematic 3D worlds (`Three.js` + `postprocessing` + `N8AO` + `Rapier` + `GSAP` + `Lenis`): studio softbox PMREM environments, planar reflections, raymarched volumetric spotlights, GPU-baked fBm textures, `renderer.compile()` pre-warm, occlusion pause. |
| [`tsogjavklann/awwwards-3d`](https://github.com/tsogjavklann/awwwards-3d) | Frame-rate-independent `damp()` loop (banning raw `scrollY` snapping), `CatmullRomCurve3` walkthroughs, `MeshPhysicalMaterial` transmission/dispersion, mandatory `scene.environment` for metallic PBR, HDR composer pass ordering. |
| [`decriptcypher/scroll-storytelling`](https://github.com/decriptcypher/scroll-storytelling) | Single scroll progress scrubbing embedded GLB animation clips, exploded anatomical/architectural layers, GSAP CSS `mask-image` reveals, canvas frame sequences, and native `animation-timeline: view()`. |
| [`Grantmantek/threejs-scroll-scene`](https://github.com/Grantmantek/threejs-scroll-scene) | Deterministic ScrollTrigger Three.js camera path with `prefers-reduced-motion` static fallback and zero `OrbitControls` dependency. |
| [`IsmoiljonVahobjonov/orbital-portfolio`](https://github.com/IsmoiljonVahobjonov/orbital-portfolio) | Single persistent `<Canvas>` + single pixel-timed master GSAP timeline writing to a mutable bridge object read by R3F `useFrame` (zero React re-renders, deterministic on fast jumps, Lighthouse 100). |
| [`jawadhaider0024/jawad-portfolio-v2`](https://github.com/jawadhaider0024/jawad-portfolio-v2) | Fixed full-viewport R3F `<Canvas>` behind semantic HTML sections with decoupled data and scroll-reveal coordination *(never copy spinning wireframe primitives)*. |

---

## 1. Research Before Design (Mandatory Reddit Research)

Never invent 3D interactions purely from imagination. Research real-world implementations, community feedback, performance pitfalls, and official documentation first.

### Target Subreddits
`r/threejs`, `r/webgl`, `r/web_design`, `r/webdev`, `r/Frontend`, `r/creativecoding`, `r/GSAP`, `r/nextjs`, `r/reactjs`, `r/Design`, `r/userexperience`

### Standard Search Queries
- **Scroll-driven:** `site:reddit.com/r/threejs scroll driven website camera animation`, `site:reddit.com/r/GSAP ScrollTrigger smooth scroll 3D`, `site:reddit.com/r/web_design immersive scrolling website UX`
- **Camera choreography:** `site:reddit.com/r/threejs camera path scroll animation`, `site:reddit.com/r/threejs camera spline animation`, `site:reddit.com/r/threejs cinematic camera transitions`
- **3D performance:** `site:reddit.com/r/threejs mobile WebGL performance optimization`, `site:reddit.com/r/threejs GLB optimization texture memory`, `site:reddit.com/r/threejs WebGL memory leaks`
- **Visual quality:** `site:reddit.com/r/threejs realistic PBR materials website`, `site:reddit.com/r/threejs procedural textures shaders`, `site:reddit.com/r/creativecoding cinematic WebGL website`
- **UX & accessibility:** `site:reddit.com/r/web_design scrolljacking UX problems`, `site:reddit.com/r/webdev 3D website mobile usability`, `site:reddit.com/r/userexperience parallax accessibility`

### Research Procedure
1. Run multiple query variations across Reddit and official docs.
2. Read original posts and detailed comment threads (not just snippets).
3. Compare positive and negative real-world reports.
4. Cross-check every recommendation against official Three.js / R3F / GSAP documentation.
5. Inspect real GitHub implementations and demos.
6. Record findings in the Research Catalogue below. Treat Reddit posts as practical field experience, never blind dogma.

### Verified Reddit Research Catalogue (Initial Entries)

| Technique | Source Discussion | Community Feedback & Trade-offs | Technical Recommendation |
|---|---|---|---|
| **Single WebGL canvas behind plain HTML + GSAP ScrollTrigger** | [`r/threejs`: "How do you guys create those insanely creative..."](https://www.reddit.com/r/threejs/comments/1y7qp5j/how_do_you_guys_create_those_insanely_creative/) | Timing & storyboarding sell the feel more than complex shaders. Easy for mobile if DPR is capped. | Keep one canvas behind semantic HTML; cap `dpr` at `1.5`; storyboard in seconds before coding. |
| **Shared renderer vs multiple canvases (WebGL context limit)** | [`r/threejs`: "Portfolio with 3D heads..."](https://www.reddit.com/r/threejs/comments/1xqbhkv/portfolio_with_3d_heads_in_threejs_how_i_kept_it/) | Chrome caps live WebGL contexts (~16), killing oldest contexts with `context lost`. `prefers-reduced-motion` can skip Three.js entirely with a static AVIF/poster! | Use **one canvas** (or scissor/viewport sharing) + lazy `IntersectionObserver`; show static poster under `prefers-reduced-motion`. |
| **`CatmullRomCurve3` scroll path + averaged look-ahead** | [`r/threejs`: "2,199 miles of Route 66"](https://www.reddit.com/r/threejs/comments/1w67wxg/i_built_a_scrolldriven_3d_drive_of_all_2199_miles/) | Single-point look-ahead whips on tight corners; hard turn-rate caps jitter. Funneling wheel/touch/keys into one scalar `scrollY` stops camera fighting. | Sample 3–4 points ahead, average them, and ease smoothly. One unified scroll scalar drives camera progress. |
| **Baked lightmaps + 6px click-vs-drag guard + mobile downgrade** | [`r/threejs`: "3D gallery where you walk on water"](https://www.reddit.com/r/threejs/comments/1yeh7f2/i_made_a_3d_gallery_where_you_walk_on_water/) | Baked lightmaps look photorealistic on phones. Users accidentally click items while dragging unless guarded. | Guard interactive clicks with `< 6px` pointer travel; disable AO/DOF/bloom & dynamic reflections on mobile. |
| **Debug spline visualization** | [`r/threejs`: "Camera path with ScrollControls"](https://www.reddit.com/r/threejs/comments/srnoey/how_to_create_a_camera_path_with_scrollcontrols/) | Hard to tune invisible camera curves blindly. | Render temporary `<Tube>` helpers for position and `lookAt` paths in dev mode only. |
| **Lighting-first PBR realism order** | [`r/threejs`: "Hyper-realistic 3D scenes workflow"](https://www.reddit.com/r/threejs/comments/1yfzmrv/my_full_workflow_for_generating_hyperrealistic_3d/) | Order matters: lighting first → materials → emissive → atmosphere → post-processing. | Calibrate physically accurate shadows and PBR roughness before adding subtle post-processing. |
| **Scrolljacking vs Parallax UX** | [`r/web_design`: "Scroll-jacking with sections..."](https://www.reddit.com/r/web_design/comments/uw8qo1/scrolljacking_with_sections_that_span_the_whole/), [`"Created this 3d website"`](https://www.reddit.com/r/web_design/comments/16fciqy/created_this_3d_website/) | Overriding scroll wheel speed or forcing landscape mode on mobile causes immediate bounce. | Preserve native scroll physics, keep viewport sections reachable, never force device orientation. |

---

## 2. Scroll-Driven Storytelling (20 Reusable Techniques)

1. Scroll-driven camera movement
2. Camera waypoint transitions
3. Camera spline paths (`CatmullRomCurve3`)
4. Object rotation tied to scroll progress
5. Object scaling & transformation
6. 3D model assembly & disassembly
7. Exploded product views
8. Material transitions
9. Environment transformations
10. Section-based camera transitions
11. Depth-based parallax
12. Scroll-controlled shader transitions
13. Image-to-3D transitions
14. Object morphing
15. Horizontal scroll galleries
16. Sticky 3D storytelling sections
17. Cinematic scene transitions
18. Scroll-triggered particle systems
19. Section-based lighting changes
20. Scroll-controlled animation timelines

**Recommended stack:** WebGL, [Three.js](https://threejs.org/), [React Three Fiber](https://github.com/pmndrs/react-three-fiber), GLSL shaders, GSAP + [ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/), [Lenis](https://github.com/darkroomengineering/lenis), and **Rapier** (`@dimforge/rapier3d-compat` / `@react-three/rapier`) when physical simulation is genuinely meaningful. Prefer procedural geometry and shaders wherever appropriate; use optimized external `.glb` models only when they genuinely improve the result.

**Non-negotiable scroll rules:**
- Pin the 3D scene when appropriate while typography and content move around it; release pinned sections naturally and keep normal browser scrolling functional (no aggressive scroll hijacking).
- Drive camera waypoints, object transformations, lighting, shaders, and atmosphere from a **single master scrubbed GSAP timeline** writing to a plain mutable state object, read and smoothly damped (`damp()`) in the render loop — zero React re-renders and zero 1px scroll snapping.
- Support forward AND reverse scrolling symmetrically; make state deterministic on fast scroll jumps or anchor navigation.
- Coordinate typography, imagery, and 3D motion; eliminate abrupt camera jumps and disconnected animations.
- Never hide essential content behind animation completion; provide direct section nav shortcuts.

### Camera Choreography Contract
Every camera move MUST specify: starting position, destination position, `lookAt` target, FOV/focal length, scroll range or duration, easing, composition framing, depth relationship, and storytelling purpose.

---

## 3. Section-by-Section Storyboard Template

Adapt to the real website content (Rule #0 — never replace real copy):

- **01 Hero:** Establish brand, primary 3D subject, crisp headline + CTA, subtle cursor reaction.
- **02 Introduction:** Slow camera push-in, core message, lighting/atmosphere setup.
- **03 Features:** Dolly/track/crane camera to reveal key 3D transformations, exploded views, or shader states synchronized with readable HTML copy.
- **04 Product / Services:** Focused composition, progressive assembly or contextual hotspot inspection, direct nav links (never a generic `OrbitControls` spin box).
- **05 Portfolio / Showcase:** Interactive 3D gallery or reveal transitions; real standard links preserved.
- **06 Final CTA:** Stable resting camera composition, reduced motion, unmistakable CTA.

---

## 4. 3D Art Direction & Materials

Prioritize PBR workflows (`albedo`, `normal`, `roughness`, `metallic`, `displacement`, `alpha` masks), decal projection, procedural textures, texture splatting, surface imperfections, tile color variation, peeling paint, subsurface scattering, selective emissive, caustics, planar reflections, atmospheric scattering, soft shadows, and studio IBL.

Ban: excessive bloom, random floating particles/primitives, generic glassmorphism, excessive post-processing, or unlit plastic materials.

---

## 5. Interaction Design & DOM↔3D Synchronization

- **Cursor:** magnetic attraction, contextual labels, subtle damped camera/light parallax nudge, hotspots, and click feedback (with `< 6px` pointer-travel guard). Do **NOT** default to `OrbitControls` or 360° drag-to-rotate as the primary interaction unless the site is genuinely a dedicated 3D configurator.
- **Objects:** scroll-driven camera journeys, progressive assembly/exploded views, shader/material transitions, meaningful physics/cloth/particle reactions, hover/click inspection, touch support, and keyboard-accessible HTML alternatives.
- **DOM sync:** product titles, feature copy, timeline progress, active nav links, and CTAs live in accessible HTML coordinated with the persistent WebGL canvas — never trap critical text inside WebGL.

---

## 6. Mobile 3D Strategy

- **Desktop:** full PBR detail, spline camera paths, mouse parallax, hover states, tier-gated shaders.
- **Mobile:** reduced geometry/texture resolution, shorter scroll sequences, touch interaction (no hover-only controls), simplified camera path, minimal sticky sections, native scroll preserved.
- **Gyroscope:** strictly optional enhancement with explicit permission — never required for navigation.

---

## 7. Performance Engineering & Quality Tiers

Follow [Three.js resource cleanup](https://threejs.org/manual/en/cleanup.html).

Mandatory: lazy-load scenes, load models on demand, compressed GLB (Draco/Meshopt + KTX2), instancing for repeats, LOD, explicit disposal of geometries/materials/textures, zero React `setState` inside `useFrame`, single render loop, pause when hidden/off-screen.

| Tier | Target Hardware | DPR Cap | Post-FX / Shadows / Reflections |
|---|---|---|---|
| **HIGH** | Discrete / strong desktop GPU | `2.0` | Soft shadows, IBL, selective subtle post-FX |
| **MEDIUM** | Mainstream laptop / modern phone | `1.5` | Soft/contact shadows, baked lighting, zero heavy DOF/bloom |
| **LOW** | Entry-level phone / constrained GPU | `1.0` | Baked/ambient lighting, simplified camera, or static AVIF/WebP poster |

---

## 8. Accessibility, Motion Quality & Testing Matrix

- **Accessibility:** `prefers-reduced-motion` static/reduced experience, full keyboard navigation, readable contrast, content accessible without WebGL, non-blocking loading & error states, static fallback on WebGL failure.
- **Motion quality:** smooth acceleration/deceleration, weight, inertia, follow-through, anticipation, stagger, spatial continuity, interruptibility, reversibility. Avoid mechanical linear transitions, constant pointless spinning, camera teleportation, and overlapping timelines.
- **Testing matrix:** Chrome, Firefox, Safari, Android Chrome, iOS Safari, touch devices, varied screen sizes & GPU tiers. Verify forward/reverse/fast/trackpad/wheel/touch scroll, resize, orientation change, back/forward nav, reloads, deep links, reduced motion, WebGL loss, slow network, FPS, memory, LCP, bundle size, and zero CLS.

---

## 9. 3-Phase Implementation Workflow

1. **Before coding:** Inspect existing site → preserve content/identity → research industry & Reddit → select template/components/3D lib/GLB assets → create storyboard, camera path & mobile/perf tier plan.
2. **During development:** Core DOM layout first → 3D scene → scroll progress hookup → camera choreography → lighting & materials → DOM↔3D sync → mobile adaptation → loading/error/static fallbacks → optimize.
3. **After development:** Verify interactions, forward & reverse scroll, mobile, reduced motion, WebGL disposal, perf metrics, and production build.
