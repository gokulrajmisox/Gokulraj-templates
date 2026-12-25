"use client";

/**
 * Gokulraj Templates — 4. FadeSweep
 * Old page fades out, soft dark gradient curtain sweeps horizontally, new fades in.
 * Original MIT implementation. Zero runtime dependencies.
 */

import React from "react";
import type { PageTransitionProps } from "./types";
import { usePageTransition } from "./usePageTransition";
import "./page-transitions.css";

export function FadeSweep({
  routeKey,
  children,
  durationMs = 640,
  onTransitionEnd,
  className = "",
  style,
}: PageTransitionProps) {
  const tx = usePageTransition(routeKey, children, Math.round(durationMs * 0.5), durationMs, onTransitionEnd);

  return (
    <div
      className={`gk-pt-stage gk-pt-sweep ${className}`.trim()}
      data-active={tx.active ? "true" : "false"}
      data-phase={tx.phase}
      style={style}
    >
      {tx.active ? <div className="gk-pt-sweep-curtain" aria-hidden="true" /> : null}
      <main key={tx.currentKey} className="gk-pt-layer gk-pt-layer--next">
        {tx.phase === "exit" && tx.previousNode ? tx.previousNode : tx.currentNode}
      </main>
    </div>
  );
}
