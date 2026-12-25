/**
 * Gokulraj Templates — Custom Cursor System Types
 * Origin: Original MIT implementation aligned with frontend-craft-director/references/cursor-effects.md
 */

export type CursorMode =
  | "default"
  | "magnetic"
  | "smooth-follow"
  | "custom-image"
  | "text-follow"
  | "label"
  | "hover-expand"
  | "distortion"
  | "click-burst"
  | "trailing-particles"
  | "image-preview"
  | "video-preview"
  | "drag"
  | "section-state"
  | "magnetic-attraction";

export interface CursorTargetMeta {
  mode?: CursorMode;
  label?: string;
  image?: string;
  video?: string;
  text?: string;
  section?: string;
  accent?: string;
}

export interface GokulrajCursorProps {
  /** Base cursor mode when not hovering a declarative data-cursor target */
  mode?: CursorMode;
  /** Default label for label / section-state modes */
  defaultLabel?: string;
  /** Default text string for text-follow mode */
  followText?: string;
  /** Custom cursor image URL for custom-image mode */
  customImageUrl?: string;
  /** Primary ink/accent color (derive from site palette, never default purple/blue) */
  accentColor?: string;
  /** Hide native cursor inside the active container (only use on showcase stages) */
  hideNativeCursor?: boolean;
  /** Enable/disable click particle burst feedback globally */
  enableClickBurst?: boolean;
  /** Optional container selector to scope cursor behavior */
  scopeSelector?: string;
  /** Additional className for the overlay layer */
  className?: string;
}

export interface PointerSnapshot {
  x: number;
  y: number;
  sx: number;
  sy: number;
  vx: number;
  vy: number;
  speed: number;
  angle: number;
  down: boolean;
  visible: boolean;
}
