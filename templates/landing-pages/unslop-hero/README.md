# Unslop Hero Template (`templates/landing-pages/unslop-hero/`)

> **Scope Warning — 1 of 275 Reference Templates (NOT the Default Hero for Every Site):**
> This component demonstrates **one** hero archetype (a Rejouice-style `100svh` full-bleed poster with optional multi-scene switcher). **Do NOT stamp this hero or its 2–3 image rotating background switcher onto every website.** Always query `registry/templates-index.json` via `node scripts/search-registry.mjs` across all **275 templates** (`01-awwwards-clones/` through `07-new-batch/`) and adopt the hero architecture that genuinely matches the brand (single decisive image, typographic + hover-reveal rows, editorial magazine grid, 3D/WebGL stage, SaaS canvas, architectural minimal, etc.). See [`documentation/mandatory-template-hero-3d-rules.md §4`](../../../documentation/mandatory-template-hero-3d-rules.md).

Reference hero implementation demonstrating an **authentic Awwwards `100svh` full-bleed poster hero** adapted directly from [`01-awwwards-clones/rejouice-agency`](../../../01-awwwards-clones/rejouice-agency/) and paired with [`components/navigation/FullScreenNav`](../../../components/navigation/FullScreenNav.tsx) while satisfying all **11 steps of the Hero Unslop Sequence** from [`frontend-craft-director` Section 36](https://github.com/gokulrajmisox/frontend-craft-director/blob/main/references/named-design-motion-rules.md).

Live preview: [`../../../previews/unslop-hero.html`](../../../previews/unslop-hero.html)

## Architecture (Zero SaaS Split-Box Slop)

1. **No generic 2-column SaaS split-box / rounded photo card:** Photography runs full-bleed edge-to-edge (`100svh`, `object-fit: cover`) with zero paragraphs or stacked pills colliding over the subject.
2. **Colossal bottom letter-by-letter display wordmark:** `clamp(4rem, 19vw, 19.5rem)` (`--uh-size-wordmark`) revealed character-by-character with staggered `55ms` eased rises.
3. **Floating minimal Awwwards header + `FullScreenNav`:** Brand wordmark, one primary action, and a keyboard-accessible full-screen menu (`aria-expanded`, `aria-controls`, Esc-to-close + focus return).
4. **Optional right-edge minimal scene rail:** Only pass multiple `scenes` when the user or brand explicitly wants scene switching; pass a single-item `scenes` array for a clean single-photo hero.
5. **Immediate `#txt-wrapper` editorial manifesto band below the fold:** Pairs `sloganLeft` / `sloganRight` metadata, a large display statement (`--uh-size-statement`), and one crisp arrow-reveal CTA (`:active` `scale(0.97)`).
6. **Controlled 4-size type scale & 8-pt spacing grid:** `--uh-size-wordmark`, `--uh-size-statement`, `--uh-size-body`, `--uh-size-meta`.
7. **Optional short preloader (`<=900ms`):** Automatically skipped under `prefers-reduced-motion: reduce`.
8. **Separate mobile recomposition (`@media (max-width: 720px)`):** Adjusted focal framing, `>=44px` tap targets, and zero horizontal overflow at `375px`.

## Usage

```tsx
import { UnslopHero } from "./templates/landing-pages/unslop-hero";

<UnslopHero
  brand="Kora Studio"
  wordmark="kora"
  sloganLeft="Editorial Ceramics"
  sloganRight="Kyoto · Lisbon"
  headline="Earth shaped for quiet rooms."
  supportingCopy="Small-batch stoneware thrown by hand and fired slowly in coastal clay."
  ctaLabel="View works"
  ctaHref="#works"
  headerActionLabel="Inquire"
  headerActionHref="#contact"
  links={[
    { label: "Works", href: "#works" },
    { label: "Process", href: "#process" },
    { label: "Journal", href: "#journal" },
  ]}
  scenes={[
    { id: "daylight", label: "Daylight", src: "./assets/scene-daylight.jpg", alt: "Warm daylight studio ceramics" },
    { id: "kiln", label: "Evening", src: "./assets/scene-kiln.jpg", alt: "Textured vessel in low studio light" },
  ]}
/>
```

## Notes

- Zero runtime dependencies beyond `react`.
- Sample photography in `assets/` is optimized local studio imagery meant to be replaced with the target project's own photography (or HDR `>=2400px` real web photography per FCD Section 37).
- Hover transforms are scoped inside `@media (hover: hover) and (pointer: fine)` and animate child arrows instead of the button wrapper.
