---
name: threejs-asset-reuse
description: Direct cinematic scroll-driven 3D storytelling, procedural WebGL/GLSL/Rapier environments, and verified GLB/HDR/shader reuse in Gokulraj Templates using Three.js, React Three Fiber, GSAP ScrollTrigger, and Lenis. Governed by frontend-craft-director.
---

# Cinematic 3D Direction, Storytelling & Verified Asset Reuse

**Governing standard:** [frontend-craft-director](https://github.com/gokulrajmisox/frontend-craft-director)

> **Final principle:** Scrolling should feel like directing a cinematic experience. The camera travels through real environments, lighting and shaders evolve, objects transform, and sections connect through meaningful motion.

---

## 1. Core Requirement: Cinematic 3D Storytelling (No Static Object Viewers)

Stop treating 3D as a static object viewer.

### Explicitly Prohibited Defaults
- **NEVER** default to mouse-controlled 360° model rotation.
- **NEVER** use `OrbitControls` as the main interaction on a brand/marketing/editorial website.
- **NEVER** leave objects spinning continuously in the center of the screen (`autoRotate` turntables).
- **NEVER** drop random floating primitives/shapes or meaningless parallax into a scene.
- **NEVER** present a static GLB preview box as a 3D web experience.
- **NEVER** ship unfinished geometry, raw wireframes, untextured meshes, or bounding boxes.
- **NEVER** force 3D into every section or create multiple unnecessary WebGL contexts.

*(Note: `SmartModelViewer` with `OrbitControls` in `components/model-viewer/` is strictly for internal asset QC inside `AssetVaultBrowser` or genuine user-requested 3D configurators — NEVER a customer-facing website pattern.)*

### Required Cinematic 3D Priorities
1. **Scroll-driven camera journeys** travelling through real, art-directed environments.
2. **Cinematic camera language** — dolly, tracking, crane, perspective/FOV shifts, and smooth spline paths (`CatmullRomCurve3` with averaged look-ahead so corners never whip).
3. **Product transformations** — exploded views, cutaways, and progressive assembly synchronized to copy.
4. **Meaningful physical motion** — physics-based cloth, fluid, environmental particles, and rigid-body simulation (e.g., **Rapier** / `@dimforge/rapier3d-compat` / `@react-three/rapier`) when physical simulation communicates something real.
5. **Procedural WebGL environments** — calibrated PBR materials (`albedo`, `normal`, `roughness`, `metallic`), HDR/PMREM IBL (never set `metalness > 0` without `scene.environment`), soft shadows, planar reflections, volumetric light, and atmospheric depth.
6. **Depth-based transitions** moving seamlessly between distinct scenes and sections.
7. **Scroll-controlled GLSL shader deformation & material transitions** (noise displacement, fresnel, transmission/dispersion, surface state morphing).
8. **Section-based 3D storytelling** where every camera waypoint, transform, and lighting cue serves the narrative of the website's subject.

---

## 2. Technology, Architecture & Performance Rules

- **Primary stack:** WebGL, **Three.js**, **React Three Fiber (R3F)**, **GLSL**, **GSAP ScrollTrigger**, and **Lenis**; add **Rapier** when physical simulation is genuinely meaningful.
- **Procedural first, external assets when justified:** Use procedural geometry, GPU-baked textures, and GLSL shaders wherever appropriate. Load optimized external `.glb` / `.hdr` assets only when they genuinely elevate realism or brand specificity.
- **One persistent WebGL scene:** Mount **one** persistent `<Canvas>` / WebGL context behind semantic HTML where practical (use `<View.Port>` / scissor regions if multi-region framing is needed), compile shaders ahead of reveal (`renderer.compile()`), pause rendering when hidden/occluded, and dispose geometries/materials/textures on unmount.
- **Zero React re-renders during scroll:** Drive a single plain mutable state object from a master GSAP ScrollTrigger timeline and read + exponentially damp (`damp(cur, target, lambda, dt)`) inside `useFrame` / `tick()` — never call React `setState` on scroll and never assign raw `scrollY` directly to mesh transforms.
- **Responsive & accessible:** Cap DPR by device tier (`HIGH <= 2`, `MEDIUM <= 1.5`, `LOW <= 1`), simplify geometry/post-FX or swap to a crisp static editorial visual on constrained mobile GPUs, and always honor `prefers-reduced-motion` and non-WebGL fallbacks.

---

## 3. Reference Experiences & Extracted Reusable Patterns

Study these real implementations for architecture and motion craft — **never blindly copy them**; adapt the underlying pattern to the website's own subject:

| Reference | Reusable Pattern to Extract | What NOT to Copy Blindly |
|---|---|---|
| Local template: [`01-awwwards-clones/dioramas-main`](../../01-awwwards-clones/dioramas-main) (`MIT`) | 20 full-page scroll-choreographed 3D worlds (`Three.js` + `postprocessing` + `N8AO` + `Rapier` + `GSAP`/`Lenis`): PMREM studio softboxes, planar reflections, raymarched volumetric spots, GPU-baked procedural fBm textures, `renderer.compile()` pre-warm, and `engine.paused` occlusion gating. | Do not copy all 20 worlds or all 91 GLBs — adopt only the specific engine module or pattern needed (Rule #0B). |
| [`tsogjavklann/awwwards-3d`](https://github.com/tsogjavklann/awwwards-3d) | Frame-rate-independent `damp()` loop (zero snap-from-`scrollY`), `CatmullRomCurve3` interior walkthroughs, `MeshPhysicalMaterial` transmission + dispersion, mandatory `RoomEnvironment`/HDRI before `metalness > 0`, canonical HDR `EffectComposer` pass order. | Do not ship standalone demo orbs/coins out of context. |
| [`decriptcypher/scroll-storytelling`](https://github.com/decriptcypher/scroll-storytelling) | Unified scroll progress scrubbing embedded GLB `AnimationMixer` clips, exploded SVG/3D anatomical layers, GSAP CSS `mask-image` reveals, canvas frame sequences, and native CSS `animation-timeline: view()`. | Do not mix unrelated experiments onto one production page. |
| [`Grantmantek/threejs-scroll-scene`](https://github.com/Grantmantek/threejs-scroll-scene) | Deterministic Three.js camera path linked to GSAP ScrollTrigger with clean `prefers-reduced-motion` static fallback and zero `OrbitControls` crutches. | Do not leave placeholder geometry without subject art direction. |
| [`IsmoiljonVahobjonov/orbital-portfolio`](https://github.com/IsmoiljonVahobjonov/orbital-portfolio) | Single `<Canvas>` + single pixel-timed master GSAP timeline writing to mutable `view` state read by R3F `useFrame` (zero re-renders, deterministic on fast anchor/`End` jumps, Lighthouse 100, meshopt + 1k WebP GLB). | Do not reuse the watch narrative or generic spinning orbit for unrelated brands. |
| [`jawadhaider0024/jawad-portfolio-v2`](https://github.com/jawadhaider0024/jawad-portfolio-v2) | Fixed full-viewport R3F `<Canvas>` behind semantic HTML sections with decoupled content data and reusable scroll-reveal synchronization. | Do **NOT** copy spinning wireframe icosahedra or generic floating starfields. |

---

## 4. Discovering & Reusing Existing Assets

Before authoring new external models or shaders, query the local registries:

```bash
node scripts/search-registry.mjs --assets models-3d --query "<subject>" --limit 10
node scripts/search-registry.mjs --assets hdr-environments --limit 10
node scripts/search-registry.mjs --assets shaders --query "<effect>" --limit 10
node scripts/search-registry.mjs --stack three,gsap,lenis --limit 10
node scripts/search-registry.mjs --stack r3f,drei --limit 10
```

1. Prefer `.glb` (Meshopt/Draco + WebP/KTX2) over uncompressed `.gltf` + `.bin`.
2. Check `registry/duplicates.json` and `licenseStatus` before reusing or redistributing any model or shader.
3. Reuse calibrated `<Environment>`, `PMREMGenerator`, `useGLTF`, and `ScrollCameraRig` patterns instead of re-inventing loader boilerplate.

---

## 5. Customer-Facing Presentation & Zero Technical Leakage

- **Never leak implementation details into visible UI:** Do NOT show `.glb`/`.gltf`/`.fbx`, filenames, asset IDs, component names, debug stats, library names (`Three.js`, `React Three Fiber`), or `"Drag to orbit"` labels on customer-facing business websites.
- **Abstract 3D naturally:** Present realistic PBR materials, textures, lighting, and atmosphere — never wireframes, untextured geometry, bounding boxes, or dev spline tubes in production.
- **Example copy:** Use `"The Black Tuxedo"` / `"Discover the collection"` / `"Explore the craft"` — NEVER `"Black Tuxedo Jacket (GLB)"` / `"Drag to Orbit"`.

---

## 6. Quality Audit & Visual Verification Gate (Mandatory)

*Golden rule: **No wireframe junk. No unfinished geometry. No untextured placeholders. Only clean, realistic, production-ready 3D assets.***

1. **Verified-only AI selection:** AI agents MUST ONLY auto-select models from `catalog/assets.json` where `visualAuditStatus === "verified"` (enforced by `scripts/fetch-resource.mjs`; unverified remote vault entries require explicit `--allow-unverified` for manual audit only).
2. **Quality over quantity:** Never retain wireframe-only, untextured, missing-UV/normal, low-poly primitive, unit-test fixture, broken, duplicate, or visually distorted models.
3. **Mandatory real-time visual render before acceptance:** Every new asset MUST be rendered in a real-time PBR renderer (Three.js + IBL + tone mapping) and visually inspected for silhouette, proportions, UV mapping, textures, roughness/metallic shading, and scale before setting `visualAuditStatus: "verified"`.
4. **Verify optimization fidelity:** Only ship `lite` / `standard` / `ultra` variants that preserve visual quality (drop a degraded variant rather than shipping mesh/UV artifacts).
5. **Honest metadata only:** Never invent model counts, quality scores, verification results, collision geometry, mass, or physics metadata when the source asset does not provide them.
