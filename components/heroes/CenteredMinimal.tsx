"use client";

import React from "react";
import { HeroCopyStack, HeroMediaFrame } from "./HeroCopyStack";
import { DEFAULT_HERO_MEDIA, type HeroBaseProps, type HeroMedia } from "./types";
import "./heroes.css";

export interface CenteredMinimalProps extends HeroBaseProps {
  /** Optional proof media displayed cleanly below the centered copy stack. */
  media?: HeroMedia | null;
}

/**
 * CenteredMinimal — Focused SaaS or launch hero with one sharp promise,
 * qualifying subhead, concrete CTA, and single optional LCP proof asset.
 */
export function CenteredMinimal({
  headline,
  subhead,
  metaLabel,
  primaryCta,
  secondaryCta,
  proofLine,
  aboveFold,
  media = DEFAULT_HERO_MEDIA.editorialCover,
  className = "",
  style,
}: CenteredMinimalProps) {
  return (
    <section className={`gk-hero gk-hero--centered ${className}`.trim()} style={style} aria-label={headline}>
      <div className="gk-hero-inner">
        <HeroCopyStack
          align="center"
          headline={headline}
          subhead={subhead}
          metaLabel={metaLabel}
          primaryCta={primaryCta}
          secondaryCta={secondaryCta}
          proofLine={proofLine}
          aboveFold={aboveFold}
        />
        {media ? (
          <div className="gk-hero-centered-media">
            <HeroMediaFrame media={media} isLcp />
          </div>
        ) : null}
      </div>
    </section>
  );
}
