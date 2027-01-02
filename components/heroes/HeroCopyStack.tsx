"use client";

/**
 * Gokulraj Templates — Shared Hero Copy Stack & LCP Image Primitives
 *
 * Composes PremiumButton directly from components/buttons/GokulrajButtons.tsx.
 * Enforces Section 43: clear headline/subhead/CTA hierarchy, optional single
 * restrained proof line, and one eager fetchPriority="high" LCP asset.
 */

import React from "react";
import { PremiumButton } from "../buttons/GokulrajButtons";
import type { HeroAboveFoldSpec, HeroCta, HeroMedia } from "./types";

export interface HeroCopyStackProps {
  headline: React.ReactNode;
  subhead?: string;
  metaLabel?: string;
  primaryCta?: HeroCta;
  secondaryCta?: { label: string; href?: string; onClick?: () => void };
  proofLine?: string;
  align?: "start" | "center";
  headlineVariant?: "display" | "editorial" | "compact";
  aboveFold?: HeroAboveFoldSpec;
  children?: React.ReactNode;
}

export function HeroCopyStack({
  headline,
  subhead,
  metaLabel,
  primaryCta,
  secondaryCta,
  proofLine,
  align = "start",
  headlineVariant = "display",
  aboveFold,
  children,
}: HeroCopyStackProps) {
  return (
    <div
      className={`gk-hero-copy gk-hero-copy--${align}`}
      data-what={aboveFold?.what}
      data-who={aboveFold?.who}
      data-why={aboveFold?.why}
    >
      {metaLabel ? <p className="gk-hero-meta">{metaLabel}</p> : null}
      {headline ? <h1 className={`gk-hero-title gk-hero-title--${headlineVariant}`}>{headline}</h1> : null}
      {subhead ? <p className="gk-hero-sub">{subhead}</p> : null}

      {(primaryCta || secondaryCta) ? (
        <div className="gk-hero-actions">
          {primaryCta ? (
            primaryCta.href && !primaryCta.onClick ? (
              <a className="gk-hero-cta-link" href={primaryCta.href}>
                <span>{primaryCta.label}</span>
                <span className="gk-hero-cta-arrow" aria-hidden="true">→</span>
              </a>
            ) : (
              <PremiumButton
                variant="arrow-reveal"
                type="button"
                loading={primaryCta.loading}
                onClick={primaryCta.onClick}
                className="gk-hero-primary-btn"
              >
                {primaryCta.label}
              </PremiumButton>
            )
          ) : null}

          {secondaryCta ? (
            secondaryCta.href && !secondaryCta.onClick ? (
              <a className="gk-hero-secondary" href={secondaryCta.href}>
                {secondaryCta.label}
              </a>
            ) : (
              <button
                type="button"
                className="gk-hero-secondary"
                onClick={secondaryCta.onClick}
              >
                {secondaryCta.label}
              </button>
            )
          ) : null}
        </div>
      ) : null}

      {primaryCta?.reassurance ? (
        <p className="gk-hero-reassurance">{primaryCta.reassurance}</p>
      ) : null}

      {children}

      {proofLine ? <p className="gk-hero-proof">{proofLine}</p> : null}
    </div>
  );
}

export interface HeroMediaFrameProps {
  media: HeroMedia;
  isLcp?: boolean;
  className?: string;
}

export function HeroMediaFrame({ media, isLcp = false, className = "" }: HeroMediaFrameProps) {
  return (
    <img
      src={media.src}
      alt={media.alt}
      width={media.width}
      height={media.height}
      loading={isLcp ? "eager" : "lazy"}
      decoding={isLcp ? "sync" : "async"}
      fetchPriority={isLcp ? "high" : "low"}
      className={`gk-hero-img ${className}`.trim()}
      style={media.objectPosition ? { objectPosition: media.objectPosition } : undefined}
    />
  );
}
