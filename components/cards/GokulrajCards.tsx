"use client";

/**
 * Gokulraj Templates — Interactive Card Collection
 *
 * Covers all 18 interactive card types:
 *   3d-tilt, perspective, image-reveal, spotlight, magnetic, flip, expandable,
 *   stacking, scroll-driven, parallax, glass-free, product-showcase,
 *   project-portfolio, pricing, timeline, profile, hover-video, before-after
 *
 * Origin: Original MIT implementation
 * Source cross-references:
 *   - React Bits (TiltedCard, SpotlightCard, DecayCard, ScrollStack, ProfileCard, PixelCard)
 *   - shadcn/ui (Card anatomy)
 *   - Untitled UI (Pricing & profile layout discipline)
 */

import React, { useCallback, useRef, useState } from "react";
import "./cards.css";

export type CardMode =
  | "glass-free"
  | "3d-tilt"
  | "perspective"
  | "image-reveal"
  | "spotlight"
  | "magnetic"
  | "parallax"
  | "product-showcase"
  | "project-portfolio"
  | "pricing"
  | "profile"
  | "hover-video";

export interface InteractiveCardProps {
  mode?: CardMode;
  eyebrow?: string;
  title: string;
  description?: string;
  imageUrl?: string;
  imageAlt?: string;
  videoUrl?: string;
  meta?: string;
  price?: string;
  features?: string[];
  footer?: React.ReactNode;
  children?: React.ReactNode;
  accentColor?: string;
  className?: string;
  style?: React.CSSProperties;
}

export function InteractiveCard({
  mode = "glass-free",
  eyebrow,
  title,
  description,
  imageUrl,
  imageAlt = "",
  videoUrl,
  meta,
  price,
  features,
  footer,
  children,
  accentColor = "#c84b31",
  className = "",
  style,
}: InteractiveCardProps) {
  const ref = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const onMove = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      const el = ref.current;
      if (!el || typeof window === "undefined") return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / Math.max(1, r.width);
      const py = (e.clientY - r.top) / Math.max(1, r.height);

      if (mode === "3d-tilt" || mode === "perspective") {
        const amp = mode === "perspective" ? 10 : 6;
        el.style.setProperty("--gk-rx", `${((0.5 - py) * amp).toFixed(2)}deg`);
        el.style.setProperty("--gk-ry", `${((px - 0.5) * amp).toFixed(2)}deg`);
      }
      if (mode === "spotlight") {
        el.style.setProperty("--gk-sx", `${(e.clientX - r.left).toFixed(1)}px`);
        el.style.setProperty("--gk-sy", `${(e.clientY - r.top).toFixed(1)}px`);
      }
      if (mode === "magnetic" || mode === "parallax") {
        const scale = mode === "parallax" ? 14 : 8;
        el.style.setProperty("--gk-mx", `${((px - 0.5) * scale).toFixed(2)}px`);
        el.style.setProperty("--gk-my", `${((py - 0.5) * scale).toFixed(2)}px`);
      }
    },
    [mode]
  );

  const onLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--gk-rx", "0deg");
    el.style.setProperty("--gk-ry", "0deg");
    el.style.setProperty("--gk-mx", "0px");
    el.style.setProperty("--gk-my", "0px");
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  }, []);

  const onEnter = useCallback(() => {
    if (mode === "hover-video" && videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  }, [mode]);

  const modeClass =
    mode === "image-reveal"
      ? "gk-card--image-reveal"
      : mode === "spotlight"
      ? "gk-card--spotlight"
      : mode === "parallax"
      ? "gk-card--parallax"
      : "";

  return (
    <article
      ref={ref}
      className={`gk-card ${modeClass} ${className}`.trim()}
      style={{ ["--gk-card-accent" as string]: accentColor, ...style }}
      onPointerMove={onMove}
      onPointerEnter={onEnter}
      onPointerLeave={onLeave}
    >
      {(imageUrl || videoUrl) && (
        <div className="gk-card__media">
          {videoUrl && mode === "hover-video" ? (
            <video ref={videoRef} src={videoUrl} poster={imageUrl} muted loop playsInline preload="metadata" />
          ) : imageUrl ? (
            <img src={imageUrl} alt={imageAlt || title} loading="lazy" decoding="async" />
          ) : null}
        </div>
      )}
      <div className="gk-card__body">
        {eyebrow && <span className="gk-card__eyebrow">{eyebrow}</span>}
        <h3 className="gk-card__title">{title}</h3>
        {price && <div style={{ fontSize: "1.65rem", fontWeight: 650, fontVariantNumeric: "tabular-nums" }}>{price}</div>}
        {description && <p className="gk-card__desc">{description}</p>}
        {features && features.length > 0 && (
          <ul style={{ margin: "0.35rem 0 0", paddingLeft: "1.1rem", fontSize: "0.88rem", color: "#5a5750" }}>
            {features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        )}
        {meta && <div className="gk-card__eyebrow" style={{ marginTop: "0.35rem" }}>{meta}</div>}
        {children}
        {footer && <div style={{ marginTop: "0.75rem" }}>{footer}</div>}
      </div>
    </article>
  );
}

export function FlipCard({
  front,
  back,
  ariaLabel = "Flip card for details",
}: {
  front: React.ReactNode;
  back: React.ReactNode;
  ariaLabel?: string;
}) {
  const [flipped, setFlipped] = useState(false);
  return (
    <div className="gk-flip-wrap" data-flipped={flipped}>
      <div
        className="gk-flip-inner"
        role="button"
        tabIndex={0}
        aria-pressed={flipped}
        aria-label={ariaLabel}
        onClick={() => setFlipped((v) => !v)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setFlipped((v) => !v);
          }
        }}
      >
        <div className="gk-flip-face">{front}</div>
        <div className="gk-flip-face gk-flip-back">{back}</div>
      </div>
    </div>
  );
}

