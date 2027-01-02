"use client";

import React from "react";
import { HeroCopyStack, HeroMediaFrame } from "./HeroCopyStack";
import { DEFAULT_HERO_MEDIA, type HeroBaseProps, type HeroMedia } from "./types";
import "./heroes.css";

export interface CinematicProductSpec {
  value: string;
  label: string;
}

export interface CinematicProductProps extends HeroBaseProps {
  /** Lighting-led product stage photograph (single LCP asset). */
  media?: HeroMedia;
  /** Up to 3 factual engineering or craft specifications (never invented). */
  specs?: CinematicProductSpec[];
}

/**
 * CinematicProduct — Dark studio-lit product showcase hero pairing
 * controlled lighting contrast with real hardware or craft specs.
 */
export function CinematicProduct({
  headline,
  subhead,
  metaLabel,
  primaryCta,
  secondaryCta,
  proofLine,
  aboveFold,
  media = DEFAULT_HERO_MEDIA.footwearProduct,
  specs = [],
  className = "",
  style,
}: CinematicProductProps) {
  return (
    <section className={`gk-hero gk-hero--cinematic ${className}`.trim()} style={style} aria-label={headline}>
      <div className="gk-hero-inner">
        <div className="gk-hero-cinematic-grid">
          <HeroCopyStack
            headline={headline}
            subhead={subhead}
            metaLabel={metaLabel}
            primaryCta={primaryCta}
            secondaryCta={secondaryCta}
            proofLine={proofLine}
            aboveFold={aboveFold}
          >
            {specs.length > 0 ? (
              <ul className="gk-hero-spec-strip" aria-label="Product specifications">
                {specs.slice(0, 3).map((spec) => (
                  <li key={spec.label}>
                    <strong>{spec.value}</strong>
                    <span>{spec.label}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </HeroCopyStack>
          <div className="gk-hero-cinematic-stage">
            <HeroMediaFrame media={media} isLcp />
          </div>
        </div>
      </div>
    </section>
  );
}
