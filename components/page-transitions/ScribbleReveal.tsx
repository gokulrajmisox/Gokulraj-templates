"use client";

/**
 * Gokulraj Templates — 2. ScribbleReveal
 * Animated SVG stroke scribbles over the screen, then erases out revealing next page.
 * Original MIT implementation. Zero runtime dependencies.
 */

import React from "react";
import type { PageTransitionProps } from "./types";
import { usePageTransition } from "./usePageTransition";
import "./page-transitions.css";

export function ScribbleReveal({
  routeKey,
  children,
  durationMs = 680,
  onTransitionEnd,
  className = "",
  style,
}: PageTransitionProps) {
  const tx = usePageTransition(routeKey, children, Math.round(durationMs * 0.5), durationMs, onTransitionEnd);

  return (
    <div
      className={`gk-pt-stage gk-pt-scribble ${className}`.trim()}
      data-active={tx.active ? "true" : "false"}
      data-phase={tx.phase}
      style={style}
    >
      {tx.active ? (
        <div className="gk-pt-scribble-overlay" aria-hidden="true">
          <svg viewBox="0 0 1200 800" preserveAspectRatio="none">
            <path
              className="gk-pt-scribble-path"
              d="M-80 120 C 260 -40, 940 60, 1280 180 C 980 280, 180 210, -80 360 C 240 440, 980 340, 1280 510 C 960 610, 220 560, -80 710 C 320 790, 880 700, 1280 760"
            />
          </svg>
        </div>
      ) : null}
      <main key={tx.currentKey} className="gk-pt-layer gk-pt-layer--next">
        {tx.phase === "exit" && tx.previousNode ? tx.previousNode : tx.currentNode}
      </main>
    </div>
  );
}
