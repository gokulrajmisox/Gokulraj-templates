"use client";

import React, { useState } from "react";
import { PremiumButton } from "../buttons/GokulrajButtons";
import { HeroMediaFrame } from "./HeroCopyStack";
import { DEFAULT_HERO_MEDIA, type CommerceVariant, type HeroBaseProps, type HeroMedia } from "./types";
import "./heroes.css";

export interface CommerceProductHeroProps extends Omit<HeroBaseProps, "primaryCta"> {
  /** Single primary LCP product photograph. */
  media?: HeroMedia;
  /** Displayed product price, e.g. "₹2,499". */
  price: string;
  /** Optional original/compare-at price when on genuine markdown. */
  compareAtPrice?: string;
  /** Available real product variants (sizes or colorways). */
  variants?: CommerceVariant[];
  /** Delivery / return reassurance line below Add to Cart. */
  reassurance?: string;
  /** Real cart handler invoked with the selected variant. */
  onAddToCart?: (variant: CommerceVariant | null) => void;
}

const DEFAULT_VARIANTS: CommerceVariant[] = [
  { id: "xs-s", label: "S · Chalk", swatch: "#ece7dc", price: "₹2,499", inStock: true },
  { id: "m", label: "M · Espresso", swatch: "#3d2c24", price: "₹2,499", inStock: true },
  { id: "l", label: "L · Slate", swatch: "#475467", price: "₹2,699", inStock: true },
];

/**
 * CommerceProductHero — Single-product flagship hero putting price, real
 * variant selection, and Add to Cart directly above the fold when immediate
 * purchase is the page's primary job (Section 43.1).
 */
export function CommerceProductHero({
  headline,
  subhead,
  metaLabel,
  proofLine,
  aboveFold,
  media = DEFAULT_HERO_MEDIA.fashionProduct,
  price,
  compareAtPrice,
  variants = DEFAULT_VARIANTS,
  reassurance = "Dispatches within 24 hours · 14-day complimentary exchange",
  onAddToCart,
  className = "",
  style,
}: CommerceProductHeroProps) {
  const [selectedId, setSelectedId] = useState<string>(variants[0]?.id ?? "");
  const [addedState, setAddedState] = useState(false);

  const selected = variants.find((v) => v.id === selectedId) ?? variants[0] ?? null;
  const activePrice = selected?.price ?? price;

  const handleAdd = () => {
    onAddToCart?.(selected);
    setAddedState(true);
    window.setTimeout(() => setAddedState(false), 1600);
  };

  return (
    <section className={`gk-hero gk-hero--commerce ${className}`.trim()} style={style} aria-label={headline}>
      <div className="gk-hero-inner">
        <div className="gk-hero-commerce-grid">
          <div className="gk-hero-commerce-photo">
            <HeroMediaFrame media={media} isLcp />
          </div>

          <div
            className="gk-hero-copy"
            data-what={aboveFold?.what}
            data-who={aboveFold?.who}
            data-why={aboveFold?.why}
          >
            {metaLabel ? <p className="gk-hero-meta">{metaLabel}</p> : null}
            <h1 className="gk-hero-title gk-hero-title--compact">{headline}</h1>
            <div className="gk-hero-price-row">
              <span className="gk-hero-price">{activePrice}</span>
              {compareAtPrice ? <span className="gk-hero-compare-price">{compareAtPrice}</span> : null}
            </div>
            {subhead ? <p className="gk-hero-sub">{subhead}</p> : null}

            {variants.length > 0 ? (
              <div className="gk-hero-variants" role="group" aria-label="Select option">
                {variants.map((variant) => {
                  const isActive = variant.id === selected?.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      className="gk-hero-variant-btn"
                      aria-pressed={isActive}
                      disabled={variant.inStock === false}
                      onClick={() => setSelectedId(variant.id)}
                    >
                      {variant.swatch ? (
                        <span
                          className="gk-hero-swatch"
                          style={{ backgroundColor: variant.swatch }}
                          aria-hidden="true"
                        />
                      ) : null}
                      <span>{variant.label}</span>
                    </button>
                  );
                })}
              </div>
            ) : null}

            <div className="gk-hero-actions">
              <PremiumButton
                variant="arrow-reveal"
                type="button"
                className="gk-hero-primary-btn"
                onClick={handleAdd}
              >
                {addedState ? `Added to bag · ${activePrice}` : `Add to Cart — ${activePrice}`}
              </PremiumButton>
            </div>

            {reassurance ? <p className="gk-hero-reassurance">{reassurance}</p> : null}
            {proofLine ? <p className="gk-hero-proof">{proofLine}</p> : null}
            <span className="sr-only" role="status" aria-live="polite">
              {addedState ? `${headline} (${selected?.label ?? ""}) added to cart.` : ""}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
