"use client";

import React from "react";
import { OFL_FONT_PRESETS } from "./types";
import "./typography.css";

export interface SingleTypefaceSystemProps {
  /** Heading demonstrating optical size + tight tracking inside a single family. */
  heading?: string;
  /** Lead paragraph at step 2 of the modular ladder. */
  lead?: string;
  /** Body paragraph constrained to 60–70ch measure at >=16px. */
  body?: string;
  /** Tertiary metadata line illustrating 3-level text contrast without borders. */
  meta?: string;
  children?: React.ReactNode;
  className?: string;
}

/**
 * SingleTypefaceSystem — Implements Section 44.1: one strong typeface (Inter,
 * SIL OFL-1.1) driving full hierarchy through size, weight, optical size,
 * tracking, and 3-level semantic contrast.
 */
export function SingleTypefaceSystem({
  heading = "One strong typeface, disciplined by scale and contrast.",
  lead = "Hierarchy emerges from modular size steps, optical sizing, and three calibrated ink tones before adding a second font.",
  body = "Keep body text at 16px or above with 1.58 line-height and zero squeezed tracking so paragraphs stay effortless across phones and desktop monitors.",
  meta = "SIL OFL-1.1 · Inter Variable (wght + opsz) · 3 sizes in view",
  children,
  className = "",
}: SingleTypefaceSystemProps) {
  const preset = OFL_FONT_PRESETS["inter-single"];
  return (
    <section
      className={`gk-type-scope gk-pairing-card ${className}`.trim()}
      style={
        {
          "--gk-type-display": preset.displayFamily,
          "--gk-type-body": preset.bodyFamily,
          "--gk-type-mono": preset.monoFamily,
        } as React.CSSProperties
      }
      aria-label={preset.name}
    >
      <p className="gk-type-eyebrow">{meta}</p>
      <h2 className="gk-pairing-headline">{heading}</h2>
      <p style={{ fontSize: "var(--gk-fs-lead)", margin: 0 }}>{lead}</p>
      <p className="gk-type-muted" style={{ margin: 0 }}>{body}</p>
      {children}
    </section>
  );
}
