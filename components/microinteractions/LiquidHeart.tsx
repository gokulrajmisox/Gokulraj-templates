"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import type { LiquidHeartProps } from "./types";
import "./microinteractions.css";

/**
 * LiquidHeart — accessible favorite toggle that fills upward with an animated
 * SVG liquid wave crest, tactile pop, and radial splash droplets, then settles calm.
 */
export function LiquidHeart({
  pressed,
  defaultPressed = false,
  onChange,
  count,
  label = "Save to favorites",
  disabled = false,
  className = "",
}: LiquidHeartProps) {
  const clipId = useId().replace(/:/g, "");
  const isControlled = typeof pressed === "boolean";
  const [inner, setInner] = useState(defaultPressed);
  const [splashing, setSplashing] = useState(false);
  const timerRef = useRef<number | null>(null);
  const active = isControlled ? pressed : inner;

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const toggle = () => {
    if (disabled) return;
    const next = !active;
    if (!isControlled) setInner(next);
    onChange?.(next);
    if (next) {
      setSplashing(false);
      window.requestAnimationFrame(() => setSplashing(true));
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setSplashing(false), 440);
    } else {
      setSplashing(false);
    }
  };

  return (
    <button
      type="button"
      disabled={disabled}
      aria-pressed={active}
      aria-label={label}
      data-splashing={splashing ? "true" : "false"}
      className={`gk-mi-heart ${className}`.trim()}
      onClick={toggle}
    >
      <span className="gk-mi-heart-glyph" aria-hidden="true">
        <span className="gk-mi-heart-ring" />
        <svg viewBox="0 0 24 24" width="22" height="22" className="gk-mi-heart-svg">
          <defs>
            <clipPath id={clipId}>
              <path d="M12 20.6c-.3 0-.6-.1-.8-.3C7.1 17 2.8 13.4 2.8 8.9 2.8 5.9 5.1 3.7 7.9 3.7c1.7 0 3.2.8 4.1 2.1.9-1.3 2.4-2.1 4.1-2.1 2.8 0 5.1 2.2 5.1 5.2 0 4.5-4.3 8.1-8.4 11.4-.2.2-.5.3-.8.3z" />
            </clipPath>
          </defs>
          <g clipPath={`url(#${clipId})`}>
            <g className="gk-mi-heart-liquid">
              <path
                className="gk-mi-heart-wave"
                d="M-24 6 Q-18 2 -12 6 T0 6 T12 6 T24 6 T36 6 T48 6 L48 30 L-24 30 Z"
                fill="currentColor"
              />
            </g>
          </g>
          <path
            d="M12 20.6c-.3 0-.6-.1-.8-.3C7.1 17 2.8 13.4 2.8 8.9 2.8 5.9 5.1 3.7 7.9 3.7c1.7 0 3.2.8 4.1 2.1.9-1.3 2.4-2.1 4.1-2.1 2.8 0 5.1 2.2 5.1 5.2 0 4.5-4.3 8.1-8.4 11.4-.2.2-.5.3-.8.3z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
        <svg viewBox="0 0 36 36" className="gk-mi-heart-splash">
          <circle cx="18" cy="3" r="1.8" fill="currentColor" />
          <circle cx="5" cy="11" r="1.6" fill="currentColor" />
          <circle cx="31" cy="11" r="1.6" fill="currentColor" />
          <circle cx="6" cy="25" r="1.5" fill="currentColor" />
          <circle cx="30" cy="25" r="1.5" fill="currentColor" />
          <circle cx="18" cy="33" r="1.5" fill="currentColor" />
        </svg>
      </span>
      {typeof count === "number" && <span className="gk-mi-heart-count">{count}</span>}
    </button>
  );
}
