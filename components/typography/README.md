# Typography & Text Motion (`components/typography/`)

Production React + TypeScript implementations of **Section 44 (Typography System, Micro-Typography & Kinetic Type Guardrails)** from [`frontend-craft-director`](https://github.com/gokulrajmisox/frontend-craft-director/blob/main/references/typography-system-rules.md).

## Components & Utilities

| Component | Section 44 Capability |
|---|---|
| `SingleTypefaceSystem` | Single-family optical/weight/tracking/3-level contrast hierarchy preset (`Inter`, SIL OFL-1.1). |
| `ContrastPairingPreset` | Multi-axis contrast pairings built strictly from license-verified SIL OFL-1.1 families (`Anton + Instrument Serif + Inter`, `Plus Jakarta Sans + IBM Plex Mono`, `Newsreader + Inter`). |
| `OversizedDisplay` | Single edge-to-edge fluid `clamp()` display lockup (`leading 1.02`, `-0.03em` tracking, `overflow-x: clip`). |
| `KineticTypeMoment` | Expressive-tier brand-eased word reveal legible at rest, single `aria-label`, instant under `prefers-reduced-motion`. |
| `ScrollReactiveMarquee` | Scroll-velocity-reactive horizontal band pausing on hover & `focus-within`, `aria-hidden` duplicates, static wrapped row under reduced motion. |
| `MicroTypography` | `ReservedBoldTab` (zero bold jitter), `TrimmedLabel` (`@supports (text-box: trim-both cap alphabetic)`), `OffsetLink` (`0.2em` offset), `SmallCapsAcronym` (`font-variant-caps: all-small-caps`), `MiddleTruncate`, `ClampedCardTitle`, `HyphenatedProse` (`lang` + `hyphens: auto`), and `FluidTypeScale`. |

## Recommended Verified Sources

React Bits (`SplitText`, `ScrambledText`, `DecryptedText`, `BlurText`, `ScrollReveal`, `CircularText`, `CountUp`), `components/micro-interactions/MicroInteractions.tsx`, `frontend-craft-director/references/typography-direction.md`, `frontend-craft-director/references/typography-system-rules.md`.

## Integration Standard

- Preserve the host website identity and content.
- Install only the smallest required dependency set.
- Enforce keyboard navigation, visible `:focus-visible` rings, responsive recomposition, and `prefers-reduced-motion`.
- **Live Preview:** Open `previews/typography.html` to test all presets, kinetic replay, scroll-reactive marquee pause, and micro-typography utilities at desktop and `375px` mobile widths.
