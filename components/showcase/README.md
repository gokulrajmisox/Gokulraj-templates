# Showcase Animations (5 High-Craft Interactions)

Zero-dependency showcase interactions engineered for 60fps: GPU transforms, `IntersectionObserver` off-screen pausing, DPR capped at `1.5`, and static fallbacks under `prefers-reduced-motion: reduce`.

| Component | Pattern |
|---|---|
| `FloatingCardGallery` | Scattered cards drift into a rotating 3D ring, then settle into a tilted wall. |
| `UnderwaterRepel` | Lazy-init Canvas 2D concentric water-ripple overlay (static fallback on reduced-motion). |
| `PortfolioBinder` | Book cover opens (`rotateY`), pages turn cleanly, side tabs jump to case studies. |
| `ProjectWall3D` | Dark 3D thumbnail floor tilting and gliding with inertia lerp. |
| `CardCluster3D` | Rotating 3D card cluster swinging toward cursor movement. |

Live preview: [`../../previews/showcase.html`](../../previews/showcase.html).
