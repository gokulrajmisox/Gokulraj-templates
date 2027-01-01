"use client";

/**
 * Gokulraj Templates — Button Feedback Specimen Taxonomy (`components/specimens/`)
 *
 * Complements `components/buttons/GokulrajButtons.tsx` by organizing tactile
 * button responses by feedback family:
 *   press-down | ripple | jelly | magnetic | 3d-tilt | echo-ring | peel |
 *   hold-to-confirm | slide-to-unlock | like-burst | stepper | share-split |
 *   search-expand | state-confirm (Copy→Copied, Send→Sent)
 */

import React, { useRef, useState } from "react";
import "./specimens.css";

export type FeedbackButtonVariant =
  | "press-down"
  | "ripple"
  | "jelly"
  | "magnetic"
  | "3d-tilt"
  | "echo-ring"
  | "peel";

export function FeedbackButton({
  variant = "press-down",
  children,
  onClick,
  className = "",
}: {
  variant?: FeedbackButtonVariant;
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}) {
  const [ripple, setRipple] = useState<{ x: number; y: number; k: number } | null>(null);
  const [pulsing, setPulsing] = useState(false);
  const [transform, setTransform] = useState<string | undefined>(undefined);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (variant === "ripple") {
      const r = e.currentTarget.getBoundingClientRect();
      setRipple({ x: e.clientX - r.left, y: e.clientY - r.top, k: Date.now() });
    }
    if (variant === "echo-ring") {
      setPulsing(false);
      window.requestAnimationFrame(() => setPulsing(true));
      window.setTimeout(() => setPulsing(false), 380);
    }
    onClick?.();
  };

  const handleMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== "mouse") return;
    if (variant !== "magnetic" && variant !== "3d-tilt") return;
    const r = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    if (variant === "magnetic") {
      setTransform(`translate3d(${(nx * 10).toFixed(1)}px, ${(ny * 8).toFixed(1)}px, 0)`);
    } else {
      setTransform(`perspective(500px) rotateX(${(-ny * 12).toFixed(1)}deg) rotateY(${(nx * 14).toFixed(1)}deg)`);
    }
  };

  return (
    <button
      type="button"
      className={`gk-sp-scope gk-sp-btn gk-sp-btn--${variant} ${className}`}
      data-pulsing={pulsing ? "true" : "false"}
      style={transform ? { transform } : undefined}
      onClick={handleClick}
      onPointerMove={handleMove}
      onPointerLeave={() => setTransform(undefined)}
    >
      {ripple ? (
        <span
          key={ripple.k}
          className="gk-sp-ripple-dot"
          style={{ left: ripple.x, top: ripple.y }}
          aria-hidden="true"
        />
      ) : null}
      {children}
    </button>
  );
}

/** State-Confirmation Label Button (e.g., Copy → Copied, Send → Sent) */
export function StateConfirmButton({
  idleLabel = "Copy",
  confirmedLabel = "Copied",
  onConfirm,
}: {
  idleLabel?: string;
  confirmedLabel?: string;
  onConfirm?: () => void;
}) {
  const [done, setDone] = useState(false);

  const trigger = () => {
    onConfirm?.();
    setDone(true);
    window.setTimeout(() => setDone(false), 1800);
  };

  return (
    <button type="button" className="gk-sp-scope gk-sp-btn gk-sp-btn--primary" onClick={trigger} aria-live="polite">
      {done ? confirmedLabel : idleLabel}
    </button>
  );
}

/** Hold-to-Confirm Commitment Button */
export function HoldToConfirmButton({
  label = "Hold to confirm",
  confirmedLabel = "Confirmed",
  durationMs = 900,
  onConfirm,
}: {
  label?: string;
  confirmedLabel?: string;
  durationMs?: number;
  onConfirm?: () => void;
}) {
  const [pct, setPct] = useState(0);
  const [done, setDone] = useState(false);
  const timerRef = useRef<number | null>(null);

  const stop = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setPct((p) => (p >= 100 ? 100 : 0));
  };

  const start = () => {
    if (done) return;
    const step = 100 / Math.max(1, durationMs / 30);
    timerRef.current = window.setInterval(() => {
      setPct((p) => {
        const next = Math.min(100, p + step);
        if (next >= 100) {
          stop();
          setDone(true);
          onConfirm?.();
        }
        return next;
      });
    }, 30);
  };

  return (
    <button
      type="button"
      className="gk-sp-scope gk-sp-btn"
      onPointerDown={start}
      onPointerUp={stop}
      onPointerLeave={stop}
      onKeyDown={(e) => {
        if ((e.key === "Enter" || e.key === " ") && !e.repeat) start();
      }}
      onKeyUp={stop}
      aria-live="polite"
    >
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          width: `${pct}%`,
          background: "rgba(31, 94, 255, 0.22)",
          transition: "width 30ms linear",
        }}
      />
      <span style={{ position: "relative", zIndex: 1 }}>{done ? confirmedLabel : label}</span>
    </button>
  );
}

