"use client";

/**
 * Gokulraj Templates — Premium Detail Layer (`components/detail-layer/`)
 *
 * Implements the 7 finishing layers with strict performance & a11y guardrails:
 *   1. SectionFlowBridge     (shared background / mask / overlap section flow)
 *   2. ViewTransitionLink    (View Transitions API with clean instant fallback)
 *   3. DepthParallaxLayer    (transform-only parallax, disabled on reduced-motion & low-end mobile)
 *   4. ChoreographedReveal   (selective staggered reveal; never hides content if observer fails)
 *   5. CursorReactiveSurface (fine-pointer glow/reaction only; full touch & keyboard parity)
 *   6. MediaEntranceFrame    (scale + clip-path hero/feature media entrance)
 */

import React, { useEffect, useRef, useState } from "react";
import "./detail-layer.css";

/** 1. SectionFlowBridge */
export function SectionFlowBridge({
  mode = "overlap",
  surface,
  children,
  className = "",
}: {
  mode?: "overlap" | "mask" | "blend";
  surface?: string;
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (mode !== "mask" || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onScroll = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const p = Math.max(0, Math.min(1, (vh - r.top) / (vh * 0.6)));
      el.style.setProperty("--gk-dl-edge", `${Math.round((1 - p) * 44)}px`);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [mode]);

  return (
    <div
      ref={ref}
      className={`gk-dl-flow gk-dl-flow--${mode} ${className}`}
      style={surface ? { background: surface } : undefined}
    >
      {children}
    </div>
  );
}

/** 2. ViewTransitionLink */
export function ViewTransitionLink({
  href,
  onNavigate,
  children,
  className = "",
}: {
  href: string;
  onNavigate: (href: string) => void;
  children: React.ReactNode;
  className?: string;
}) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => unknown;
    };
    if (!reduced && typeof doc.startViewTransition === "function") {
      doc.startViewTransition(() => onNavigate(href));
    } else {
      onNavigate(href);
    }
  };

  return (
    <a href={href} onClick={handleClick} className={`gk-dl-vt-link ${className}`}>
      {children}
    </a>
  );
}

/** 3. DepthParallaxLayer (transform-only, auto-disabled on reduced-motion & low-end mobile) */
export function DepthParallaxLayer({
  speed = 0.14,
  maxOffsetPx = 32,
  children,
  className = "",
}: {
  speed?: number;
  maxOffsetPx?: number;
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const lowCores = typeof navigator !== "undefined" && (navigator.hardwareConcurrency || 8) <= 4;
    if (reduced || (coarse && lowCores)) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const center = r.top + r.height / 2 - window.innerHeight / 2;
      const offset = Math.max(-maxOffsetPx, Math.min(maxOffsetPx, center * speed));
      el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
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
  }, [speed, maxOffsetPx]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/** 4. ChoreographedReveal (content stays visible by default until mounted, never permanently hidden) */
export function ChoreographedReveal({
  delayMs = 0,
  children,
  className = "",
}: {
  delayMs?: number;
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (typeof window === "undefined" || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;
    setReady(true);
    setVisible(false);
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setVisible(true);
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-ready={ready ? "true" : "false"}
      className={`gk-dl-reveal ${visible ? "is-visible" : ""} ${className}`}
      style={{ transitionDelay: `${delayMs}ms` }}
    >
      {children}
    </div>
  );
}

/** 5. CursorReactiveSurface (fine-pointer glow only; full touch & keyboard parity) */
export function CursorReactiveSurface({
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
    ref.current.style.setProperty("--gk-cx", `${e.clientX - r.left}px`);
    ref.current.style.setProperty("--gk-cy", `${e.clientY - r.top}px`);
  };

  return (
    <div ref={ref} onPointerMove={onMove} className={`gk-dl-cursor-surface ${className}`}>
      {children}
    </div>
  );
}

/** 6. MediaEntranceFrame (scale + clip-path reveal for hero/editorial media) */
export function MediaEntranceFrame({
  aspectRatio = "16 / 10",
  children,
  className = "",
}: {
  aspectRatio?: string;
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (typeof window === "undefined" || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;
    setReady(true);
    setVisible(false);
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) setVisible(true);
      },
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-ready={ready ? "true" : "false"}
      className={`gk-dl-media-frame ${visible ? "is-visible" : ""} ${className}`}
      style={{ aspectRatio }}
    >
      <div className="gk-dl-media-inner">{children}</div>
    </div>
  );
}
