"use client";

/**
 * Gokulraj Templates — 7. LogoCover
 * Solid cover rises from bottom with animated brand mark, then lifts away.
 * Original MIT implementation. Zero runtime dependencies.
 */

import React from "react";
import type { PageTransitionProps } from "./types";
import { usePageTransition } from "./usePageTransition";
import "./page-transitions.css";

export interface LogoCoverProps extends PageTransitionProps {
  /** Wordmark or brand SVG shown centered on the rising transition cover */
  logo?: React.ReactNode;
}

export function LogoCover({
  routeKey,
  children,
  logo = "Brand",
  durationMs = 700,
  onTransitionEnd,
  className = "",
  style,
}: LogoCoverProps) {
  const tx = usePageTransition(routeKey, children, Math.round(durationMs * 0.48), durationMs, onTransitionEnd);

  return (
    <div
      className={`gk-pt-stage gk-pt-logo ${className}`.trim()}
      data-active={tx.active ? "true" : "false"}
      data-phase={tx.phase}
      style={style}
    >
      {tx.active ? (
        <div className="gk-pt-logo-cover" aria-hidden="true">
          <span className="gk-pt-logo-mark">{logo}</span>
        </div>
      ) : null}
      <main key={tx.currentKey} className="gk-pt-layer gk-pt-layer--next">
        {tx.phase === "exit" && tx.previousNode ? tx.previousNode : tx.currentNode}
      </main>
    </div>
  );
}
