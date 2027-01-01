"use client";

/**
 * Gokulraj Templates — Waiting / Loader Module (16 Code-Drawn Specimens)
 *
 * Pure CSS / SVG / Canvas specimens (zero GIFs):
 *   1. CometRingLoader       9. CheckMorphLoader
 *   2. ElasticDotsLoader    10. ButtonMorphLoader
 *   3. LiquidFillLoader     11. HourglassFlipLoader
 *   4. OdometerLoader       12. InfinityTraceLoader
 *   5. SkeletonSweepLoader  13. CardShuffleLoader
 *   6. HalftoneBlobLoader   14. GridRippleLoader
 *   7. TiltedOrbitLoader    15. ThinkingTextLoader
 *   8. PulseBarsLoader      16. NewtonsCradleLoader
 *
 * Waiting UX guardrails:
 *   - Delays showing by 300ms by default (`delayMs`) to avoid flash on fast waits
 *   - Exposes `role="status"`, `aria-busy`, and polite live text
 *   - Static progress indicator under `prefers-reduced-motion: reduce`
 */

import React from "react";
import type {
  BaseLoaderProps,
  ButtonMorphLoaderProps,
  ProgressLoaderProps,
  ThinkingTextLoaderProps,
} from "./types";
import { useDelayedVisibility } from "./useDelayedVisibility";
import "./loaders.css";

function LoaderShell({
  label = "Loading",
  loading = true,
  delayMs = 300,
  className = "",
  style,
  children,
}: BaseLoaderProps & { children: React.ReactNode }) {
  const show = useDelayedVisibility(loading, delayMs);
  if (!show) return null;
  return (
    <div
      className={`gk-ld-scope ${className}`}
      style={style}
      role="status"
      aria-live="polite"
      aria-busy={loading}
    >
      {children}
      <span className="gk-ld-static-pill">{label}</span>
      <span className="gk-ld-sr">{label}</span>
    </div>
  );
}

/** 1. Comet Ring */
export function CometRingLoader({ size = 40, ...rest }: BaseLoaderProps) {
  return (
    <LoaderShell {...rest} className={`gk-ld-comet ${rest.className ?? ""}`}>
      <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
        <defs>
          <linearGradient id="gk-comet-g" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0" />
            <stop offset="100%" stopColor="var(--gk-ld-accent, #1f5eff)" stopOpacity="1" />
          </linearGradient>
        </defs>
        <circle cx="20" cy="20" r="15" fill="none" stroke="var(--gk-ld-line)" strokeWidth="3.5" />
        <path d="M 20 5 A 15 15 0 0 1 35 20" fill="none" stroke="url(#gk-comet-g)" strokeWidth="3.5" strokeLinecap="round" />
      </svg>
    </LoaderShell>
  );
}

/** 2. Elastic Dots */
export function ElasticDotsLoader(props: BaseLoaderProps) {
  return (
    <LoaderShell {...props}>
      <span className="gk-ld-dots" aria-hidden="true">
        <span />
        <span />
        <span />
      </span>
    </LoaderShell>
  );
}

/** 3. Liquid Fill (determinate progress) */
export function LiquidFillLoader({ progress, size = 56, label, ...rest }: ProgressLoaderProps) {
  const clamped = Math.max(0, Math.min(100, Math.round(progress)));
  return (
    <LoaderShell {...rest} label={label ?? `Loading ${clamped}%`}>
      <div
        className="gk-ld-liquid"
        style={{ width: size, height: size }}
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div className="gk-ld-liquid-fill" style={{ height: `${clamped}%` }} />
        <span className="gk-ld-liquid-val">{clamped}%</span>
      </div>
    </LoaderShell>
  );
}

/** 4. Odometer (determinate rolling digits) */
export function OdometerLoader({ progress, label, ...rest }: ProgressLoaderProps) {
  const clamped = Math.max(0, Math.min(100, Math.round(progress)));
  const digits = String(clamped).padStart(2, "0").split("");
  return (
    <LoaderShell {...rest} label={label ?? `Progress ${clamped}%`}>
      <span className="gk-ld-odo" aria-hidden="true">
        {digits.map((ch, i) => {
          const n = Number(ch);
          return (
            <span key={i} className="gk-ld-odo-slot">
              <span
                className="gk-ld-odo-reel"
                style={{ transform: `translateY(${-n * 10}%)` }}
              >
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => (
                  <span key={d}>{d}</span>
                ))}
              </span>
            </span>
          );
        })}
        <span>%</span>
      </span>
    </LoaderShell>
  );
}

/** 5. Skeleton Sweep */
export function SkeletonSweepLoader(props: BaseLoaderProps) {
  return (
    <LoaderShell {...props} label={props.label ?? "Loading content"}>
      <div className="gk-ld-skel" aria-hidden="true">
        <div className="gk-ld-skel-bar gk-ld-skel-bar--title" />
        <div className="gk-ld-skel-bar" />
        <div className="gk-ld-skel-bar gk-ld-skel-bar--short" />
      </div>
    </LoaderShell>
  );
}

/** 6. Halftone Blob */
export function HalftoneBlobLoader(props: BaseLoaderProps) {
  const delays = [0, 80, 160, 240, 120, 40, 120, 200, 200, 120, 40, 120, 240, 160, 80, 0];
  return (
    <LoaderShell {...props}>
      <div className="gk-ld-halftone-blob" aria-hidden="true">
        {delays.map((d, i) => (
          <span key={i} style={{ animationDelay: `${d}ms` }} />
        ))}
      </div>
    </LoaderShell>
  );
}

