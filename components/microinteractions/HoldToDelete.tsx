"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import type { HoldToDeleteProps } from "./types";
import "./microinteractions.css";

/**
 * HoldToDelete — progress fills smoothly while held (pointer or Space/Enter);
 * releasing before 100% smoothly reverses back to 0 and cancels deletion.
 */
export function HoldToDelete({
  onConfirm,
  label = "Hold to delete",
  confirmingLabel = "Keep holding…",
  confirmedLabel = "Deleted",
  holdMs = 1100,
  disabled = false,
  className = "",
}: HoldToDeleteProps) {
  const [progress, setProgress] = useState(0);
  const [holding, setHolding] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const progressRef = useRef(0);
  const holdingRef = useRef(false);
  const confirmedRef = useRef(false);
  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);

  const stopLoop = useCallback(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const step = useCallback(
    (now: number) => {
      if (!lastTimeRef.current) lastTimeRef.current = now;
      const dt = Math.min(64, now - lastTimeRef.current);
      lastTimeRef.current = now;

      if (holdingRef.current && !confirmedRef.current) {
        progressRef.current = Math.min(1, progressRef.current + dt / Math.max(250, holdMs));
        setProgress(progressRef.current);
        if (progressRef.current >= 1) {
          confirmedRef.current = true;
          holdingRef.current = false;
          setHolding(false);
          setConfirmed(true);
          onConfirm();
          stopLoop();
          return;
        }
        rafRef.current = window.requestAnimationFrame(step);
      } else if (!holdingRef.current && !confirmedRef.current) {
        // Reverses smoothly on release (~2.6x faster unwind)
        progressRef.current = Math.max(0, progressRef.current - (dt / Math.max(200, holdMs)) * 2.6);
        setProgress(progressRef.current);
        if (progressRef.current > 0) {
          rafRef.current = window.requestAnimationFrame(step);
        } else {
          stopLoop();
        }
      }
    },
    [holdMs, onConfirm, stopLoop]
  );

  const beginHold = useCallback(() => {
    if (disabled || confirmedRef.current || holdingRef.current) return;
    holdingRef.current = true;
    setHolding(true);
    lastTimeRef.current = 0;
    stopLoop();
    rafRef.current = window.requestAnimationFrame(step);
  }, [disabled, step, stopLoop]);

  const endHold = useCallback(() => {
    if (!holdingRef.current) return;
    holdingRef.current = false;
    setHolding(false);
    lastTimeRef.current = 0;
    if (!confirmedRef.current && progressRef.current > 0) {
      stopLoop();
      rafRef.current = window.requestAnimationFrame(step);
    }
  }, [step, stopLoop]);

  useEffect(() => stopLoop, [stopLoop]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if ((e.key === " " || e.key === "Enter") && !e.repeat) {
      e.preventDefault();
      beginHold();
    } else if (e.key === "Escape") {
      endHold();
    }
  };

  const handleKeyUp = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      endHold();
    }
  };

  const currentLabel = confirmed ? confirmedLabel : holding ? confirmingLabel : label;

  return (
    <button
      type="button"
      disabled={disabled}
      data-confirmed={confirmed ? "true" : "false"}
      aria-label={`${currentLabel}${holding ? `, ${Math.round(progress * 100)} percent` : ""}`}
      className={`gk-mi-btn gk-mi-hold ${className}`.trim()}
      style={{ ["--gk-mi-hold-progress" as string]: progress }}
      onPointerDown={(e) => {
        if (e.button !== 0 && e.pointerType === "mouse") return;
        e.currentTarget.setPointerCapture?.(e.pointerId);
        beginHold();
      }}
      onPointerUp={endHold}
      onPointerCancel={endHold}
      onBlur={endHold}
      onKeyDown={handleKeyDown}
      onKeyUp={handleKeyUp}
      onClick={(e) => e.preventDefault()}
    >
      <span className="gk-mi-hold-fill" aria-hidden="true" />
      <span className="gk-mi-hold-text" aria-live="polite">
        {currentLabel}
      </span>
    </button>
  );
}
