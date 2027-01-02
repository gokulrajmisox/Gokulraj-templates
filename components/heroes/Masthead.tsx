"use client";

import React from "react";
import { HeroCopyStack, HeroMediaFrame } from "./HeroCopyStack";
import { DEFAULT_HERO_MEDIA, type HeroBaseProps, type HeroMedia } from "./types";
import "./heroes.css";

export interface MastheadProps extends HeroBaseProps {
  /** Publication or house masthead title. */
  masthead: string;
  /** Left metadata slot (e.g., issue number or season). */
  issueLabel?: string;
  /** Right metadata slot (e.g., city or publication date). */
  dateLabel?: string;
  /** Lead editorial photograph (LCP eager). */
  media?: HeroMedia;
}

/**
 * Masthead — Editorial/magazine/fashion hero with an authoritative ruled
 * masthead bar paired with a qualifying subhead and commanding lead photo.
 */
export function Masthead({
  masthead,
  issueLabel = "Issue 04 · Autumn",
  dateLabel = "Mumbai · Paris",
  headline,
  subhead,
  primaryCta,
  secondaryCta,
  proofLine,
  aboveFold,
  media = DEFAULT_HERO_MEDIA.editorialCover,
  className = "",
  style,
}: MastheadProps) {
  return (
    <section className={`gk-hero gk-hero--masthead ${className}`.trim()} style={style} aria-label={masthead}>
      <div className="gk-hero-inner">
        <div className="gk-hero-masthead-bar">
          <span>{issueLabel}</span>
          <span>{dateLabel}</span>
        </div>
        <h1 className="gk-hero-wordmark-display">{masthead}</h1>
        <div className="gk-hero-masthead-grid">
          <HeroCopyStack
            headline=""
            metaLabel={headline}
            subhead={subhead}
            primaryCta={primaryCta}
            secondaryCta={secondaryCta}
            proofLine={proofLine}
            aboveFold={aboveFold}
          />
          <div className="gk-hero-masthead-photo">
            <HeroMediaFrame media={media} isLcp />
          </div>
        </div>
      </div>
    </section>
  );
}
