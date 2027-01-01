"use client";

/**
 * Gokulraj Templates — Approved Cursor Whitelist (`components/cursors/`)
 *
 * Whitelisted patterns only (decorative fairy-dust/rainbow cursors blacklisted):
 *   1. StickySnapCursor    — morphs gently onto icon/action targets (native cursor preserved)
 *   2. CardSpotlight       — --x/--y CSS vars + border glow (revealed on hover & focus-within)
 *   3. CursorDotGrid       — reactive dot grid with hard cell cap (<= 196 cells)
 *   4. CometTrailCursor    — SVG trail of last 34 pointer positions, shrinking stroke
 *   5. ClickRippleLayer    — subtle origin click ripple
 *   6. MagnetField         — restrained fine-pointer pull
 *   7. PressToFlattenHero  — press-and-hold flattens hero stage + full non-drag button toggle
 *
 * Hover-capable fine pointers only; disabled automatically under prefers-reduced-motion.
 */

import React, { useEffect, useRef, useState } from "react";
import "./cursor-addendum.css";

/** 1. StickySnapCursor (native cursor stays visible; ring snaps smoothly to [data-snap-target]) */
export function StickySnapCursor() {
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const onMove = (e: PointerEvent) => {
      const ring = ringRef.current;
      if (!ring) return;
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-snap-target]");
      if (target) {
        const r = target.getBoundingClientRect();
        ring.style.opacity = "1";
        ring.style.width = `${r.width + 8}px`;
        ring.style.height = `${r.height + 8}px`;
        ring.style.transform = `translate3d(${r.left - 4}px, ${r.top - 4}px, 0)`;
      } else {
        ring.style.opacity = "0.55";
        ring.style.width = "18px";
        ring.style.height = "18px";
        ring.style.transform = `translate3d(${e.clientX - 9}px, ${e.clientY - 9}px, 0)`;
      }
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: 18,
        height: 18,
        borderRadius: 9999,
        border: "1.5px solid var(--color-primary, #1f5eff)",
        pointerEvents: "none",
        zIndex: 95,
        opacity: 0,
        transition: "width 160ms ease-out, height 160ms ease-out, opacity 160ms ease-out",
      }}
    />
  );
}

/** 2. CardSpotlight (--x / --y CSS custom properties + border glow) */
export function CardSpotlight({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--x", `${e.clientX - r.left}px`);
    ref.current.style.setProperty("--y", `${e.clientY - r.top}px`);
  };

  return (
    <div ref={ref} onPointerMove={onMove} className={`gk-ca-spotlight ${className}`}>
      {children}
    </div>
  );
}

/** 3. CursorDotGrid (cell count strictly capped <= 196) */
export function CursorDotGrid({
  cols = 10,
  rows = 6,
  className = "",
}: {
  cols?: number;
  rows?: number;
  className?: string;
}) {
  const safeCols = Math.min(14, Math.max(4, cols));
  const safeRows = Math.min(14, Math.max(3, rows));
  const total = Math.min(196, safeCols * safeRows);
  const gridRef = useRef<HTMLDivElement>(null);
  const [hotIdx, setHotIdx] = useState<number | null>(null);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !gridRef.current) return;
    const r = gridRef.current.getBoundingClientRect();
    const cx = Math.min(safeCols - 1, Math.max(0, Math.floor(((e.clientX - r.left) / r.width) * safeCols)));
    const cy = Math.min(safeRows - 1, Math.max(0, Math.floor(((e.clientY - r.top) / r.height) * safeRows)));
    setHotIdx(cy * safeCols + cx);
  };

  return (
    <div
      ref={gridRef}
      onPointerMove={onMove}
      onPointerLeave={() => setHotIdx(null)}
      className={`gk-ca-dot-grid ${className}`}
      style={{ gridTemplateColumns: `repeat(${safeCols}, 1fr)` }}
      aria-hidden="true"
    >
      {Array.from({ length: total }, (_, i) => {
        const isHot = hotIdx === i;
        return (
          <span
            key={i}
            className="gk-ca-dot"
            style={
              isHot
                ? { transform: "scale(2)", backgroundColor: "var(--color-primary, #1f5eff)" }
                : undefined
            }
          />
        );
      })}
    </div>
  );
}

