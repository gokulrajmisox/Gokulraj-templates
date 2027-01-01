"use client";

/**
 * ZoomOutRevealFooter — Full-bleed campaign photo scales smoothly down into
 * its frame as you arrive, revealing the brand name and thin-padding dual CTAs.
 */

import React, { useEffect, useRef } from "react";
import type { ZoomOutRevealFooterProps } from "./types";
import { FooterLegalBar } from "./FooterLegalBar";
import "./footers.css";

export function ZoomOutRevealFooter({
  brand,
  imageSrc,
  imageAlt,
  primaryCta,
  secondaryCta,
  legalLinks,
  contactEmail,
  copyright,
  className = "",
  style,
}: ZoomOutRevealFooterProps) {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      footerRef.current?.style.setProperty("--gk-ft-zoom-p", "1");
      return;
    }
    const update = () => {
      const el = footerRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const p = Math.max(0, Math.min(1, (vh - r.top) / Math.max(240, vh * 0.75)));
      el.style.setProperty("--gk-ft-zoom-p", p.toFixed(3));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <footer ref={footerRef} className={`gk-ft-scope gk-ft-zoom ${className}`} style={style}>
      <div className="gk-ft-zoom-inner">
        <div className="gk-ft-zoom-frame">
          <img
            src={imageSrc}
            alt={imageAlt}
            loading="lazy"
            width={1600}
            height={700}
            className="gk-ft-zoom-img"
          />
        </div>

        <div className="gk-ft-zoom-row">
          <p className="gk-ft-zoom-brand">{brand}</p>
          <div className="gk-ft-zoom-actions">
            <a href={primaryCta.href} className="gk-ft-btn gk-ft-btn--primary gk-ft-btn--thin">
              {primaryCta.label}
            </a>
            <a href={secondaryCta.href} className="gk-ft-btn gk-ft-btn--thin">
              {secondaryCta.label}
            </a>
          </div>
        </div>

        <FooterLegalBar
          brand={brand}
          legalLinks={legalLinks}
          contactEmail={contactEmail}
          copyright={copyright}
        />
      </div>
    </footer>
  );
}
