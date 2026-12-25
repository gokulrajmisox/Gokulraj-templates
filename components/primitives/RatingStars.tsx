"use client";
/** Gokulraj Templates — RatingStars */
import React, { useState } from "react";
import "./primitives.css";

export interface RatingStarsProps {
  max?: number;
  value?: number;
  defaultValue?: number;
  onChange?: (rating: number) => void;
  ariaLabel?: string;
  readOnly?: boolean;
}

export function RatingStars({ max = 5, value: ctrl, defaultValue = 0, onChange, ariaLabel = "Rating", readOnly = false }: RatingStarsProps) {
  const [internal, setInternal] = useState(defaultValue);
  const [hover, setHover] = useState<number | null>(null);
  const val = ctrl ?? internal;
  const display = hover ?? val;

  return (
    <div className="gk-pr-scope gk-pr-stars" role="radiogroup" aria-label={ariaLabel} onMouseLeave={() => setHover(null)}>
      {Array.from({ length: max }, (_, idx) => {
        const star = idx + 1;
        return (
          <button
            key={star}
            type="button"
            role="radio"
            disabled={readOnly}
            aria-checked={val === star}
            aria-label={`${star} of ${max} stars`}
            data-filled={star <= display ? "true" : "false"}
            className="gk-pr-star"
            onMouseEnter={() => !readOnly && setHover(star)}
            onClick={() => { if (!readOnly) { if (ctrl === undefined) setInternal(star); onChange?.(star); } }}
          >
            {star <= display ? "★" : "☆"}
          </button>
        );
      })}
    </div>
  );
}
