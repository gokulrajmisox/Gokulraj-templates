"use client";

import React from "react";
import type { StickyActionBarProps } from "./types";
import { formatMoney } from "./helpers";
import "./ecommerce.css";

/**
 * StickyActionBar — keeps price + the mirrored primary CTA reachable while scrolling.
 * Pairs with OnePrimaryButton: it repeats the single primary action without adding competing buttons.
 */
export function StickyActionBar({
  title,
  price,
  currency = "INR",
  locale = "en-IN",
  note,
  ctaLabel,
  onCtaClick,
  busy = false,
  confirmed = false,
  disabled = false,
  visible = true,
  className = "",
}: StickyActionBarProps) {
  return (
    <div
      className={`gk-ec-scope gk-ec-sticky ${visible ? "" : "is-hidden"} ${className}`}
      role="region"
      aria-label={`Quick action for ${title}`}
      aria-hidden={!visible}
    >
      <div className="gk-ec-sticky-info">
        <span className="gk-ec-sticky-title">{title}</span>
        <span className="gk-ec-sticky-price gk-ec-nums">
          {formatMoney(price, currency, locale)}
          {note ? <span className="gk-ec-sticky-note"> · {note}</span> : null}
        </span>
      </div>
      <button
        type="button"
        className={`gk-ec-btn-primary ${confirmed ? "is-ok gk-ec-confirmed" : ""}`}
        onClick={onCtaClick}
        disabled={disabled || busy}
        aria-busy={busy}
        tabIndex={visible ? 0 : -1}
      >
        {confirmed ? (
          <svg className="gk-ec-check" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 13l4 4L19 7" />
          </svg>
        ) : null}
        <span>{busy ? "Working…" : confirmed ? "Added" : ctaLabel}</span>
      </button>
    </div>
  );
}
