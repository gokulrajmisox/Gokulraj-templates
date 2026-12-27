"use client";

import React from "react";
import type { SkeletonHandoffProps } from "./types";
import "./microinteractions.css";

/**
 * SkeletonHandoff — shimmer placeholder morphs into loaded content within the
 * exact same grid cell (zero layout jump / CLS).
 */
export function SkeletonHandoff({
  loading,
  skeleton,
  children,
  minHeight,
  className = "",
  ariaLabel = "Loading content",
}: SkeletonHandoffProps) {
  return (
    <div
      className={`gk-mi-skel-root ${className}`.trim()}
      style={minHeight !== undefined ? { minHeight } : undefined}
      aria-busy={loading}
      aria-label={loading ? ariaLabel : undefined}
    >
      <div
        className="gk-mi-skel-layer"
        data-visible={loading ? "true" : "false"}
        aria-hidden={!loading}
      >
        {skeleton}
      </div>
      <div
        className="gk-mi-skel-layer"
        data-visible={loading ? "false" : "true"}
        aria-hidden={loading}
      >
        {children}
      </div>
    </div>
  );
}

export function SkeletonBlock({
  height = 16,
  width = "100%",
  className = "",
}: {
  height?: number | string;
  width?: number | string;
  className?: string;
}) {
  return <div className={`gk-mi-skel-bar ${className}`.trim()} style={{ height, width }} aria-hidden="true" />;
}
