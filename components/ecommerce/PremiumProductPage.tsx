"use client";

import React, { useState } from "react";
import type { PremiumProductPageProps } from "./types";
import { formatMoney } from "./helpers";
import { OnePrimaryButton } from "./OnePrimaryButton";
import { TotalPriceUpfront } from "./TotalPriceUpfront";
import { SizeAdvisor } from "./SizeAdvisor";
import { RecentlyViewed } from "./RecentlyViewed";
import "./ecommerce.css";

/**
 * PremiumProductPage — perceived-value template with product page killers banned:
 * - No stacked sale banners or bestseller badge clutter
 * - No crossed-out price + coupon noise
 * - Swatches instead of dropdowns for color/finish
 * - Product photo framed with generous breathing room
 * - No fake countdown timers or emoji trust rows
 * - Single restrained primary CTA (specs sit cleanly below)
 */
export function PremiumProductPage({
  brandName,
  title,
  subtitle,
  price,
  shippingEstimate = 0,
  currency = "INR",
  locale = "en-IN",
  image,
  imageAlt,
  swatches,
  sizes,
  description,
  specs,
  careNote,
  deliveryNote = "Estimated dispatch within 2 business days.",
  ctaLabel = "Add to bag",
  sizeAdvisorChart,
  recentlyViewed = [],
  onAddToBag,
  className = "",
}: PremiumProductPageProps) {
  const [selectedSwatchId, setSelectedSwatchId] = useState(swatches[0]?.id ?? "");
  const [selectedSize, setSelectedSize] = useState(sizes[0] ?? "");
  const [added, setAdded] = useState(false);

  const activeSwatch = swatches.find((s) => s.id === selectedSwatchId) ?? swatches[0];
  const displayPrice = price + (activeSwatch?.priceDelta ?? 0);

  const handleAdd = () => {
    if (!activeSwatch) return;
    onAddToBag?.({ swatch: activeSwatch, size: selectedSize });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  };

  return (
    <article className={`gk-ec-scope gk-ec-pdp ${className}`}>
      <div className="gk-ec-pdp-main">
        <div className="gk-ec-pdp-media">
          {activeSwatch?.image || image ? (
            <img
              src={activeSwatch?.image ?? image}
              alt={imageAlt ?? `${title} in ${activeSwatch?.label ?? "default finish"}`}
              width={640}
              height={800}
            />
          ) : (
            <div
              className="gk-ec-preview-garment"
              style={{ backgroundColor: activeSwatch?.color ?? "#2f3b36" }}
              role="img"
              aria-label={title}
            >
              {brandName}
            </div>
          )}
        </div>

        <div className="gk-ec-pdp-details">
          <div>
            <p className="gk-ec-pdp-brand">{brandName}</p>
            <h1 className="gk-ec-pdp-title">{title}</h1>
            <p className="gk-ec-helper" style={{ margin: "0.4rem 0 0" }}>
              {subtitle}
            </p>
          </div>

          <p className="gk-ec-pdp-price">
            {formatMoney(displayPrice, currency, locale)}
          </p>

          {swatches.length > 0 ? (
            <div>
              <span className="gk-ec-label">
                Color:{" "}
                <span style={{ fontWeight: 400, color: "var(--gk-ec-muted)" }}>
                  {activeSwatch?.label}
                </span>
              </span>
              <div className="gk-ec-swatches" role="group" aria-label="Color options">
                {swatches.map((swatch) => (
                  <button
                    key={swatch.id}
                    type="button"
                    className="gk-ec-swatch"
                    style={{ backgroundColor: swatch.color }}
                    aria-label={swatch.label}
                    aria-pressed={swatch.id === activeSwatch?.id}
                    title={swatch.label}
                    onClick={() => setSelectedSwatchId(swatch.id)}
                  />
                ))}
              </div>
            </div>
          ) : null}

          {sizes.length > 0 ? (
            <div>
              <span className="gk-ec-label">Size</span>
              <div className="gk-ec-pdp-sizes" role="group" aria-label="Size options" style={{ marginTop: "0.4rem" }}>
                {sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    className="gk-ec-size-btn"
                    aria-pressed={selectedSize === size}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          <OnePrimaryButton
            primaryLabel={ctaLabel}
            confirmed={added}
            confirmedLabel="Added to bag"
            onPrimaryClick={handleAdd}
            note={deliveryNote}
          />

          <TotalPriceUpfront
            subtotal={displayPrice}
            shipping={shippingEstimate}
            currency={currency}
            locale={locale}
            estimateNote="Total shown upfront before checkout."
          />
        </div>
      </div>

      <section aria-label="Product description and specifications">
        <p style={{ maxWidth: "62ch", margin: "0 0 1.25rem", color: "var(--gk-ec-fg)" }}>
          {description}
        </p>
        <dl className="gk-ec-pdp-specs" style={{ margin: 0 }}>
          {specs.map((row) => (
            <div key={row.label} className="gk-ec-spec-row">
              <dt>{row.label}</dt>
              <dd>{row.value}</dd>
            </div>
          ))}
        </dl>
        {careNote ? (
          <p className="gk-ec-helper" style={{ marginTop: "1rem" }}>
            {careNote}
          </p>
        ) : null}
      </section>

      <details>
        <summary className="gk-ec-label" style={{ cursor: "pointer", minHeight: "44px", display: "flex", alignItems: "center" }}>
          Not sure about sizing? Open the private Size Advisor
        </summary>
        <div style={{ marginTop: "0.75rem" }}>
          <SizeAdvisor
            sizeChart={sizeAdvisorChart}
            onRecommend={({ size }) => {
              if (sizes.includes(size)) setSelectedSize(size);
            }}
          />
        </div>
      </details>

      {recentlyViewed.length > 0 ? (
        <RecentlyViewed
          items={recentlyViewed}
          currency={currency}
          locale={locale}
        />
      ) : null}
    </article>
  );
}