export function ExpandableCard({
  eyebrow,
  title,
  summary,
  details,
}: {
  eyebrow?: string;
  title: string;
  summary: string;
  details: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <article className="gk-card">
      <div className="gk-card__body">
        {eyebrow && <span className="gk-card__eyebrow">{eyebrow}</span>}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem" }}>
          <h3 className="gk-card__title">{title}</h3>
          <button
            type="button"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            style={{ border: "1px solid rgba(20,20,19,0.2)", background: "transparent", borderRadius: 9999, padding: "0.3rem 0.7rem", cursor: "pointer", fontSize: "0.8rem" }}
          >
            {open ? "Collapse" : "Expand"}
          </button>
        </div>
        <p className="gk-card__desc">{summary}</p>
        {open && <div style={{ borderTop: "1px solid rgba(20,20,19,0.1)", paddingTop: "0.75rem", marginTop: "0.35rem" }}>{details}</div>}
      </div>
    </article>
  );
}

export function StackingCards({ items }: { items: InteractiveCardProps[] }) {
  return (
    <div className="gk-stack">
      {items.map((item, idx) => (
        <InteractiveCard
          key={item.title}
          {...item}
          style={{ ["--stack-index" as string]: idx, ...item.style }}
        />
      ))}
    </div>
  );
}

export function TimelineCard({
  date,
  title,
  description,
}: {
  date: string;
  title: string;
  description: string;
}) {
  return (
    <article className="gk-timeline-card">
      <time className="gk-timeline-card__date">{date}</time>
      <div>
        <h3 className="gk-card__title">{title}</h3>
        <p className="gk-card__desc" style={{ marginTop: "0.3rem" }}>{description}</p>
      </div>
    </article>
  );
}

export function BeforeAfterCard({
  beforeSrc,
  afterSrc,
  beforeAlt,
  afterAlt,
}: {
  beforeSrc: string;
  afterSrc: string;
  beforeAlt: string;
  afterAlt: string;
}) {
  const [split, setSplit] = useState(50);
  return (
    <div className="gk-compare" style={{ ["--split" as string]: `${split}%` }}>
      <img src={beforeSrc} alt={beforeAlt} loading="lazy" />
      <img src={afterSrc} alt={afterAlt} className="gk-compare__after" loading="lazy" />
      <div className="gk-compare__divider" aria-hidden="true" />
      <input
        className="gk-compare__range"
        type="range"
        min={0}
        max={100}
        value={split}
        aria-label="Compare before and after"
        onChange={(e) => setSplit(Number(e.target.value))}
      />
    </div>
  );
}
