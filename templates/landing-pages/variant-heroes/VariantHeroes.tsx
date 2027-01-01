"use client";

/**
 * Gokulraj Templates — Product-Variant Hero Archetypes (5 Templates)
 *
 *   1. ColorwayVariantHero   — hardware/apparel colorway switcher mutating specs & price
 *   2. BeverageFlavorHero    — drink flavor cycler mutating botanical notes, calories & palette
 *   3. SneakerBoldTypeHero   — monumental model code + colorway switcher mutating weight & cushioning
 *   4. GalleryScrollHero     — horizontal scroll gallery switching real edition data
 *   5. PortfolioVariantHero  — discipline/project variant switcher mutating role, year & deliverables
 *
 * IMPORTANT: Does NOT override Section 1.0's ban on the default 3-image rotating
 * poster switcher — use ONLY when the product/subject genuinely has selectable variants.
 */

import React, { useState } from "react";
import "./variant-heroes.css";

export interface ProductVariantOption {
  id: string;
  name: string;
  swatchHex: string;
  surfaceHex: string;
  accentHex: string;
  headline: string;
  priceFormatted: string;
  summary: string;
  image: string;
  imageAlt: string;
  specs: { label: string; value: string }[];
}

function VariantHeroBase({
  brand,
  variants,
  ctaLabel,
  onSelectCta,
  boldCode,
  selectorLabel,
}: {
  brand: string;
  variants: ProductVariantOption[];
  ctaLabel: string;
  onSelectCta?: (variant: ProductVariantOption) => void;
  boldCode?: string;
  selectorLabel: string;
}) {
  const [idx, setIdx] = useState(0);
  const current = variants[idx] ?? variants[0];
  if (!current) return null;

  return (
    <section
      className="gk-vh-scope"
      aria-label={`${brand} ${selectorLabel}`}
      style={
        {
          "--vh-bg": current.surfaceHex,
          "--vh-accent": current.accentHex,
        } as React.CSSProperties
      }
    >
      <div className="gk-vh-grid">
        <div style={{ display: "grid", gap: 20 }}>
          <span style={{ fontSize: "0.86rem", letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--vh-muted)" }}>
            {boldCode ? `${brand} · ${boldCode}` : brand}
          </span>
          <h1 className="gk-vh-title">{current.headline}</h1>
          <p className="gk-vh-price">{current.priceFormatted}</p>
          <p style={{ margin: 0, maxWidth: "48ch", color: "var(--vh-muted)", lineHeight: 1.55 }}>
            {current.summary}
          </p>

          <dl className="gk-vh-specs">
            {current.specs.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>

          <div className="gk-vh-pills" role="group" aria-label={selectorLabel}>
            {variants.map((v, i) => (
              <button
                key={v.id}
                type="button"
                className="gk-vh-pill"
                aria-pressed={i === idx}
                onClick={() => setIdx(i)}
              >
                <span
                  aria-hidden="true"
                  style={{ width: 12, height: 12, borderRadius: 9999, background: v.swatchHex, border: "1px solid rgba(255,255,255,0.35)" }}
                />
                {v.name}
              </button>
            ))}
          </div>

          <button type="button" className="gk-vh-cta" onClick={() => onSelectCta?.(current)}>
            {ctaLabel}
          </button>
        </div>

        <div className="gk-vh-media">
          <img
            src={current.image}
            alt={current.imageAlt}
            width={1200}
            height={1500}
            loading="eager"
          />
        </div>
      </div>
    </section>
  );
}

/** 1. Product Colorway Hero */
export function ColorwayVariantHero({
  brand,
  variants,
  ctaLabel = "Select finish",
  onSelectCta,
}: {
  brand: string;
  variants: ProductVariantOption[];
  ctaLabel?: string;
  onSelectCta?: (v: ProductVariantOption) => void;
}) {
  return (
    <VariantHeroBase
      brand={brand}
      variants={variants}
      ctaLabel={ctaLabel}
      onSelectCta={onSelectCta}
      selectorLabel="Colorway options"
    />
  );
}

/** 2. Beverage Flavor Hero */
export function BeverageFlavorHero({
  brand,
  variants,
  ctaLabel = "Order pack",
  onSelectCta,
}: {
  brand: string;
  variants: ProductVariantOption[];
  ctaLabel?: string;
  onSelectCta?: (v: ProductVariantOption) => void;
}) {
  return (
    <VariantHeroBase
      brand={brand}
      variants={variants}
      ctaLabel={ctaLabel}
      onSelectCta={onSelectCta}
      selectorLabel="Flavor editions"
    />
  );
}

/** 3. Sneaker Bold-Type Hero */
export function SneakerBoldTypeHero({
  brand,
  modelCode,
  variants,
  ctaLabel = "Choose size",
  onSelectCta,
}: {
  brand: string;
  modelCode: string;
  variants: ProductVariantOption[];
  ctaLabel?: string;
  onSelectCta?: (v: ProductVariantOption) => void;
}) {
  return (
    <VariantHeroBase
      brand={brand}
      boldCode={modelCode}
      variants={variants}
      ctaLabel={ctaLabel}
      onSelectCta={onSelectCta}
      selectorLabel="Sneaker colorways"
    />
  );
}

/** 4. Gallery Scroll Hero */
export function GalleryScrollHero({
  brand,
  variants,
  ctaLabel = "Inspect edition",
  onSelectCta,
}: {
  brand: string;
  variants: ProductVariantOption[];
  ctaLabel?: string;
  onSelectCta?: (v: ProductVariantOption) => void;
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = variants[activeIdx] ?? variants[0];
  if (!current) return null;

  return (
    <section
      className="gk-vh-scope"
      aria-label={`${brand} edition gallery`}
      style={{ "--vh-bg": current.surfaceHex, "--vh-accent": current.accentHex } as React.CSSProperties}
    >
      <div style={{ maxWidth: 1280, width: "100%", margin: "0 auto", display: "grid", gap: 28 }}>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: 20 }}>
          <div style={{ display: "grid", gap: 8 }}>
            <span style={{ fontSize: "0.86rem", color: "var(--vh-muted)" }}>{brand}</span>
            <h1 className="gk-vh-title">{current.headline}</h1>
          </div>
          <div style={{ display: "grid", gap: 10, justifyItems: "end" }}>
            <p className="gk-vh-price">{current.priceFormatted}</p>
            <button type="button" className="gk-vh-cta" onClick={() => onSelectCta?.(current)}>
              {ctaLabel}
            </button>
          </div>
        </div>

        <div className="gk-vh-gallery-rail" role="list" aria-label="Scrollable editions">
          {variants.map((v, i) => (
            <button
              key={v.id}
              type="button"
              className="gk-vh-gallery-item"
              aria-pressed={i === activeIdx}
              onClick={() => setActiveIdx(i)}
              style={i === activeIdx ? { borderColor: "var(--vh-accent)" } : undefined}
            >
              <div style={{ aspectRatio: "16 / 10", overflow: "hidden" }}>
                <img src={v.image} alt={v.imageAlt} width={800} height={500} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              </div>
              <div style={{ padding: 16, display: "flex", justifyContent: "space-between", gap: 12 }}>
                <strong>{v.name}</strong>
                <span style={{ fontVariantNumeric: "tabular-nums slashed-zero", color: "var(--vh-muted)" }}>{v.priceFormatted}</span>
              </div>
            </button>
          ))}
        </div>

        <dl className="gk-vh-specs">
          {current.specs.map((s) => (
            <div key={s.label}>
              <dt>{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/** 5. Portfolio Variant Hero */
export function PortfolioVariantHero({
  studioName,
  variants,
  ctaLabel = "Read case study",
  onSelectCta,
}: {
  studioName: string;
  variants: ProductVariantOption[];
  ctaLabel?: string;
  onSelectCta?: (v: ProductVariantOption) => void;
}) {
  return (
    <VariantHeroBase
      brand={studioName}
      variants={variants}
      ctaLabel={ctaLabel}
      onSelectCta={onSelectCta}
      selectorLabel="Featured case studies"
    />
  );
}
