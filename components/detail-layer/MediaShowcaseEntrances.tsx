"use client";

/**
 * Gokulraj Templates — Media Showcase Entrances (`components/detail-layer/`)
 *
 * 1. SvgMaskReveal    — brand-shape SVG clip/mask grows on scroll (scroll-scrubbed, NOT 1600ms timed)
 * 2. TypeAsMaskHero   — bold display typography acting as a clean mask over moving/editorial media
 * 3. PixelStepReveal  — mosaic tile steps 18 → 15 → 12 → 9 → clear (distinct from BlurHash placeholder)
 * 4. KeyholeIntro     — capped non-LCP keyhole circle reveal, skipped on repeat visit & reduced-motion
 */

import React, { useEffect, useRef, useState } from "react";
import "./detail-layer.css";

/** 1. SvgMaskReveal (scroll-scrubbed circle/diamond/pill brand mask) */
export function SvgMaskReveal({
  src,
  alt,
  aspectRatio = "16 / 9",
  className = "",
}: {
  src: string;
  alt: string;
  aspectRatio?: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--gk-mask-r", "120%");
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const p = Math.max(0, Math.min(1, (vh * 0.9 - r.top) / (vh * 0.65)));
      el.style.setProperty("--gk-mask-r", `${(24 + p * 86).toFixed(1)}%`);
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
    <div ref={ref} className={`gk-dl-svg-mask ${className}`} style={{ aspectRatio }}>
      <img src={src} alt={alt} width={1600} height={900} loading="lazy" />
    </div>
  );
}

/** 2. TypeAsMaskHero (named hero archetype) */
export function TypeAsMaskHero({
  wordmark,
  subtitle,
  mediaSrc,
  className = "",
}: {
  wordmark: string;
  subtitle?: string;
  mediaSrc: string;
  className?: string;
}) {
  return (
    <section className={`gk-dl-type-mask-hero ${className}`} aria-label={wordmark}>
      <h1
        className="gk-dl-type-mask-word"
        style={{ backgroundImage: `url(${mediaSrc})` }}
      >
        {wordmark}
      </h1>
      {subtitle ? <p className="gk-dl-type-mask-sub">{subtitle}</p> : null}
    </section>
  );
}

/** 3. PixelStepReveal (stepped mosaic 18 → 15 → 12 → 9 → clear, distinct from BlurHash) */
const PIXEL_STEPS = [18, 15, 12, 9, 0] as const;

export function PixelStepReveal({
  src,
  alt,
  width = 1200,
  height = 800,
  aspectRatio = "3 / 2",
  className = "",
}: {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  aspectRatio?: string;
  className?: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDone(true);
      return;
    }
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = src;

    let stepIdx = 0;
    let timer: number | null = null;

    const drawStep = () => {
      const canvas = canvasRef.current;
      if (!canvas || !img.complete || img.naturalWidth === 0) return;
      const tile = PIXEL_STEPS[stepIdx];
      if (!tile) {
        setDone(true);
        return;
      }
      const w = canvas.width;
      const h = canvas.height;
      const cols = Math.max(4, tile);
      const rows = Math.max(3, Math.round((cols * h) / w));
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(img, 0, 0, cols, rows);
      ctx.drawImage(canvas, 0, 0, cols, rows, 0, 0, w, h);
      stepIdx += 1;
      timer = window.setTimeout(drawStep, 75);
    };

    img.onload = () => drawStep();
    img.onerror = () => setDone(true);
    return () => {
      if (timer !== null) window.clearTimeout(timer);
    };
  }, [src]);

  return (
    <div ref={wrapRef} className={`gk-dl-pixel-reveal ${done ? "is-clear" : ""} ${className}`} style={{ aspectRatio }}>
      <img src={src} alt={alt} width={width} height={height} loading="lazy" />
      {!done ? <canvas ref={canvasRef} width={360} height={240} className="gk-dl-pixel-canvas" aria-hidden="true" /> : null}
    </div>
  );
}

/** 4. KeyholeIntro (non-LCP capped reveal, skipped on repeat visit & reduced-motion) */
export function KeyholeIntro({
  storageKey = "gk-intro-seen",
  children,
}: {
  storageKey?: string;
  children: React.ReactNode;
}) {
  const [phase, setPhase] = useState<"open" | "expanding">("open");

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    try {
      if (window.sessionStorage.getItem(storageKey) === "1") return;
      window.sessionStorage.setItem(storageKey, "1");
    } catch {
      // sessionStorage unavailable
    }
    setPhase("expanding");
    const t = window.setTimeout(() => setPhase("open"), 460);
    return () => window.clearTimeout(t);
  }, [storageKey]);

  return (
    <div className={`gk-dl-keyhole ${phase === "expanding" ? "is-expanding" : "is-open"}`}>
      {children}
    </div>
  );
}
