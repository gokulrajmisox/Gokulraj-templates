"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import type { LiquidHeartProps } from "./types";
import "./microinteractions.css";

/**
 * LiquidHeart — accessible favorite toggle that fills upward like liquid with
 * a small splash cue, then settles calmly.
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
      timerRef.current = window.setTimeout(() => setSplashing(false), 300);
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
        <svg viewBox="0 0 24 24" width="22" height="22">
          <defs>
            <clipPath id={clipId}>
              <path d="M12 20.5s-7.2-4.6-9.1-8.7C1.5 8.8 3.2 5.3 6.8 5.1c1.9-.1 3.6.9 5.2 2.7 1.6-1.8 3.3-2.8 5.2-2.7 3.6.2 5.3 3.7 3.9 6.7-1.9 4.1-9.1 8.7-9.1 8.7z" />
            </clipPath>
          </defs>
          <path
            d="M12 20.5s-7.2-4.6-9.1-8.7C1.5 8.8 3.2 5.3 6.8 5.1c1.9-.1 3.6.9 5.2 2.7 1.6-1.8 3.3-2.8 5.2-2.7 3.6.2 5.3 3.7 3.9 6.7-1.9 4.1-9.1 8.7-9.1 8.7z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <rect
            x="0"
            y="0"
            width="24"
            height="24"
            fill="currentColor"
            clipPath={`url(#${clipId})`}
            className="gk-mi-heart-liquid"
          />
        </svg>
        <svg viewBox="0 0 32 32" className="gk-mi-heart-splash">
          <circle cx="16" cy="3" r="1.6" fill="currentColor" />
          <circle cx="5" cy="10" r="1.4" fill="currentColor" />
          <circle cx="27" cy="10" r="1.4" fill="currentColor" />
          <circle cx="9" cy="28" r="1.3" fill="currentColor" />
          <circle cx="23" cy="28" r="1.3" fill="currentColor" />
        </svg>
      </span>
      {typeof count === "number" && <span>{count}</span>}
    </button>
  );
}
