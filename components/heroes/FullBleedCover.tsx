"use client";

import React from "react";
import { HeroCopyStack, HeroMediaFrame } from "./HeroCopyStack";
import { DEFAULT_HERO_MEDIA, type HeroBaseProps, type HeroMedia } from "./types";
import "./heroes.css";

export interface FullBleedCoverProps extends HeroBaseProps {
  /** Commanding >=2400px HDR photograph filling 100svh edge-to-edge. */
  media?: HeroMedia;
  /** Quiet bottom-right editorial credit or location note. */
  editorialCaption?: string;
}

/**
 * FullBleedCover — Magazine-cover edge-to-edge HDR photography hero with
 * contrast-verified scrim and bottom-anchored editorial copy.
 */
export function FullBleedCover({
  headline,
  subhead,
  metaLabel,
  primaryCta,
  secondaryCta,
  proofLine,
  aboveFold,
  media = DEFAULT_HERO_MEDIA.editorialCover,
  editorialCaption,
  className = "",
  style,
}: FullBleedCoverProps) {
  return (
    <section className={`gk-hero gk-hero--full-bleed ${className}`.trim()} style={style} aria-label={headline}>
      <div className="gk-hero-bleed-bg">
        <HeroMediaFrame media={media} isLcp />
      </div>
      <div className="gk-hero-bleed-scrim" aria-hidden="true" />
      <div className="gk-hero-inner">
        <HeroCopyStack
          headline={headline}
          headlineVariant="editorial"
          subhead={subhead}
          metaLabel={metaLabel}
          primaryCta={primaryCta}
          secondaryCta={secondaryCta}
          proofLine={proofLine}
          aboveFold={aboveFold}
        />
        {editorialCaption ? <p className="gk-hero-bleed-caption">{editorialCaption}</p> : null}
      </div>
    </section>
  );
}
