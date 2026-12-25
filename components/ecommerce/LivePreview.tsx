"use client";

import React, { useState } from "react";
import type { LivePreviewProps } from "./types";
import { formatMoney } from "./helpers";
import "./ecommerce.css";

/**
 * LivePreview — product customizer with instant visual finish/swatch and optional monogram preview.
 * Uses swatches instead of dropdowns for direct visual comparison.
 */
export function LivePreview({
  productName,
  basePrice,
  swatches,
  defaultSwatchId,
  allowMonogram = false,
  monogramLabel = "Optional monogram",
  monogramMaxLength = 3,
  imageAlt,
  currency = "INR",
  locale = "en-IN",
  onChange,
  className = "",
}: LivePreviewProps) {
  const initial =
    swatches.find((s) => s.id === defaultSwatchId) ?? swatches[0];
  const [selectedId, setSelectedId] = useState(initial?.id ?? "");
  const [monogram, setMonogram] = useState("");

  const active = swatches.find((s) => s.id === selectedId) ?? initial;
  const totalPrice = basePrice + (active?.priceDelta ?? 0);

  const selectSwatch = (id: string) => {
    setSelectedId(id);
    const next = swatches.find((s) => s.id === id);
    if (next) onChange?.({ swatch: next, monogram, totalPrice: basePrice + (next.priceDelta ?? 0) });
  };

  const handleMonogram = (raw: string) => {
    const clean = raw.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, monogramMaxLength);
    setMonogram(clean);
    if (active) onChange?.({ swatch: active, monogram: clean, totalPrice });
  };

  if (!active) return null;

  return (
    <div className={`gk-ec-scope gk-ec-preview ${className}`}>
      <div className="gk-ec-preview-stage" aria-live="polite">
        {active.image ? (
          <img
            src={active.image}
            alt={imageAlt ?? `${productName} in ${active.label}`}
            width={480}
            height={360}
          />
        ) : (
          <div
            className="gk-ec-preview-garment"
            style={{ backgroundColor: active.color }}
            role="img"
            aria-label={`${productName} preview in ${active.label}`}
          >
            {active.label}
          </div>
        )}
        {allowMonogram && monogram ? (
          <span className="gk-ec-preview-monogram" aria-label={`Monogram ${monogram}`}>
            {monogram}
          </span>
        ) : null}
      </div>

      <div className="gk-ec-pdp-details">
        <div>
          <p className="gk-ec-pdp-title" style={{ fontSize: "1.35rem" }}>
            {productName}
          </p>
          <p className="gk-ec-pdp-price gk-ec-nums" style={{ marginTop: "0.3rem" }}>
            {formatMoney(totalPrice, currency, locale)}
          </p>
        </div>

        <div>
          <span className="gk-ec-label">
            Finish: <span style={{ fontWeight: 400, color: "var(--gk-ec-muted)" }}>{active.label}</span>
          </span>
          <div className="gk-ec-swatches" role="group" aria-label="Choose finish">
            {swatches.map((swatch) => (
              <button
                key={swatch.id}
                type="button"
                className="gk-ec-swatch"
                style={{ backgroundColor: swatch.color }}
                aria-label={swatch.label}
                aria-pressed={swatch.id === active.id}
                title={swatch.label}
                onClick={() => selectSwatch(swatch.id)}
              />
            ))}
          </div>
        </div>

        {allowMonogram ? (
          <div className="gk-ec-field">
            <label htmlFor="gk-ec-monogram" className="gk-ec-label">
              {monogramLabel}
            </label>
            <input
              id="gk-ec-monogram"
              type="text"
              className="gk-ec-input"
              value={monogram}
              maxLength={monogramMaxLength}
              placeholder={`Up to ${monogramMaxLength} letters`}
              onChange={(e) => handleMonogram(e.target.value)}
            />
          </div>
        ) : null}
      </div>
    </div>
  );
}
