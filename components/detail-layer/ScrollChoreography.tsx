"use client";

/**
 * Gokulraj Templates — Scroll Animations Addendum (`components/detail-layer/`)
 *
 * 1. ScrollProgressBar — scrubbed scaleX with transform-origin: left (NEVER width)
 * 2. PinnedCarousel    — horizontal translate synced with side text (stacked fallback on mobile/reduced-motion)
 * 3. CountUpStat       — final verified value rendered in initial HTML; animates cleanly on view
 * 4. EntranceVariant   — blur-in | tilt-in | mask-reveal | line-reveal (once-triggered, visible by default)
 */

import React, { useEffect, useRef, useState } from "react";
import "./detail-layer.css";

/** 1. ScrollProgressBar (scaleX + transform-origin: left, ease: none) */
export function ScrollProgressBar({ className = "" }: { className?: string }) {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = barRef.current;
      if (!el) return;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const p = Math.max(0, Math.min(1, window.scrollY / max));
      el.style.transform = `scaleX(${p.toFixed(4)})`;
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
    <div className={`gk-dl-progress-track ${className}`} aria-hidden="true">
      <div ref={barRef} className="gk-dl-progress-fill" />
    </div>
  );
}

/** 2. PinnedCarousel (max 1 pinned sequence per page; mobile gets stacked fallback) */
export interface PinnedCarouselItem {
  id: string;
  title: string;
  caption: string;
  image: string;
  alt: string;
}

export function PinnedCarousel({
  heading,
  items,
  className = "",
}: {
  heading: string;
  items: PinnedCarouselItem[];
  className?: string;
}) {
  const [active, setActive] = useState(0);

  return (
    <section className={`gk-dl-pcar ${className}`} aria-label={heading}>
      <div className="gk-dl-pcar-side">
        <h2 style={{ margin: "0 0 8px", fontSize: "clamp(1.5rem, 3vw, 2.2rem)" }}>{heading}</h2>
        <p style={{ margin: "0 0 16px", color: "var(--color-muted, #5a616e)" }}>
          {items[active]?.caption}
        </p>
        <div style={{ display: "flex", gap: 8 }}>
          <button
            type="button"
            className="gk-dl-nav-btn"
            disabled={active === 0}
            onClick={() => setActive((i) => Math.max(0, i - 1))}
          >
            Previous
          </button>
          <button
            type="button"
            className="gk-dl-nav-btn"
            disabled={active >= items.length - 1}
            onClick={() => setActive((i) => Math.min(items.length - 1, i + 1))}
          >
            Next
          </button>
        </div>
      </div>

      <div className="gk-dl-pcar-viewport">
        <div
          className="gk-dl-pcar-track"
          style={{ transform: `translate3d(${-active * 100}%, 0, 0)` }}
        >
          {items.map((item) => (
            <figure key={item.id} className="gk-dl-pcar-slide">
              <img src={item.image} alt={item.alt} width={960} height={640} loading="lazy" />
              <figcaption>{item.title}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/** 3. CountUpStat (final value rendered in initial HTML for zero-JS/SEO/reduced-motion) */
export function CountUpStat({
  value,
  suffix = "",
  label,
}: {
  /** Real verified metric only — never invent numbers */
  value: number;
  suffix?: string;
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(value);
  const hasRun = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined" || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (hasRun.current || !entries.some((e) => e.isIntersecting)) return;
        hasRun.current = true;
        io.disconnect();
        const start = performance.now();
        const dur = 380;
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          setShown(Math.round(value * eased));
          if (p < 1) window.requestAnimationFrame(tick);
        };
        window.requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [value]);

  return (
    <div ref={ref} className="gk-dl-stat">
      <strong className="gk-dl-stat-num">
        {shown.toLocaleString()}
        {suffix}
      </strong>
      <span className="gk-dl-stat-label">{label}</span>
    </div>
  );
}

/** 4. EntranceVariant (once-triggered; content visible by default) */
export function EntranceVariant({
  variant = "blur-in",
  children,
  className = "",
}: {
  variant?: "blur-in" | "tilt-in" | "mask-reveal" | "line-reveal";
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [entered, setEntered] = useState(true);
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;
    setArmed(true);
    setEntered(false);
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setEntered(true);
          io.disconnect();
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
      data-armed={armed ? "true" : "false"}
      className={`gk-dl-ent gk-dl-ent--${variant} ${entered ? "is-in" : ""} ${className}`}
    >
      {children}
    </div>
  );
}
