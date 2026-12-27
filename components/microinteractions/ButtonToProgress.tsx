"use client";

import React from "react";
import type { ButtonToProgressProps } from "./types";
import "./microinteractions.css";

/**
 * ButtonToProgress — button becomes its own inline progress bar, then settles
 * into a completion/error action with a ~2px blur icon crossfade.
 */
export function ButtonToProgress({
  label,
  progressLabel = "Working…",
  doneLabel = "Done",
  errorLabel = "Retry",
  progress = 0,
  state = "idle",
  onAction,
  onReset,
  disabled = false,
  className = "",
}: ButtonToProgressProps) {
  const clamped = Math.max(0, Math.min(100, progress));
  const isBusy = state === "progress";
  const text =
    state === "progress"
      ? `${progressLabel} ${Math.round(clamped)}%`
      : state === "done"
        ? doneLabel
        : state === "error"
          ? errorLabel
          : label;

  const handleClick = () => {
    if (disabled || isBusy) return;
    if (state === "done" && onReset) onReset();
    else onAction?.();
  };

  return (
    <button
      type="button"
      disabled={disabled || isBusy}
      aria-busy={isBusy}
      data-state={state}
      className={`gk-mi-btn gk-mi-progress-btn ${className}`.trim()}
      onClick={handleClick}
    >
      {state === "progress" && (
        <span
          className="gk-mi-progress-track"
          role="progressbar"
          aria-valuenow={Math.round(clamped)}
          aria-valuemin={0}
          aria-valuemax={100}
          style={{ transform: `scaleX(${clamped / 100})` }}
        />
      )}
      <span className="gk-mi-btn-label" style={{ position: "relative", zIndex: 1 }}>
        <span className="gk-mi-icon-swap" aria-hidden="true">
          <span className="gk-mi-icon-slot" data-active={state === "idle" ? "true" : "false"}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="gk-mi-icon-slot" data-active={state === "done" ? "true" : "false"}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8.5l3.2 3.2L13 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="gk-mi-icon-slot" data-active={state === "error" ? "true" : "false"}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M4.5 4.5l7 7M11.5 4.5l-7 7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            </svg>
          </span>
        </span>
        <span aria-live="polite" style={{ fontVariantNumeric: "tabular-nums" }}>
          {text}
        </span>
      </span>
    </button>
  );
}
