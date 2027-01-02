"use client";

import React from "react";
import { HeroCopyStack, HeroMediaFrame } from "./HeroCopyStack";
import { DEFAULT_HERO_MEDIA, type HeroBaseProps, type HeroGalleryItem } from "./types";
import "./heroes.css";

export interface GalleryRowProps extends HeroBaseProps {
  /** Portfolio proof frames — first frame is LCP eager, remaining frames lazy-load. */
  items?: HeroGalleryItem[];
}

const DEFAULT_GALLERY_ITEMS: HeroGalleryItem[] = [
  { id: "work-1", title: "Autumn Coat Study", caption: "Campaign · Milan", media: DEFAULT_HERO_MEDIA.editorialThumb },
  { id: "work-2", title: "Draped Linen Series", caption: "Lookbook · Kyoto", media: DEFAULT_HERO_MEDIA.fashionThumb },
  { id: "work-3", title: "Monolith Runner 02", caption: "Footwear · Zurich", media: DEFAULT_HERO_MEDIA.footwearThumb },
  { id: "work-4", title: "Studio Portrait Archive", caption: "Editorial · Paris", media: DEFAULT_HERO_MEDIA.editorialThumb },
];

/**
 * GalleryRow — Portfolio-proof hero pairing crisp positioning copy with a
 * 4-up work strip (single eager LCP frame, deferred secondary tiles).
 */
export function GalleryRow({
  headline,
  subhead,
  metaLabel,
  primaryCta,
  secondaryCta,
  proofLine,
  aboveFold,
  items = DEFAULT_GALLERY_ITEMS,
  className = "",
  style,
}: GalleryRowProps) {
  return (
    <section className={`gk-hero gk-hero--gallery ${className}`.trim()} style={style} aria-label={headline}>
      <div className="gk-hero-inner">
        <div className="gk-hero-gallery-header">
          <HeroCopyStack
            headline={headline}
            headlineVariant="compact"
            metaLabel={metaLabel}
            aboveFold={aboveFold}
          />
          <HeroCopyStack
            headline=""
            subhead={subhead}
            primaryCta={primaryCta}
            secondaryCta={secondaryCta}
            proofLine={proofLine}
          />
        </div>
        <div className="gk-hero-gallery-row" role="list" aria-label="Selected works">
          {items.slice(0, 4).map((item, idx) => {
            const inner = (
              <>
                <div className="gk-hero-gallery-thumb">
                  <HeroMediaFrame media={item.media} isLcp={idx === 0} />
                </div>
                <strong>{item.title}</strong>
                {item.caption ? <span>{item.caption}</span> : null}
              </>
            );
            return item.href ? (
              <a key={item.id} href={item.href} className="gk-hero-gallery-card" role="listitem">
                {inner}
              </a>
            ) : (
              <article key={item.id} className="gk-hero-gallery-card" role="listitem">
                {inner}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