/** 7. Tilted Orbit */
export function TiltedOrbitLoader({ size = 44, ...rest }: BaseLoaderProps) {
  return (
    <LoaderShell {...rest}>
      <div className="gk-ld-orbit" style={{ width: size, height: size }} aria-hidden="true">
        <span className="gk-ld-orbit-ring" />
        <span className="gk-ld-orbit-core" />
      </div>
    </LoaderShell>
  );
}

/** 8. Pulse Bars */
export function PulseBarsLoader(props: BaseLoaderProps) {
  return (
    <LoaderShell {...props}>
      <div className="gk-ld-bars" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>
    </LoaderShell>
  );
}

/** 9. Check Morph (circle closes → tick draws) */
export function CheckMorphLoader({
  done = false,
  size = 40,
  ...rest
}: BaseLoaderProps & { done?: boolean }) {
  return (
    <LoaderShell {...rest} loading={true} label={done ? "Completed" : rest.label ?? "Verifying"}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 40 40"
        className={`gk-ld-check ${done ? "is-done" : ""}`}
        aria-hidden="true"
      >
        <circle
          cx="20"
          cy="20"
          r="16"
          fill="none"
          stroke={done ? "#157347" : "var(--gk-ld-accent)"}
          strokeWidth="3"
          className="gk-ld-check-circle"
        />
        <path
          d="M12.5 20.5 L18 25.5 L28 14.5"
          fill="none"
          stroke="#157347"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="gk-ld-check-tick"
        />
      </svg>
    </LoaderShell>
  );
}

/** 10. Button Morph (Label → Spinner → Check) */
export function ButtonMorphLoader({
  idleLabel,
  loadingLabel = "Saving…",
  doneLabel = "Saved",
  state,
  onClick,
  disabled = false,
  className = "",
}: ButtonMorphLoaderProps) {
  return (
    <button
      type="button"
      className={`gk-ld-scope gk-ld-btn-morph ${className}`}
      data-state={state}
      disabled={disabled || state === "loading"}
      aria-busy={state === "loading"}
      onClick={onClick}
    >
      {state === "loading" ? (
        <>
          <svg width="16" height="16" viewBox="0 0 24 24" className="gk-ld-comet" aria-hidden="true">
            <circle cx="12" cy="12" r="9" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="2.5" />
            <path d="M12 3 A9 9 0 0 1 21 12" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
          <span>{loadingLabel}</span>
        </>
      ) : state === "done" ? (
        <>
          <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 13l4 4L19 7" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span>{doneLabel}</span>
        </>
      ) : (
        <span>{idleLabel}</span>
      )}
    </button>
  );
}

/** 11. Hourglass Flip */
export function HourglassFlipLoader({ size = 36, ...rest }: BaseLoaderProps) {
  return (
    <LoaderShell {...rest} className={`gk-ld-hourglass ${rest.className ?? ""}`}>
      <svg width={size} height={size} viewBox="0 0 36 36" aria-hidden="true">
        <path
          d="M9 5 H27 M9 31 H27 M11 5 C11 13 18 15 18 18 C18 21 11 23 11 31 M25 5 C25 13 18 15 18 18 C18 21 25 23 25 31"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
    </LoaderShell>
  );
}

/** 12. Infinity Trace */
export function InfinityTraceLoader({ size = 56, ...rest }: BaseLoaderProps) {
  return (
    <LoaderShell {...rest}>
      <svg width={size} height={Math.round(size * 0.54)} viewBox="0 0 64 34" aria-hidden="true">
        <path
          d="M17 25 C10 25 7 21 7 17 C7 13 10 9 17 9 C24 9 30 25 47 25 C54 25 57 21 57 17 C57 13 54 9 47 9 C40 9 34 25 17 25 Z"
          fill="none"
          stroke="var(--gk-ld-line)"
          strokeWidth="3"
        />
        <path
          d="M17 25 C10 25 7 21 7 17 C7 13 10 9 17 9 C24 9 30 25 47 25 C54 25 57 21 57 17 C57 13 54 9 47 9 C40 9 34 25 17 25 Z"
          fill="none"
          stroke="var(--gk-ld-accent)"
          strokeWidth="3"
          strokeLinecap="round"
          className="gk-ld-infinity-stroke"
        />
      </svg>
    </LoaderShell>
  );
}

/** 13. Card Shuffle */
export function CardShuffleLoader(props: BaseLoaderProps) {
  return (
    <LoaderShell {...props}>
      <div className="gk-ld-shuffle" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
    </LoaderShell>
  );
}

/** 14. Grid Ripple */
export function GridRippleLoader(props: BaseLoaderProps) {
  const wave = [0, 100, 200, 100, 200, 300, 200, 300, 400];
  return (
    <LoaderShell {...props}>
      <div className="gk-ld-grid" aria-hidden="true">
        {wave.map((d, i) => (
          <span key={i} style={{ animationDelay: `${d}ms` }} />
        ))}
      </div>
    </LoaderShell>
  );
}

/** 15. Thinking Text (honest AI pipeline status) */
export function ThinkingTextLoader({
  steps,
  activeStep = 0,
  ...rest
}: ThinkingTextLoaderProps) {
  const text = steps[Math.min(Math.max(0, activeStep), Math.max(0, steps.length - 1))] ?? "Working…";
  return (
    <LoaderShell {...rest} label={text}>
      <span className="gk-ld-thinking">
        <span className="gk-ld-thinking-text">{text}</span>
      </span>
    </LoaderShell>
  );
}

/** 16. Newton's Cradle */
export function NewtonsCradleLoader(props: BaseLoaderProps) {
  return (
    <LoaderShell {...props}>
      <div className="gk-ld-cradle" aria-hidden="true">
        <span className="gk-ld-cradle-arm" />
        <span className="gk-ld-cradle-arm" />
        <span className="gk-ld-cradle-arm" />
        <span className="gk-ld-cradle-arm" />
      </div>
    </LoaderShell>
  );
}
