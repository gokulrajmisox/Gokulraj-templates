"use client";

/**
 * Gokulraj Templates — Section Transitions Addendum (`components/detail-layer/`)
 *
 * 1. StickyStack           — CSS-only 100svh sticky panels, opaque backgrounds, DOM order covers (zero z-index hacks)
 * 2. ExpandingPanel        — scrubbed scale(0.6) + borderRadius(48) + opacity(0) → full-bleed natural
 * 3. PinnedSwap            — pinned panels crossfade y:-40 out / y:40 in (~100px/step hard cap; unpinned on mobile/reduced-motion)
 * 4. SectionEdge           — bubble, pixel, or diagonal animated divider between sections
 * 5. WordOpacityManifesto  — scrubbed word-by-word opacity 0.15 → 1 (0.1 stagger weight, capped end distance)
 */

import React, { useEffect, useRef, useState } from "react";
import "./detail-layer.css";

export interface StickyStackPanel {
  id: string;
  surface: string;
  ink?: string;
  content: React.ReactNode;
}

/** 1. StickyStack (Pure CSS, DOM order covers, zero z-index hacks) */
export function StickyStack({
  panels,
  className = "",
}: {
  panels: StickyStackPanel[];
  className?: string;
}) {
  return (
    <div className={`gk-dl-sticky-stack ${className}`}>
      {panels.map((p) => (
        <section
          key={p.id}
          id={p.id}
          className="gk-dl-sticky-panel"
          style={{ background: p.surface, color: p.ink ?? "inherit" }}
        >
          {p.content}
        </section>
      ))}
    </div>
  );
}

/** 2. ExpandingPanel (start "top bottom", end "center center") */
export function ExpandingPanel({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--gk-ep-scale", "1");
      el.style.setProperty("--gk-ep-rad", "0px");
      el.style.setProperty("--gk-ep-op", "1");
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      // start: "top bottom" (r.top === vh), end: "center center" (r.top + r.height/2 === vh/2)
      const startTop = vh;
      const endTop = vh * 0.5 - r.height * 0.5;
      const span = Math.max(120, startTop - endTop);
      const p = Math.max(0, Math.min(1, (startTop - r.top) / span));
      el.style.setProperty("--gk-ep-scale", (0.6 + p * 0.4).toFixed(3));
      el.style.setProperty("--gk-ep-rad", `${Math.round((1 - p) * 48)}px`);
      el.style.setProperty("--gk-ep-op", p.toFixed(3));
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div ref={ref} className={`gk-dl-expanding-panel ${className}`}>
      {children}
    </div>
  );
}

/** 3. PinnedSwap (~100px/step hard cap; unpinned on mobile & reduced-motion) */
export interface PinnedSwapStep {
  id: string;
  title: string;
  body: string;
}

export function PinnedSwap({
  steps,
  scrollPerStepPx = 100,
  className = "",
}: {
  steps: PinnedSwapStep[];
  /** Capped at max 120px per step to enforce pin budget */
  scrollPerStepPx?: number;
  className?: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [unpinned, setUnpinned] = useState(false);

  const clampedStepPx = Math.min(120, Math.max(80, scrollPerStepPx));
  const totalBudgetPx = Math.min(480, clampedStepPx * Math.max(1, steps.length));

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const narrow = window.innerWidth < 768;
    if (reduced || narrow) {
      setUnpinned(true);
      return;
    }
    setUnpinned(false);
    const onScroll = () => {
      const el = wrapRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const traveled = Math.max(0, -r.top);
      const idx = Math.min(steps.length - 1, Math.floor(traveled / clampedStepPx));
      setActive(idx);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [steps.length, clampedStepPx]);

  if (unpinned) {
    return (
      <div className={`gk-dl-pinned-stack-fallback ${className}`}>
        {steps.map((s) => (
          <article key={s.id} className="gk-dl-pinned-card">
            <h3 style={{ margin: "0 0 6px" }}>{s.title}</h3>
            <p style={{ margin: 0 }}>{s.body}</p>
          </article>
        ))}
      </div>
    );
  }

  return (
    <div
      ref={wrapRef}
      className={`gk-dl-pinned-wrap ${className}`}
      style={{ minHeight: `calc(100svh + ${totalBudgetPx}px)` }}
    >
      <div className="gk-dl-pinned-stage">
        {steps.map((s, idx) => {
          const state = idx === active ? "active" : idx < active ? "past" : "future";
          return (
            <article key={s.id} className={`gk-dl-pinned-slide is-${state}`} aria-hidden={idx !== active}>
              <h3 style={{ margin: "0 0 8px", fontSize: "clamp(1.6rem, 3.2vw, 2.4rem)" }}>{s.title}</h3>
              <p style={{ margin: 0, maxWidth: "56ch" }}>{s.body}</p>
            </article>
          );
        })}
      </div>
    </div>
  );
}

/** 4. SectionEdge (bubble | pixel | diagonal divider) */
export function SectionEdge({
  variant = "diagonal",
  topColor = "#111214",
  bottomColor = "#f4f5f7",
}: {
  variant?: "bubble" | "pixel" | "diagonal";
  topColor?: string;
  bottomColor?: string;
}) {
  return (
    <div
      className="gk-dl-edge"
      style={{ background: topColor }}
      aria-hidden="true"
    >
      {variant === "bubble" ? (
        <svg viewBox="0 0 1200 72" preserveAspectRatio="none" className="gk-dl-edge-svg">
          <path d="M0 72 V34 Q300 0 600 34 T1200 34 V72 Z" fill={bottomColor} />
        </svg>
      ) : variant === "pixel" ? (
        <svg viewBox="0 0 1200 48" preserveAspectRatio="none" className="gk-dl-edge-svg">
          <path
            d="M0 48 V24 H100 V12 H200 V32 H320 V8 H440 V28 H560 V16 H700 V34 H840 V10 H980 V26 H1100 V14 H1200 V48 Z"
            fill={bottomColor}
          />
        </svg>
      ) : (
        <svg viewBox="0 0 1200 64" preserveAspectRatio="none" className="gk-dl-edge-svg">
          <polygon points="0,64 1200,0 1200,64" fill={bottomColor} />
        </svg>
      )}
    </div>
  );
}

/** 5. WordOpacityManifesto (words 0.15 → 1, stagger 0.1, capped scroll span) */
export function WordOpacityManifesto({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [progress, setProgress] = useState(1);
  const words = text.split(/\s+/).filter(Boolean);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setProgress(1);
      return;
    }
    const onScroll = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      // Capped smooth reading window
      const p = Math.max(0, Math.min(1, (vh * 0.85 - r.top) / Math.min(480, vh * 0.65)));
      setProgress(p);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <p ref={ref} className={`gk-dl-manifesto ${className}`}>
      {words.map((word, idx) => {
        const threshold = (idx / Math.max(1, words.length)) * 0.9;
        const local = Math.max(0, Math.min(1, (progress - threshold) / 0.18));
        const op = 0.15 + local * 0.85;
        return (
          <span key={`${word}-${idx}`} style={{ opacity: Number(op.toFixed(2)) }}>
            {word}{" "}
          </span>
        );
      })}
    </p>
  );
}
