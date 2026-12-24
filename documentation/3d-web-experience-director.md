# Reference Module: `3d-web-experience-director`

**Canonical skill:** [`../SKILL.md`](../SKILL.md) (Section 30)
**Companion implementation:** `Gokulraj-templates/components/3d-interactions/ScrollCameraRig.tsx`

> **The Golden Rule:**
> If removing the 3D makes the website's experience better, the 3D was implemented incorrectly.
> If the 3D makes the content more understandable, memorable, or engaging without harming usability, it belongs.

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

**Recommended stack:** GSAP + [ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/), [Three.js](https://threejs.org/), [React Three Fiber](https://github.com/pmndrs/react-three-fiber), Drei, Motion (DOM), and [Lenis](https://github.com/darkroomengineering/lenis) only when smooth scrolling genuinely improves feel.

**Non-negotiable scroll rules:**
- Keep normal browser scrolling functional (no aggressive scroll hijacking).
- Support forward AND reverse scrolling symmetrically.
- Keep scroll distances reasonable; release pinned sections naturally.
- Never hide essential content behind animation completion; provide direct section nav shortcuts.
- Never fight the user's scroll input.

### Camera Choreography Contract
Every camera move MUST specify: starting position, destination position, `lookAt` target, FOV/focal length, scroll range or duration, easing, composition framing, depth relationship, and storytelling purpose.

---

## 3. Section-by-Section Storyboard Template

Adapt to the real website content (Rule #0 — never replace real copy):

- **01 Hero:** Establish brand, primary 3D subject, crisp headline + CTA, subtle cursor reaction.
- **02 Introduction:** Slow camera push-in, core message, lighting/atmosphere setup.
- **03 Features:** Rotate/reveal key 3D details synchronized with readable HTML copy.
- **04 Product / Services:** Focused composition, meaningful hover/click/exploded inspection, direct nav links.
- **05 Portfolio / Showcase:** Interactive 3D gallery or reveal transitions; real standard links preserved.
- **06 Final CTA:** Stable resting camera composition, reduced motion, unmistakable CTA.

---

## 4. 3D Art Direction & Materials

Prioritize PBR workflows (`albedo`, `normal`, `roughness`, `metallic`, `displacement`, `alpha` masks), decal projection, procedural textures, texture splatting, surface imperfections, tile color variation, peeling paint, subsurface scattering, selective emissive, caustics, planar reflections, atmospheric scattering, soft shadows, and studio IBL.

Ban: excessive bloom, random floating particles/primitives, generic glassmorphism, excessive post-processing, or unlit plastic materials.

---

## 5. Interaction Design & DOM↔3D Synchronization

- **Cursor:** magnetic attraction, contextual labels, object follow, hover camera nudge, drag-to-rotate, hotspots, click feedback (with `< 6px` drag-vs-click guard).
- **Objects:** hover to inspect, click to expand, drag to rotate, scroll to transform, touch support, and keyboard-accessible HTML alternatives.
- **DOM sync:** product titles, feature copy, timeline progress, active nav links, and CTAs live in accessible HTML above the canvas — never trap critical text inside WebGL.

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
