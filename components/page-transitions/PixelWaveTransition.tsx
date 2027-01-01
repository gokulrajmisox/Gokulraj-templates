"use client";

/**
 * Gokulraj Templates — PixelWaveTransition (`components/page-transitions/`)
 *
 * Generates transition columns dynamically from a configurable count variable
 * (default 12), uses CSS `steps()` timing with subtle overlap to prevent
 * hairline flashes, checks viewport dimensions before every run, flips column
 * axis automatically between portrait and landscape, and cleans up DOM/timers
 * cleanly on completion. Never blocks navigation completion.
 */

import React, { useEffect, useState } from "react";
import "./page-transitions.css";

export interface PixelWaveTransitionProps {
  /** Increment or change this key to trigger a wave */
  transitionKey: string | number;
  /** Number of columns/strips (default 12) */
  count?: number;
  /** Color of the wave tiles (matched to destination surface) */
  color?: string;
  /** Called at peak coverage (~240ms) to swap route content cleanly underneath */
  onMidpoint?: () => void;
  /** Duration cap in ms (default 520, always <= 600ms page-nav tier) */
  durationMs?: number;
}

export function buildPixelWaveColumns(count: number): { index: number; delayMs: number }[] {
  const safeCount = Math.max(4, Math.min(24, Math.round(count)));
  return Array.from({ length: safeCount }, (_, index) => ({
    index,
    delayMs: Math.round((index / safeCount) * 140),
  }));
}

export function PixelWaveTransition({
  transitionKey,
  count = 12,
  color = "#14161a",
  onMidpoint,
  durationMs = 520,
}: PixelWaveTransitionProps) {
  const [active, setActive] = useState(false);
  const [isPortrait, setIsPortrait] = useState(false);
  const cappedDuration = Math.min(600, Math.max(240, durationMs));

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onMidpoint?.();
      return;
    }

    // Re-check viewport size & orientation before every run
    setIsPortrait(window.innerHeight > window.innerWidth);
    setActive(true);

    const midTimer = window.setTimeout(() => onMidpoint?.(), Math.round(cappedDuration * 0.46));
    const endTimer = window.setTimeout(() => setActive(false), cappedDuration + 160);

    return () => {
      window.clearTimeout(midTimer);
      window.clearTimeout(endTimer);
    };
  }, [transitionKey, cappedDuration, onMidpoint]);

  // DOM cleaned up completely once inactive
  if (!active) return null;

  const strips = buildPixelWaveColumns(count);

  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 120,
        pointerEvents: "none",
        display: "grid",
        gridTemplateColumns: isPortrait ? "1fr" : `repeat(${strips.length}, 1fr)`,
        gridTemplateRows: isPortrait ? `repeat(${strips.length}, 1fr)` : "1fr",
      }}
    >
      {strips.map((strip) => (
        <span
          key={strip.index}
          style={{
            background: color,
            // 1px overlap prevents hairline flashes between adjacent strips
            margin: isPortrait ? "-0.5px 0" : "0 -0.5px",
            transformOrigin: isPortrait ? "left center" : "bottom center",
            animation: `gk-pt-pixel-wave ${cappedDuration}ms steps(5, end) ${strip.delayMs}ms both`,
          }}
        />
      ))}
      <style>{`
        @keyframes gk-pt-pixel-wave {
          0%   { opacity: 0; transform: scaleY(0); }
          45%  { opacity: 1; transform: scaleY(1); }
          60%  { opacity: 1; transform: scaleY(1); }
          100% { opacity: 0; transform: scaleY(0); }
        }
      `}</style>
    </div>
  );
}
