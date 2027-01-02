/**
 * Gokulraj Templates — Hero Archetype Collection Types & HDR Media Defaults
 *
 * Implements frontend-craft-director Section 43 (Hero Pages Architecture,
 * 18-Archetype Taxonomy & Conversion Copy Stack).
 *
 * Origin: Original MIT implementation. Zero dependencies beyond React.
 */

import type React from "react";

export interface HeroMedia {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Optional caption/credit for attribution tracking (Section 37). */
  credit?: string;
  /** Optional focal point, e.g. "center 30%". */
  objectPosition?: string;
}

export interface HeroCta {
  /** Concrete next-step label (avoid generic "Learn more" / "Get started"). */
  label: string;
  href?: string;
  onClick?: () => void;
  /** Quiet reassurance line below CTA, e.g. "No credit card required · Cancel anytime". */
  reassurance?: string;
  /** Loading / submitting feedback state. */
  loading?: boolean;
}

export interface HeroAboveFoldSpec {
  /** What the product/brand does. */
  what: string;
  /** Who it is built for. */
  who: string;
  /** Concrete reason the visitor should care. */
  why: string;
}

export interface HeroBaseProps {
  /** Main promise headline (rendered as semantic <h1>). */
  headline: string;
  /** Clarifying/qualifying subhead (must not repeat headline smaller). */
  subhead?: string;
  /** Optional factual context label (edition, date, category — never filler). */
  metaLabel?: string;
  primaryCta?: HeroCta;
  secondaryCta?: { label: string; href?: string; onClick?: () => void };
  /** At most one restrained real proof line near CTA (never invented stats). */
  proofLine?: string;
  /** Explicit above-the-fold clarity specification (exposed as data attributes for audit). */
  aboveFold?: HeroAboveFoldSpec;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Verified license-safe Pexels HDR photography defaults used ONLY when the
 * caller provides no custom imagery (Section 37: user images always win).
 */
export const DEFAULT_HERO_MEDIA = {
  editorialCover: {
    src: "https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=2400",
    alt: "Editorial tailored outerwear photographed in crisp studio daylight",
    width: 2400,
    height: 1600,
    credit: "Pexels #1926769",
    objectPosition: "50% 10%",
  },
  fashionProduct: {
    src: "https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=2400",
    alt: "Contemporary garment silhouette staged with warm directional light",
    width: 2400,
    height: 1600,
    credit: "Pexels #1536619",
    objectPosition: "50% 22%",
  },
  footwearProduct: {
    src: "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=2400",
    alt: "Sculpted athletic footwear photographed close-up on textured stone",
    width: 2400,
    height: 1600,
    credit: "Pexels #2529148",
    objectPosition: "50% 55%",
  },
  editorialThumb: {
    src: "https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=900",
    alt: "Tailored campaign study frame",
    width: 900,
    height: 1125,
    credit: "Pexels #1926769",
  },
  fashionThumb: {
    src: "https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=900",
    alt: "Seasonal lookbook portrait",
    width: 900,
    height: 1125,
    credit: "Pexels #1536619",
  },
  footwearThumb: {
    src: "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=900",
    alt: "Footwear craft detail study",
    width: 900,
    height: 1125,
    credit: "Pexels #2529148",
  },
} as const satisfies Record<string, HeroMedia>;

export interface HeroGalleryItem {
  id: string;
  title: string;
  caption?: string;
  media: HeroMedia;
  href?: string;
}

export interface HeroOrbitNode {
  id: string;
  label: string;
  detail: string;
  media: HeroMedia;
}

export interface HeroBentoTile {
  id: string;
  label: string;
  title: string;
  summary: string;
  media?: HeroMedia;
  span?: "wide" | "tall" | "standard";
}

export type InlineHeadlineSegment =
  | { kind: "text"; text: string }
  | { kind: "media"; media: HeroMedia; label?: string };

export interface CommerceVariant {
  id: string;
  label: string;
  swatch?: string;
  price?: string;
  inStock?: boolean;
}
