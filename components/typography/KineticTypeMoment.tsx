"use client";

import React, { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "../navigation/useNavUtils";
import "./typography.css";

export interface KineticTypeMomentProps {
  /** Expressive headline (max 1 kinetic type moment per page, Section 44.4). */
  text: string;
  as?: "h1" | "h2" | "p";
  /** Stagger interval between words in ms (default 55ms). */
  staggerMs?: number;
  /** Increment key to replay reveal on demand without hiding initial SSR HTML. */
  replayKey?: number;
  className?: string;
}

/**
 * KineticTypeMoment — Brand-eased masked word reveal that stays visible by
 * default in HTML, exposes one clean aria-label to screen readers, and drops
 * to an instant static state under prefers-reduced-motion.
 */
export function KineticTypeMoment({
  text,
  as: Tag = "h2",
  staggerMs = 55,
  replayKey = 0,
  className = "",
}: KineticTypeMomentProps) {
  const reducedMotion = usePrefersReducedMotion();
  const [phase, setPhase] = useState<"visible" | "entering">("visible");

  useEffect(() => {
    if (reducedMotion || replayKey === 0) {
      setPhase("visible");
      return;
    }
    setPhase("entering");
    let frameB = 0;
    const frameA = window.requestAnimationFrame(() => {
      frameB = window.requestAnimationFrame(() => setPhase("visible"));
    });
    return () => {
      window.cancelAnimationFrame(frameA);
      window.cancelAnimationFrame(frameB);
    };
  }, [replayKey, reducedMotion]);

  const words = text.trim().split(/\s+/);

  return (
    <div className={`gk-type-scope ${className}`.trim()}>
      <Tag
        className="gk-kinetic-heading"
        aria-label={text}
        data-state={reducedMotion ? "visible" : phase}
      >
        {words.map((word, index) => (
          <span key={`${word}-${index}`} className="gk-kinetic-word-mask" aria-hidden="true">
            <span
              className="gk-kinetic-word"
              style={{ ["--gk-word-delay" as string]: `${index * staggerMs}ms` }}
            >
              {word}
            </span>
          </span>
        ))}
      </Tag>
    </div>
  );
}