/** Slide-to-Unlock with Full Keyboard Range Alternative */
export function SlideToUnlockButton({
  label = "Slide to confirm",
  unlockedLabel = "Confirmed",
  onUnlock,
}: {
  label?: string;
  unlockedLabel?: string;
  onUnlock?: () => void;
}) {
  const [val, setVal] = useState(0);
  const [unlocked, setUnlocked] = useState(false);

  const onChange = (next: number) => {
    if (unlocked) return;
    setVal(next);
    if (next >= 96) {
      setUnlocked(true);
      setVal(100);
      onUnlock?.();
    }
  };

  return (
    <div className="gk-sp-scope gk-sp-slide-track">
      <input
        type="range"
        min={0}
        max={100}
        value={val}
        aria-label={label}
        onChange={(e) => onChange(Number(e.target.value))}
        onPointerUp={() => {
          if (!unlocked && val < 96) setVal(0);
        }}
        style={{ width: "100%", height: "100%", cursor: "pointer", accentColor: "var(--gk-sp-accent)" }}
      />
      <span
        style={{
          position: "absolute",
          inset: 0,
          display: "grid",
          placeItems: "center",
          pointerEvents: "none",
          fontSize: "0.82rem",
          fontWeight: 600,
          color: "var(--gk-sp-muted)",
        }}
      >
        {unlocked ? unlockedLabel : label}
      </span>
    </div>
  );
}

/** Numeric Stepper, Like Burst, Share Split & Search Expand */
export function StepperControl({
  value,
  min = 0,
  max = 99,
  onChange,
}: {
  value: number;
  min?: number;
  max?: number;
  onChange: (next: number) => void;
}) {
  return (
    <div className="gk-sp-scope" role="group" aria-label="Quantity stepper" style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
      <button type="button" className="gk-sp-btn" disabled={value <= min} onClick={() => onChange(Math.max(min, value - 1))} aria-label="Decrease">
        −
      </button>
      <span style={{ minWidth: 32, textAlign: "center", fontWeight: 700, fontVariantNumeric: "tabular-nums slashed-zero" }}>
        {value}
      </span>
      <button type="button" className="gk-sp-btn" disabled={value >= max} onClick={() => onChange(Math.min(max, value + 1))} aria-label="Increase">
        +
      </button>
    </div>
  );
}

export function LikeBurstButton({ initialCount = 12 }: { initialCount?: number }) {
  const [liked, setLiked] = useState(false);
  return (
    <button
      type="button"
      className="gk-sp-scope gk-sp-btn gk-sp-btn--jelly"
      aria-pressed={liked}
      onClick={() => setLiked((v) => !v)}
      style={liked ? { borderColor: "#d6336c", color: "#d6336c" } : undefined}
    >
      <span aria-hidden="true">{liked ? "♥" : "♡"}</span>
      <span style={{ fontVariantNumeric: "tabular-nums slashed-zero" }}>{initialCount + (liked ? 1 : 0)}</span>
    </button>
  );
}

export function ShareSplitButton({ onSelect }: { onSelect?: (channel: string) => void }) {
  const [open, setOpen] = useState(false);
  const channels = ["Copy link", "Email", "Message"];
  return (
    <div className="gk-sp-scope" style={{ display: "inline-flex", flexWrap: "wrap", gap: 6 }}>
      {!open ? (
        <button type="button" className="gk-sp-btn" onClick={() => setOpen(true)} aria-expanded={false}>
          Share
        </button>
      ) : (
        <>
          {channels.map((ch) => (
            <button
              key={ch}
              type="button"
              className="gk-sp-btn"
              onClick={() => {
                onSelect?.(ch);
                setOpen(false);
              }}
            >
              {ch}
            </button>
          ))}
          <button type="button" className="gk-sp-btn" onClick={() => setOpen(false)} aria-label="Close share options">
            Close
          </button>
        </>
      )}
    </div>
  );
}

export function SearchExpandButton({ onSearch }: { onSearch?: (q: string) => void }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  return (
    <form
      className="gk-sp-scope"
      onSubmit={(e) => {
        e.preventDefault();
        onSearch?.(query);
      }}
      style={{ display: "inline-flex", alignItems: "center", gap: 6 }}
    >
      {open ? (
        <>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search items"
            aria-label="Search items"
            style={{ minHeight: 44, padding: "0 14px", borderRadius: 12, border: "1px solid var(--gk-sp-line)", font: "inherit" }}
          />
          <button type="submit" className="gk-sp-btn gk-sp-btn--primary">
            Find
          </button>
          <button type="button" className="gk-sp-btn" onClick={() => setOpen(false)}>
            Close
          </button>
        </>
      ) : (
        <button type="button" className="gk-sp-btn" onClick={() => setOpen(true)} aria-expanded={false}>
          Search
        </button>
      )}
    </form>
  );
}
