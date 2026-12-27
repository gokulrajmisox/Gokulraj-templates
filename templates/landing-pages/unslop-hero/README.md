# Unslop Hero Template (`templates/landing-pages/unslop-hero/`)

Reference hero implementation demonstrating all **11 steps of the Hero Unslop Sequence** from [`frontend-craft-director` Section 36](https://github.com/gokulrajmisox/frontend-craft-director/blob/main/references/named-design-motion-rules.md).

Live preview: [`../../../previews/unslop-hero.html`](../../../previews/unslop-hero.html)

## Demonstrated Traits (11 / 11)

1. No decorative eyebrow above the headline.
2. Decluttered copy — headline, one concise sentence, one primary CTA.
3. Distinctive brand-matched display typeface (`Fraunces` with editorial serif fallback stack).
4. Controlled **4-size type scale** (`--uh-size-display`, `--uh-size-body`, `--uh-size-ui`, `--uh-size-meta`).
5. Full-bleed photography (`96svh`, `object-fit: cover`).
6. Spread editorial composition — headline anchored bottom-left, supporting copy + CTA bottom-right.
7. Simple header — brand wordmark, 3 essential links, one action.
8. Optional short preloader (`enablePreloader`, `<=650ms`, skipped under `prefers-reduced-motion`).
9. Eased text reveal starting at `scale(0.95) + opacity: 0` with `0.07s` stagger.
10. Optional media switch (`scenes` prop) fading cleanly between curated scenes without layout jump.
11. Separate mobile recomposition (`@media (max-width: 768px)`) with `>=44px` tap targets and zero overflow.

## Usage

```tsx
import { UnslopHero } from "./templates/landing-pages/unslop-hero";

<UnslopHero
  brand="Kora Studio"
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
- Sample photography in `assets/` is optimized local studio imagery meant to be replaced with the target project's own photography.
- Hover transforms are scoped inside `@media (hover: hover) and (pointer: fine)` and animate child arrows instead of the button wrapper.