/** 4. CometTrailCursor (SVG trail of last 34 pointer positions, shrinking stroke) */
const MAX_TRAIL_POINTS = 34;

export function CometTrailCursor({ color = "#1f5eff" }: { color?: string }) {
  const [points, setPoints] = useState<{ x: number; y: number }[]>([]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const onMove = (e: PointerEvent) => {
      setPoints((prev) => {
        const next = [...prev, { x: e.clientX, y: e.clientY }];
        return next.length > MAX_TRAIL_POINTS ? next.slice(next.length - MAX_TRAIL_POINTS) : next;
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  if (points.length < 2) return null;

  return (
    <svg
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        width: "100vw",
        height: "100vh",
        pointerEvents: "none",
        zIndex: 94,
      }}
    >
      {points.slice(1).map((pt, i) => {
        const prev = points[i];
        const ratio = (i + 1) / points.length;
        return (
          <line
            key={i}
            x1={prev.x}
            y1={prev.y}
            x2={pt.x}
            y2={pt.y}
            stroke={color}
            strokeOpacity={Number((ratio * 0.65).toFixed(2))}
            strokeWidth={Number((ratio * 4.2).toFixed(2))}
            strokeLinecap="round"
          />
        );
      })}
    </svg>
  );
}

/** 5. ClickRippleLayer */
export function ClickRippleLayer({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const [ring, setRing] = useState<{ x: number; y: number; k: number } | null>(null);

  return (
    <div
      className={`gk-ca-ripple-host ${className}`}
      onClick={(e) => {
        if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const r = e.currentTarget.getBoundingClientRect();
        setRing({ x: e.clientX - r.left, y: e.clientY - r.top, k: Date.now() });
      }}
    >
      {ring ? <span key={ring.k} className="gk-ca-ripple-ring" style={{ left: ring.x, top: ring.y }} aria-hidden="true" /> : null}
      {children}
    </div>
  );
}

/** 6. MagnetField */
export function MagnetField({
  strength = 10,
  children,
}: {
  strength?: number;
  children: React.ReactNode;
}) {
  const [offset, setOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const capped = Math.min(16, Math.max(4, strength));

  return (
    <div
      className="gk-ca-magnet"
      style={{ transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        setOffset({ x: Number((nx * capped).toFixed(1)), y: Number((ny * capped).toFixed(1)) });
      }}
      onPointerLeave={() => setOffset({ x: 0, y: 0 })}
    >
      {children}
    </div>
  );
}

/** 7. PressToFlattenHero (press-and-hold flattens stage + full non-drag button toggle equivalent) */
export function PressToFlattenHero({
  children,
  toggleLabel = "Flatten perspective",
}: {
  children: React.ReactNode;
  toggleLabel?: string;
}) {
  const [lockedFlat, setLockedFlat] = useState(false);
  const [pressedFlat, setPressedFlat] = useState(false);
  const isFlat = lockedFlat || pressedFlat;

  return (
    <div className={`gk-ca-flatten ${isFlat ? "is-flat" : ""}`}>
      <div
        className="gk-ca-flatten-stage"
        onPointerDown={() => setPressedFlat(true)}
        onPointerUp={() => setPressedFlat(false)}
        onPointerLeave={() => setPressedFlat(false)}
      >
        {children}
      </div>
      <button
        type="button"
        className="gk-ca-btn"
        aria-pressed={lockedFlat}
        onClick={() => setLockedFlat((v) => !v)}
      >
        {lockedFlat ? "Restore tilt" : toggleLabel}
      </button>
    </div>
  );
}
