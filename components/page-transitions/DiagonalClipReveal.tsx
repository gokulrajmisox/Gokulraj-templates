"use client";

/**
 * Gokulraj Templates — 6. DiagonalClipReveal
 * Diagonal polygon clip-path reveal paired with blur-to-sharp entrance.
 * Original MIT implementation. Zero runtime dependencies.
 */

import React from "react";
import type { PageTransitionProps } from "./types";
import { usePageTransition } from "./usePageTransition";
import "./page-transitions.css";

export function DiagonalClipReveal({
  routeKey,
  children,
  durationMs = 640,
  onTransitionEnd,
  className = "",
  style,
}: PageTransitionProps) {
  const tx = usePageTransition(routeKey, children, Math.round(durationMs * 0.45), durationMs, onTransitionEnd);

  return (
    <div
      className={`gk-pt-stage gk-pt-diag ${className}`.trim()}
      data-active={tx.active ? "true" : "false"}
      data-phase={tx.phase}
      style={style}
    >
      {tx.active && tx.previousNode ? (
        <div className="gk-pt-layer gk-pt-layer--prev" aria-hidden="true">
          {tx.previousNode}
        </div>
      ) : null}
      <main key={tx.currentKey} className="gk-pt-layer gk-pt-layer--next">
        {tx.currentNode}
      </main>
    </div>
  );
}
