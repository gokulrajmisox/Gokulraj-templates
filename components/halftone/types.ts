/**
 * Gokulraj Templates — Global Halftone Rendering System
 * Shared TypeScript types for WebGL GLSL and Canvas 2D pixel-level halftone engines.
 * Zero runtime dependencies.
 */

export type HalftoneStyle =
  | "am"
  | "fm"
  | "cmyk"
  | "duotone"
  | "monochrome"
  | "gradient"
  | "threshold";

export type HalftoneTransitionDirection =
  | "top-to-bottom"
  | "bottom-to-top"
  | "left-to-right"
  | "right-to-left"
  | "radial"
  | "corner-br"
  | "corner-bl"
  | "corner-tr"
  | "corner-tl";

export type HalftoneEngineKind = "webgl" | "canvas2d";

export interface HalftoneOptions {
  /** Rendering technique applied directly to the source image pixels. */
  style?: HalftoneStyle;
  /** Dot frequency (higher = denser, smaller screen dots). Range: 20..220. Default: 96. */
  frequency?: number;
  /** Screen rotation angle in degrees (AM / Duotone / Monochrome / Gradient). Default: 45. */
  angle?: number;
  /** Tonal contrast multiplier applied before dot conversion. Range: 0.4..2.8. Default: 1.25. */
  contrast?: number;
  /** Blend intensity between original photo and halftone print (0..1). Default: 1.0. */
  intensity?: number;
  /** Primary ink color (hex string, e.g. "#a31919" or "#1e1a16"). Default: "#1e1a16". */
  inkColor?: string;
  /** Secondary ink color used by duotone (hex string). Default: "#9e2420". */
  secondaryInk?: string;
  /** Paper stock background color (hex string). Default: "#f3ece0". */
  paperColor?: string;
  /** Organic ink-on-paper grain & fiber imperfection amount (0..1). Default: 0.28. */
  grain?: number;
  /** Subtle ink bleed / dot edge softness (0..1). Default: 0.22. */
  bleed?: number;
  /** Per-plate registration offset in pixels (CMYK / Duotone print character). Default: 1.6. */
  registrationOffset?: number;
  /** Transition mode for gradient style: smooth blend between untreated photo and halftone. */
  transitionDirection?: HalftoneTransitionDirection;
  /** Normalized start position (0..1) for gradient halftone transition. Default: 0.18. */
  transitionStart?: number;
  /** Normalized end position (0..1) for gradient halftone transition. Default: 0.78. */
  transitionEnd?: number;
  /** Dot size multiplier (0.5..1.8). Controls shadow density & dot growth. Default: 1.15. */
  dotSize?: number;
  /** Preserve source alpha channel for transparent PNG cutouts. Default: true. */
  preserveAlpha?: boolean;
  /** Force a specific engine (useful for testing Canvas 2D fallback). */
  forceEngine?: HalftoneEngineKind;
  /** Cap devicePixelRatio for GPU efficiency. Default: 1.5. */
  dprCap?: number;
}

export interface ResolvedHalftoneOptions {
  style: HalftoneStyle;
  frequency: number;
  angle: number;
  contrast: number;
  intensity: number;
  inkColor: string;
  secondaryInk: string;
  paperColor: string;
  grain: number;
  bleed: number;
  registrationOffset: number;
  transitionDirection: HalftoneTransitionDirection;
  transitionStart: number;
  transitionEnd: number;
  dotSize: number;
  preserveAlpha: boolean;
  dprCap: number;
}

export interface HalftoneRenderHandle {
  engine: HalftoneEngineKind;
  width: number;
  height: number;
  update: (next: Partial<HalftoneOptions>) => void;
  dispose: () => void;
}

export interface HalftoneImageProps extends HalftoneOptions {
  /** Image source URL, data URI, or transparent PNG path. */
  src: string;
  /** Accessible alt description of the printed photograph. */
  alt: string;
  /** Optional explicit width/height ratio hint (e.g. "4 / 3"). */
  aspectRatio?: string;
  /** Cross-origin mode for remote images. */
  crossOrigin?: "anonymous" | "use-credentials";
  /** Optional CSS class on the outer container. */
  className?: string;
  /** Called once rendered or updated with active engine metadata. */
  onRender?: (info: { engine: HalftoneEngineKind; width: number; height: number }) => void;
}
