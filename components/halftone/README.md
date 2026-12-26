# Global Halftone Rendering System

Authentic, pixel-level halftone printing rendered directly from source image pixels via **WebGL GLSL fragment shaders** with a full **Canvas 2D software pixel-processing fallback**. **Never** substitutes CSS `radial-gradient` dotted wallpapers for halftone.

Live interactive acceptance workbench: [previews/halftone.html](../../previews/halftone.html)

## Supported Halftone Styles (7)

| Style | Key | Visual Technique |
|---|---|---|
| **AM Halftone** | `am` | Traditional rotated screen-print dot grid (luminance → √darkness dot radius) |
| **FM Halftone** | `fm` | Stochastic irregular stipple breakup (risograph / vintage botanical editorial feel) |
| **CMYK Halftone** | `cmyk` | 4-plate subtractive separation (`15° / 75° / 0° / 45°`) with per-plate `registrationOffset` |
| **Duotone Halftone** | `duotone` | Two-pass angled ink printing (`inkColor` + `secondaryInk` + `paperColor`) |
| **Monochrome Halftone** | `monochrome` | Single-ink tonal dot screen on textured paper stock |
| **Gradient Halftone** | `gradient` | Smooth directional/radial blend — supports `corner-br`, `corner-bl`, `corner-tr`, `corner-tl` for organic **Photo-to-Paper** dissolves |
| **Threshold Halftone** | `threshold` | High-contrast editorial print separation with controlled grain & ink bleed |

## Physical Print Controls

- `frequency` (dot density), `dotSize`, `angle` (screen rotation), `contrast`, `intensity`
- `inkColor`, `secondaryInk`, `paperColor`
- `grain` (paper tooth & fiber texture), `bleed` (dot edge softness), `registrationOffset` (plate misregistration)
- `preserveAlpha` for transparent PNG subject cutouts
- `dprCap` (default `1.5`), lazy viewport init (`IntersectionObserver`), **zero idle `rAF` loops**, explicit GPU resource disposal via `dispose()`.

## Usage

```tsx
import { HalftoneImage } from "./components/halftone";

<HalftoneImage
  src="/images/editorial-flower.jpg"
  alt="Screen-printed botanical arrangement"
  style="duotone"
  frequency={92}
  inkColor="#1e1a16"
  secondaryInk="#9e2420"
  paperColor="#f3ece0"
  grain={0.34}
  bleed={0.24}
  registrationOffset={1.8}
/>
```

Or imperative DOM usage:

```ts
import { renderHalftone } from "./components/halftone";

const handle = renderHalftone(canvas, imageElement, { style: "cmyk", frequency: 88 });
handle.update({ registrationOffset: 2.4 });
handle.dispose(); // frees WebGL texture, program & buffer
```
