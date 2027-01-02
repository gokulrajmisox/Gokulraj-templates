"use client";

import React from "react";
import { HeroCopyStack } from "./HeroCopyStack";
import type { HeroBaseProps } from "./types";
import "./heroes.css";

export interface WordmarkProps extends HeroBaseProps {
  /** Brand wordmark spanning full container width. */
  wordmark: string;
  /**
   * Required descriptive subhead for unknown/emerging brands (Section 43.1):
   * immediately clarifies what the brand actually does.
   */
  subhead: string;
}

/**
 * Wordmark — Monumental typographic brand hero that pairs edge-to-edge
 * display scale with an explicit qualifying subhead and concrete CTA.
 */
export function Wordmark({
  wordmark,
  subhead,
  metaLabel,
  primaryCta,
  secondaryCta,
  proofLine,
  aboveFold,
  className = "",
  style,
}: WordmarkProps) {
  return (
    <section className={`gk-hero gk-hero--wordmark ${className}`.trim()} style={style} aria-label={wordmark}>
      <div className="gk-hero-inner">
        {metaLabel ? <p className="gk-hero-meta">{metaLabel}</p> : null}
        <h1 className="gk-hero-wordmark-display">{wordmark}</h1>
        <HeroCopyStack
          headline=""
          subhead={subhead}
          primaryCta={primaryCta}
          secondaryCta={secondaryCta}
          proofLine={proofLine}
          aboveFold={aboveFold}
        />
      </div>
    </section>
  );
}
