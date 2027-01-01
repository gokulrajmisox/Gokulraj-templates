"use client";

/**
 * Gokulraj Templates — Subtle Parallax Addendum (`components/detail-layer/`)
 *
 * Depth ordering: far slower, near faster; FLAT vs DEEP acceptance test
 * ("gentle, never dizzy"). Reduced motion disables all parallax completely.
 *
 * 1. InnerImageParallax — counter-translating image inside clipped frame w/ overscan (capped travel, 60vh banned)
 * 2. ColumnWrapGallery  — multi-column scroll gallery w/ per-column speed + wrap; reduces columns on mobile
 * 3. FloatingOverText   — legibility-budgeted floating accent media over editorial copy
 * 4. DataSpeedLayer     — declarative data-speed API (starting ratio 2:3:5) for scroll & fine-pointer mouse
 */

import React, { useEffect, useRef } from "react";
import "./detail-layer.css";

/** 1. InnerImageParallax (travel capped <= 32px; overscan 114%) */
export function InnerImageParallax({
  src,
  alt,
  width = 1600,
  height = 1000,
  aspectRatio = "16 / 10",
  maxTravelPx = 28,
  className = "",
}: {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  aspectRatio?: string;
  /** Strictly capped <= 40px (60vh showpiece travel is banned as default) */
  maxTravelPx?: number;
  className?: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const safeCap = Math.min(40, Math.max(8, maxTravelPx));

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const wrap = wrapRef.current;
      const img = imgRef.current;
      if (!wrap || !img) return;
      const r = wrap.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const norm = Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / (vh * 0.7)));
      img.style.transform = `translate3d(0, ${(norm * -safeCap).toFixed(1)}px, 0) scale(1.14)`;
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
  }, [safeCap]);

  return (
    <div ref={wrapRef} className={`gk-dl-inner-px ${className}`} style={{ aspectRatio }}>
      <img ref={imgRef} src={src} alt={alt} width={width} height={height} loading="lazy" />
    </div>
  );
}

/** 2. ColumnWrapGallery (per-column speeds + measured-height seamless wrap; reduces columns on mobile) */
export interface ColumnWrapImage {
  id: string;
  src: string;
  alt: string;
}

export function ColumnWrapGallery({
  columns,
  speeds = [0.06, -0.05, 0.08],
  className = "",
}: {
  columns: ColumnWrapImage[][];
  speeds?: number[];
  className?: string;
}) {
  const colRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      colRefs.current.forEach((col, i) => {
        if (!col) return;
        const h = Math.max(1, col.scrollHeight / 2);
        const speed = speeds[i % speeds.length] ?? 0.05;
        const raw = (y * speed) % h;
        const wrapped = raw < 0 ? raw + h : raw;
        col.style.transform = `translate3d(0, ${(-wrapped * 0.25).toFixed(1)}px, 0)`;
      });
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
  }, [speeds]);

  return (
    <div className={`gk-dl-col-gallery ${className}`}>
      {columns.map((items, cIdx) => (
        <div
          key={cIdx}
          ref={(el) => {
            colRefs.current[cIdx] = el;
          }}
          className="gk-dl-col-track"
          style={{ marginTop: cIdx % 2 === 1 ? "24px" : "0px" }}
        >
          {items.map((img) => (
            <figure key={img.id} className="gk-dl-col-item">
              <img src={img.src} alt={img.alt} width={600} height={750} loading="lazy" />
            </figure>
          ))}
        </div>
      ))}
    </div>
  );
}

/** 3. FloatingOverText (legibility-budgeted size cap, never obscures copy for long) */
export function FloatingOverText({
  headline,
  body,
  floatSrc,
  floatAlt,
  className = "",
}: {
  headline: string;
  body: string;
  floatSrc: string;
  floatAlt: string;
  className?: string;
}) {
  return (
    <div className={`gk-dl-float-text ${className}`}>
      <div className="gk-dl-float-copy">
        <h3 style={{ margin: "0 0 10px", fontSize: "clamp(1.6rem, 3.2vw, 2.5rem)" }}>{headline}</h3>
        <p style={{ margin: 0, maxWidth: "56ch" }}>{body}</p>
      </div>
      <DataSpeedLayer speed={3} mode="scroll" className="gk-dl-float-media">
        <img src={floatSrc} alt={floatAlt} width={320} height={400} loading="lazy" />
      </DataSpeedLayer>
    </div>
  );
}

/** 4. DataSpeedLayer (declarative data-speed, starting ratio 2:3:5, scroll or mouse) */
export function DataSpeedLayer({
  speed = 3,
  mode = "scroll",
  children,
  className = "",
}: {
  /** Recommended depth ratio: 2 (far), 3 (mid), 5 (near) */
  speed?: number;
  mode?: "scroll" | "mouse";
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    if (mode === "mouse") {
      if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
      const onMove = (e: PointerEvent) => {
        const el = ref.current;
        if (!el) return;
        const nx = e.clientX / window.innerWidth - 0.5;
        const ny = e.clientY / window.innerHeight - 0.5;
        el.style.transform = `translate3d(${(nx * speed * 4).toFixed(1)}px, ${(ny * speed * 4).toFixed(1)}px, 0)`;
      };
      window.addEventListener("pointermove", onMove, { passive: true });
      return () => window.removeEventListener("pointermove", onMove);
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const norm = Math.max(-1, Math.min(1, (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight));
      el.style.transform = `translate3d(0, ${(norm * speed * -6).toFixed(1)}px, 0)`;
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
  }, [speed, mode]);

  return (
    <div ref={ref} data-speed={speed} className={className}>
      {children}
    </div>
  );
}
