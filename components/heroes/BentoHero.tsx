"use client";

import React from "react";
import { HeroCopyStack, HeroMediaFrame } from "./HeroCopyStack";
import { DEFAULT_HERO_MEDIA, type HeroBaseProps, type HeroBentoTile, type HeroMedia } from "./types";
import "./heroes.css";

export interface BentoHeroProps extends HeroBaseProps {
  /** Single primary LCP feature image inside the bento grid. */
  featureMedia?: HeroMedia;
  /** Evidence tiles — every tile must earn its place with real product detail. */
  tiles?: HeroBentoTile[];
}

const DEFAULT_TILES: HeroBentoTile[] = [
  { id: "t1", label: "Fulfilment", title: "Same-day dispatch from 4 hubs", summary: "Real-time inventory routing keeps regional orders on schedule." },
  { id: "t2", label: "Traceability", title: "Batch-level mill certificates", summary: "Inspect fiber origin and dye-lot reports on every production run." },
  { id: "t3", label: "Returns", title: "Self-serve size exchange in 2 taps", summary: "Instant courier pickup with automated warehouse restock sync." },
];

/**
 * BentoHero — Multi-feature platform hero where every tile delivers concrete
 * evidence beside one dominant copy card and one eager LCP visual.
 */
export function BentoHero({
  headline,
  subhead,
  metaLabel,
  primaryCta,
  secondaryCta,
  proofLine,
  aboveFold,
  featureMedia = DEFAULT_HERO_MEDIA.editorialCover,
  tiles = DEFAULT_TILES,
  className = "",
  style,
}: BentoHeroProps) {
  return (
    <section className={`gk-hero gk-hero--bento ${className}`.trim()} style={style} aria-label={headline}>
      <div className="gk-hero-inner">
        <div className="gk-hero-bento-grid">
          <div className="gk-hero-bento-lead">
            <HeroCopyStack
              headline={headline}
              headlineVariant="compact"
              subhead={subhead}
              metaLabel={metaLabel}
              primaryCta={primaryCta}
              secondaryCta={secondaryCta}
              proofLine={proofLine}
              aboveFold={aboveFold}
            />
          </div>
          <div className="gk-hero-bento-feature">
            <HeroMediaFrame media={featureMedia} isLcp />
          </div>
          {tiles.map((tile) => (
            <article
              key={tile.id}
              className={`gk-hero-bento-tile ${tile.span === "wide" ? "gk-hero-bento-tile--wide" : ""}`.trim()}
            >
              <span className="gk-hero-bento-tile-label">{tile.label}</span>
              <h2>{tile.title}</h2>
              <p>{tile.summary}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
