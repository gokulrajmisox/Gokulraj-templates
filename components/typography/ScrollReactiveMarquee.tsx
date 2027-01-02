"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "../navigation/useNavUtils";
import "./typography.css";

export interface ScrollReactiveMarqueeProps {
  /** Non-essential decorative/editorial phrases (never primary nav or legal copy). */
  items: string[];
  /** Base drift speed in px/sec (0 = purely scroll-reactive; default 28px/s). */
  baseSpeed?: number;
  /** Scroll delta multiplier adding organic velocity impulse on scroll. */
  scrollSensitivity?: number;
  /** Accessible region label. */
  ariaLabel?: string;
  className?: string;
}

/**
 * ScrollReactiveMarquee — Scroll-velocity-reactive horizontal type band that:
 * - Pauses immediately on hover OR keyboard focus-within
 * - Marks duplicate loop tracks aria-hidden="true"
 * - Renders a static wrapped row under prefers-reduced-motion: reduce
 */
export function ScrollReactiveMarquee({
  items,
  baseSpeed = 28,
  scrollSensitivity = 0.45,
  ariaLabel = "Editorial ticker",
  className = "",
}: ScrollReactiveMarqueeProps) {
  const reducedMotion = usePrefersReducedMotion();
  const trackRef = useRef<HTMLDivElement | null>(null);
  const groupRef = useRef<HTMLDivElement | null>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reducedMotion || typeof window === "undefined") return;
    let rafId = 0;
    let offset = 0;
    let lastTime = performance.now();
    let lastScrollY = window.scrollY;
    let velocityBoost = 0;

    const onScroll = () => {
      const nextY = window.scrollY;
      const delta = nextY - lastScrollY;
      lastScrollY = nextY;
      velocityBoost = Math.max(-240, Math.min(240, velocityBoost + delta * scrollSensitivity));
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const groupWidth = groupRef.current?.offsetWidth ?? 0;

      if (!paused && groupWidth > 0) {
        offset += (baseSpeed + velocityBoost) * dt;
        velocityBoost *= 0.92;
        if (Math.abs(velocityBoost) < 0.2) velocityBoost = 0;
        offset = ((offset % groupWidth) + groupWidth) % groupWidth;
        if (trackRef.current) {
          trackRef.current.style.transform = `translate3d(${-offset.toFixed(2)}px, 0, 0)`;
        }
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.cancelAnimationFrame(rafId);
    };
  }, [baseSpeed, paused, reducedMotion, scrollSensitivity]);

  return (
    <div
      className={`gk-type-scope gk-marquee ${className}`.trim()}
      role="region"
      aria-label={ariaLabel}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      data-paused={String(paused || reducedMotion)}
    >
      <div className="gk-marquee-track" ref={trackRef}>
        <div className="gk-marquee-group" ref={groupRef}>
          {items.map((item, idx) => (
            <span key={`${item}-${idx}`} className="gk-marquee-item">
              <span>{item}</span>
              <span className="gk-marquee-sep" aria-hidden="true">/</span>
            </span>
          ))}
        </div>
        <div className="gk-marquee-group" aria-hidden="true">
          {items.map((item, idx) => (
            <span key={`dup-${item}-${idx}`} className="gk-marquee-item">
              <span>{item}</span>
              <span className="gk-marquee-sep">/</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
