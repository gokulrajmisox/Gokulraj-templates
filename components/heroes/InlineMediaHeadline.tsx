"use client";

import React from "react";
import { HeroCopyStack, HeroMediaFrame } from "./HeroCopyStack";
import { DEFAULT_HERO_MEDIA, type HeroBaseProps, type InlineHeadlineSegment } from "./types";
import "./heroes.css";

export interface InlineMediaHeadlineProps extends Omit<HeroBaseProps, "headline"> {
  /** Accessible full headline string announced cleanly to screen readers. */
  accessibleHeadline: string;
  /** Sequence of text runs and inline photographic media chips. */
  segments?: InlineHeadlineSegment[];
}

const DEFAULT_SEGMENTS: InlineHeadlineSegment[] = [
  { kind: "text", text: "Tailored garments" },
  { kind: "media", media: DEFAULT_HERO_MEDIA.editorialThumb, label: "Tailored coat" },
  { kind: "text", text: "cut in small runs" },
  { kind: "media", media: DEFAULT_HERO_MEDIA.fashionThumb, label: "Linen studio look" },
  { kind: "text", text: "for daily wear." },
];

/**
 * InlineMediaHeadline — Editorial headline weaving real proof thumbnails
 * between phrases while preserving line-height legibility and a single clean
 * screen-reader heading announcement.
 */
export function InlineMediaHeadline({
  accessibleHeadline,
  segments = DEFAULT_SEGMENTS,
  subhead,
  metaLabel,
  primaryCta,
  secondaryCta,
  proofLine,
  aboveFold,
  className = "",
  style,
}: InlineMediaHeadlineProps) {
  let lcpAssigned = false;

  return (
    <section
      className={`gk-hero gk-hero--inline-media ${className}`.trim()}
      style={style}
      aria-label={accessibleHeadline}
    >
      <div className="gk-hero-inner">
        <div
          className="gk-hero-copy"
          data-what={aboveFold?.what}
          data-who={aboveFold?.who}
          data-why={aboveFold?.why}
        >
          {metaLabel ? <p className="gk-hero-meta">{metaLabel}</p> : null}
          <h1 className="gk-hero-inline-heading" aria-label={accessibleHeadline}>
            {segments.map((seg, idx) => {
              if (seg.kind === "text") {
                return <span key={idx} aria-hidden="true">{seg.text} </span>;
              }
              const isLcp = !lcpAssigned;
              lcpAssigned = true;
              return (
                <span key={idx} className="gk-hero-inline-chip" aria-hidden="true">
                  <HeroMediaFrame media={seg.media} isLcp={isLcp} />
                </span>
              );
            })}
          </h1>
          <HeroCopyStack
            headline=""
            subhead={subhead}
            primaryCta={primaryCta}
            secondaryCta={secondaryCta}
            proofLine={proofLine}
          />
        </div>
      </div>
    </section>
  );
}
