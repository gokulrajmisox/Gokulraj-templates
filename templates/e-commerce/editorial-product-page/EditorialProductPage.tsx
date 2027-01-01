"use client";

/**
 * Gokulraj Templates — EditorialProductPage (8-Decision Subtraction Audit)
 *
 * Ships all 8 perceived-value decisions working together:
 *   1. Shoppable tags pinned on the photo
 *   2. Subtle motion
 *   3. Large-scale HDR imagery (verified Pexels HDR default when user provides none)
 *   4. Subject cut-out breaking the box
 *   5. Sticky side purchase panel
 *   6. Custom editorial typography
 *   7. Limited palette
 *   8. Generous whitespace
 *
 * Supports optional `auditDisabled` flags so teams can run the Subtraction Audit
 * by removing each decision one at a time.
 */

import React, { useState } from "react";
import "./editorial-pdp.css";

export interface ShoppableTag {
  id: string;
  xPercent: number;
  yPercent: number;
  label: string;
  detail: string;
  priceNote?: string;
}

export interface EditorialProductSwatch {
  id: string;
  label: string;
  hex: string;
  image?: string;
}

export interface EditorialProductPageProps {
  brand: string;
  title: string;
  priceFormatted: string;
  description: string;
  heroImage?: string;
  heroImageAlt?: string;
  cutoutImage?: string;
  cutoutAlt?: string;
  tags: ShoppableTag[];
  swatches: EditorialProductSwatch[];
  reassuranceNote?: string;
  onAddToBag?: (swatchId: string) => void;
  /** Optional Subtraction Audit overrides — toggle any decision off to verify it earns its place */
  auditDisabled?: Partial<{
    tags: boolean;
    cutout: boolean;
    stickyPanel: boolean;
    whitespace: boolean;
  }>;
}

const DEFAULT_HDR_HERO =
  "https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=2400";
const DEFAULT_HDR_CUTOUT =
  "https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=900";

export function EditorialProductPage({
  brand,
  title,
  priceFormatted,
  description,
  heroImage = DEFAULT_HDR_HERO,
  heroImageAlt = title,
  cutoutImage = DEFAULT_HDR_CUTOUT,
  cutoutAlt = `${title} material detail`,
  tags,
  swatches,
  reassuranceNote = "Ships in 48 hours · Free 14-day returns.",
  onAddToBag,
  auditDisabled = {},
}: EditorialProductPageProps) {
  const [selectedSwatch, setSelectedSwatch] = useState(swatches[0]?.id ?? "");
  const [activeTagId, setActiveTagId] = useState<string | null>(tags[0]?.id ?? null);
  const [added, setAdded] = useState(false);

  const activeSwatchObj = swatches.find((s) => s.id === selectedSwatch) ?? swatches[0];
  const activeTag = tags.find((t) => t.id === activeTagId) ?? null;

  const handleAdd = () => {
    onAddToBag?.(selectedSwatch);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  };

  return (
    <article
      className="gk-epdp"
      style={auditDisabled.whitespace ? { padding: "16px" } : undefined}
    >
      <div className="gk-epdp-grid">
        <div className="gk-epdp-gallery">
          <div className="gk-epdp-hero-frame">
            <img
              src={activeSwatchObj?.image ?? heroImage}
              alt={heroImageAlt}
              width={1600}
              height={2000}
              loading="eager"
              className="gk-epdp-hero-photo"
            />

            {!auditDisabled.tags
              ? tags.map((tag, idx) => (
                  <button
                    key={tag.id}
                    type="button"
                    className="gk-epdp-pin"
                    style={{ left: `${tag.xPercent}%`, top: `${tag.yPercent}%` }}
                    aria-label={`Inspect ${tag.label}`}
                    aria-expanded={activeTagId === tag.id}
                    onClick={() => setActiveTagId((curr) => (curr === tag.id ? null : tag.id))}
                  >
                    <span className="gk-epdp-pin-dot">{idx + 1}</span>
                  </button>
                ))
              : null}

            {!auditDisabled.tags && activeTag ? (
              <div className="gk-epdp-pin-card" role="status" aria-live="polite">
                <strong>{activeTag.label}</strong>
                <span style={{ fontSize: "0.86rem", color: "var(--color-muted)" }}>{activeTag.detail}</span>
                {activeTag.priceNote ? (
                  <span style={{ fontSize: "0.84rem", fontWeight: 600, fontVariantNumeric: "tabular-nums slashed-zero" }}>
                    {activeTag.priceNote}
                  </span>
                ) : null}
              </div>
            ) : null}

            {!auditDisabled.cutout ? (
              <div className="gk-epdp-cutout">
                <img src={cutoutImage} alt={cutoutAlt} width={420} height={420} loading="lazy" />
              </div>
            ) : null}
          </div>
        </div>

        <aside
          className="gk-epdp-panel"
          style={auditDisabled.stickyPanel ? { position: "static" } : undefined}
          aria-label="Purchase options"
        >
          <div style={{ display: "grid", gap: 8 }}>
            <span style={{ fontSize: "0.84rem", color: "var(--color-muted)", letterSpacing: "0.06em", textTransform: "uppercase" }}>
              {brand}
            </span>
            <h1 className="gk-epdp-title">{title}</h1>
            <p className="gk-epdp-price">{priceFormatted}</p>
          </div>

          <p style={{ margin: 0, color: "var(--color-muted)", lineHeight: 1.6 }}>{description}</p>

          {swatches.length > 0 ? (
            <div style={{ display: "grid", gap: 10 }}>
              <span style={{ fontSize: "0.88rem", fontWeight: 600 }}>
                Finish: {activeSwatchObj?.label}
              </span>
              <div className="gk-epdp-swatches" role="group" aria-label="Color finish">
                {swatches.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    className="gk-epdp-swatch"
                    aria-label={s.label}
                    aria-pressed={s.id === selectedSwatch}
                    onClick={() => setSelectedSwatch(s.id)}
                  >
                    <span style={{ background: s.hex }} />
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          <div style={{ display: "grid", gap: 8 }}>
            <button type="button" className="gk-epdp-cta" onClick={handleAdd} aria-live="polite">
              {added ? "Added to bag" : "Add to bag"}
            </button>
            <p style={{ margin: 0, fontSize: "0.84rem", color: "var(--color-muted)", textAlign: "center" }}>
              {reassuranceNote}
            </p>
          </div>
        </aside>
      </div>
    </article>
  );
}
