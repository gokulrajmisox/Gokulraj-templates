# Footer Module (`components/footers/`)

Seven intentional last-impression footer components governed by [`frontend-craft-director` Section 38.4](https://github.com/gokulrajmisox/frontend-craft-director/blob/main/references/commerce-craft-and-psychology.md#4-footer-module-7-intentional-last-impression-patterns).

## Components

1. **`HiddenDashboardFooter`** — Scrolling past the page reveals the live product UI beneath. Use ONLY when the product interface itself is the pitch.
2. **`IllustratedSceneFooter`** — Custom inline SVG architectural, botanical, or studio scene matched to the brand's niche.
3. **`ParticleLogoFooter`** — Cursor-reactive Canvas 2D particle wordmark on fine pointers with automatic crisp static wordmark fallback on touch and `prefers-reduced-motion`.
4. **`LiftUpWordmarkFooter`** — Simple upper footer card rises on scroll to expose a monumental brand wordmark underneath.
5. **`ZoomOutRevealFooter`** — Campaign photograph zooms out into frame on scroll, exposing brand wordmark and thin-padding dual CTAs.
6. **`WebGLCursorLightFooter`** — WebGL fragment shader illuminating sculpted grid tiles near the cursor (`DPR <= 2` cap, full GPU cleanup on unmount, automatic static fallback on mobile and reduced motion).
7. **`SelfOpeningMenuFooter`** — End-of-page menu opens automatically on intersection without ever trapping keyboard focus.

## Universal Accessibility & UX Contract

- Legal, privacy, and contact links remain reachable on every footer with `>=44px` tap targets.
- Zero hover dependency: every link and toggle works with keyboard and touch.
- Zero runtime dependencies beyond `react`.
