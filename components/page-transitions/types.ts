/**
 * Gokulraj Templates — Page Transition Types
 *
 * Original MIT implementation. Zero runtime dependencies.
 * Works with Next.js App Router (pass routeKey={pathname}) and plain React state.
 */

import type React from "react";

export type PageTransitionPhase = "idle" | "exit" | "enter";

export type PageTransitionVariant =
  | "bending-images"
  | "scribble-reveal"
  | "clip-reveal"
  | "fade-sweep"
  | "color-stack"
  | "diagonal-clip-reveal"
  | "logo-cover";

export interface PageTransitionProps {
  /** Current route identifier (e.g. Next.js usePathname() or React state view key) */
  routeKey: string;
  /** Page content for the current routeKey */
  children: React.ReactNode;
  /** Optional transition duration override in ms (150–900ms) */
  durationMs?: number;
  /** Optional callback fired when the transition completes */
  onTransitionEnd?: (routeKey: string) => void;
  className?: string;
  style?: React.CSSProperties;
}
