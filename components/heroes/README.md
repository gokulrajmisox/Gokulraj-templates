# Hero Archetype Collection (`components/heroes/`)

Production React + TypeScript implementations of **Section 43 (Hero Pages Architecture & Archetype Taxonomy)** from [`frontend-craft-director`](https://github.com/gokulrajmisox/frontend-craft-director/blob/main/references/hero-pages-rules.md), composing [`PremiumButton`](../buttons/GokulrajButtons.tsx) directly.

## 13 Hero Archetypes

| Component | Best Page Job |
|---|---|
| `CenteredMinimal` | Focused SaaS, single sharp proposition, launch |
| `SplitInterleaved` | Product proof bridged directly inside headline lines |
| `FullBleedCover` | Magazine-cover HDR photography for hardware, editorial, brand |
| `CinematicProduct` | Studio-lit dark product showcase with real spec strip |
| `GalleryRow` | Portfolio proof strip (1 eager LCP frame + lazy siblings) |
| `OrbitHero` | Agency/clinic/ecosystem capabilities (collapses cleanly on mobile/reduced-motion) |
| `BentoHero` | Multi-feature overview where every tile earns its place |
| `InterfaceProduct` | SaaS/developer tool with real UI frame |
| `Masthead` | Ruled editorial publication/fashion masthead + lead frame |
| `Wordmark` | Monumental display wordmark paired with required qualifying subhead |
| `InlineMediaHeadline` | Editorial headline weaving real thumbnails between phrases |
| `FormLedLead` | Above-the-fold `<form onSubmit>` with **exact 3 objection bullets** & `>=16px` inputs |
| `CommerceProductHero` | Flagship single-SKU hero with price, variant swatches & Add to Cart |

## Integration Standard
- **Template-First & Zero Repetition:** Choose the archetype by page job — never default to one hero style across unrelated websites.
- **HDR Images by Default:** Supply your own `media` props first; when omitted, components fall back to verified Pexels HDR photography (`w=2400`) with explicit `width`/`height` and `fetchPriority="high"` on the single LCP asset.
- **Responsive & Accessible:** `min-height: 100svh`, `overflow-x: clip`, `375px` mobile recomposition, `>= 44px` tap targets (`>= 48px` coarse pointer), `>= 16px` inputs, and static `prefers-reduced-motion: reduce` fallbacks.
- **Live Preview:** Open `previews/heroes.html` to switch across all 13 archetypes interactively on desktop and `375px` mobile viewports.
