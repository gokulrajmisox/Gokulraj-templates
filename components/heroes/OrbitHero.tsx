"use client";

import React from "react";
import { HeroCopyStack, HeroMediaFrame } from "./HeroCopyStack";
import { DEFAULT_HERO_MEDIA, type HeroBaseProps, type HeroOrbitNode } from "./types";
import "./heroes.css";

export interface OrbitHeroProps extends HeroBaseProps {
  /** Curated proof nodes orbiting the central promise (deferred loading). */
  nodes?: HeroOrbitNode[];
}

const DEFAULT_ORBIT_NODES: HeroOrbitNode[] = [
  { id: "n1", label: "Brand Strategy", detail: "Positioning & systems", media: DEFAULT_HERO_MEDIA.editorialThumb },
  { id: "n2", label: "Editorial Art", detail: "Campaign photography", media: DEFAULT_HERO_MEDIA.fashionThumb },
  { id: "n3", label: "Industrial Design", detail: "Hardware & packaging", media: DEFAULT_HERO_MEDIA.footwearThumb },
  { id: "n4", label: "Web Engineering", detail: "Production React & motion", media: DEFAULT_HERO_MEDIA.editorialThumb },
];

/**
 * OrbitHero — Agency/clinic/ecosystem hero centering a clear positioning
 * promise surrounded by structured proof nodes that collapse cleanly at 375px
 * and stay static under prefers-reduced-motion.
 */
export function OrbitHero({
  headline,
  subhead,
  metaLabel,
  primaryCta,
  secondaryCta,
  proofLine,
  aboveFold,
  nodes = DEFAULT_ORBIT_NODES,
  className = "",
  style,
}: OrbitHeroProps) {
  return (
    <section className={`gk-hero gk-hero--orbit ${className}`.trim()} style={style} aria-label={headline}>
      <div className="gk-hero-inner">
        <div className="gk-hero-orbit-stage">
          <div className="gk-hero-orbit-ring" aria-hidden="true" />
          <div className="gk-hero-orbit-core">
            <HeroCopyStack
              align="center"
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
        </div>
        <ul className="gk-hero-orbit-nodes" aria-label="Core capabilities">
          {nodes.map((node, idx) => (
            <li key={node.id} className="gk-hero-orbit-node">
              <div className="gk-hero-orbit-avatar">
                <HeroMediaFrame media={node.media} isLcp={idx === 0} />
              </div>
              <div>
                <strong>{node.label}</strong>
                <span>{node.detail}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
