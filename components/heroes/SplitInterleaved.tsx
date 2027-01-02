"use client";

import React from "react";
import { HeroCopyStack, HeroMediaFrame } from "./HeroCopyStack";
import { DEFAULT_HERO_MEDIA, type HeroBaseProps, type HeroMedia } from "./types";
import "./heroes.css";

export interface SplitInterleavedProps extends HeroBaseProps {
  /** Top headline line above the interleaved product media. */
  leadLine: string;
  /** Bottom headline line closing the interleaved lockup. */
  trailLine: string;
  /** Single LCP product/editorial photograph bridging the headline gap. */
  media?: HeroMedia;
}

/**
 * SplitInterleaved — Product proof anchored cleanly inside a deliberate
 * typographic split while keeping semantic <h1> reading order intact.
 */
export function SplitInterleaved({
  leadLine,
  trailLine,
  headline,
  subhead,
  metaLabel,
  primaryCta,
  secondaryCta,
  proofLine,
  aboveFold,
  media = DEFAULT_HERO_MEDIA.fashionProduct,
  className = "",
  style,
}: SplitInterleavedProps) {
  return (
    <section
      className={`gk-hero gk-hero--split-interleaved ${className}`.trim()}
      style={style}
      aria-label={headline || `${leadLine} ${trailLine}`}
    >
      <div className="gk-hero-inner">
        <div className="gk-hero-interleaved-grid">
          <div className="gk-hero-interleaved-band">
            <p className="gk-hero-interleaved-line" aria-hidden="true">{leadLine}</p>
            <div className="gk-hero-interleaved-cutout">
              <HeroMediaFrame media={media} isLcp />
            </div>
            <p className="gk-hero-interleaved-line" aria-hidden="true">{trailLine}</p>
          </div>
          <HeroCopyStack
            headline={headline || `${leadLine} ${trailLine}`}
            headlineVariant="compact"
            subhead={subhead}
            metaLabel={metaLabel}
            primaryCta={primaryCta}
            secondaryCta={secondaryCta}
            proofLine={proofLine}
            aboveFold={aboveFold}
          />
        </div>
      </div>
    </section>
  );
}
