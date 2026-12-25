"use client";

import React from "react";
import type { OnePrimaryButtonProps } from "./types";
import "./ecommerce.css";

/**
 * OnePrimaryButton — enforces one dominant action per view (Hick's Law + $30K rules).
 * Includes busy-label lock (no double-submit) and pulse-to-confirm checkmark (Module 12).
 */
export function OnePrimaryButton({
  primaryLabel,
  onPrimaryClick,
  primaryType = "button",
  busy = false,
  busyLabel = "Saving…",
  confirmed = false,
  confirmedLabel = "Saved",
  disabled = false,
  secondaryLabel,
  onSecondaryClick,
  secondaryHref,
  note,
  className = "",
}: OnePrimaryButtonProps) {
  return (
    <div className={`gk-ec-scope gk-ec-opb ${className}`}>
      <button
        type={primaryType}
        className={`gk-ec-btn-primary ${confirmed ? "is-ok gk-ec-confirmed" : ""}`}
        onClick={onPrimaryClick}
        disabled={disabled || busy}
        aria-busy={busy}
      >
        {confirmed ? (
          <svg className="gk-ec-check" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 13l4 4L19 7" />
          </svg>
        ) : null}
        <span>{busy ? busyLabel : confirmed ? confirmedLabel : primaryLabel}</span>
      </button>

      {secondaryLabel ? (
        secondaryHref ? (
          <a href={secondaryHref} className="gk-ec-btn-secondary">
            {secondaryLabel}
          </a>
        ) : (
          <button
            type="button"
            className="gk-ec-btn-secondary"
            onClick={onSecondaryClick}
          >
            {secondaryLabel}
          </button>
        )
      ) : null}

      {note ? <p className="gk-ec-opb-note">{note}</p> : null}
    </div>
  );
}
