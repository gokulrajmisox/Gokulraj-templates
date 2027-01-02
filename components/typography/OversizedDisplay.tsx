"use client";

import React from "react";
import "./typography.css";

export interface OversizedDisplayProps {
  /** Short monumental phrase (max 1 oversized moment per viewport, Section 44.1). */
  text: string;
  as?: "h1" | "h2" | "p";
  /** Enable Baseline 2026 @supports (text-box: trim-both cap alphabetic) optical trim. */
  trimCapHeight?: boolean;
  className?: string;
}

/**
 * OversizedDisplay — Edge-to-edge fluid clamp() display lockup with tight
 * 1.02 leading, -0.03em tracking, and sticky-safe overflow-x: clip protection.
 */
export function OversizedDisplay({
  text,
  as: Tag = "h2",
  trimCapHeight = true,
  className = "",
}: OversizedDisplayProps) {
  return (
    <div className={`gk-type-scope gk-oversized-wrap ${className}`.trim()}>
      <Tag className={`gk-oversized-display ${trimCapHeight ? "gk-trimmed-heading" : ""}`.trim()}>
        {text}
      </Tag>
    </div>
  );
}
