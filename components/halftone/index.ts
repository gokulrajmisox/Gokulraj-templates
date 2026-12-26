export { HalftoneImage } from "./HalftoneImage";
export { renderHalftone, DEFAULT_HALFTONE_OPTIONS } from "./halftoneEngine";
export { renderHalftoneCanvas2D } from "./halftoneCanvas2d";
export { HALFTONE_VERTEX_SHADER, HALFTONE_FRAGMENT_SHADER } from "./halftoneShaders";

export type {
  HalftoneStyle,
  HalftoneTransitionDirection,
  HalftoneEngineKind,
  HalftoneOptions,
  ResolvedHalftoneOptions,
  HalftoneRenderHandle,
  HalftoneImageProps,
} from "./types";
