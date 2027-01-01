"use client";

/**
 * LiftUpWordmarkFooter — Simple upper footer card rises on scroll to expose
 * a monumental edge-to-edge brand wordmark beneath.
 */

import React, { useEffect, useRef } from "react";
import type { LiftUpWordmarkFooterProps } from "./types";
import { FooterLegalBar } from "./FooterLegalBar";
import "./footers.css";

export function LiftUpWordmarkFooter({
  brand,
  tagline,
  wordmark,
  links,
  ctaLabel,
  ctaHref,
  legalLinks,
  contactEmail,
  copyright,
  className = "",
  style,
}: LiftUpWordmarkFooterProps) {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      footerRef.current?.style.setProperty("--gk-ft-lift-p", "1");
      return;
    }
    const update = () => {
      const el = footerRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const progress = Math.max(0, Math.min(1, (vh - r.top) / Math.max(220, r.height * 0.7)));
      el.style.setProperty("--gk-ft-lift-p", progress.toFixed(3));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <footer ref={footerRef} className={`gk-ft-scope gk-ft-lift ${className}`} style={style}>
      <div className="gk-ft-lift-inner">
        <div className="gk-ft-lift-card">
          <div className="gk-ft-dash-head">
            <div>
              <strong style={{ fontSize: "1.2rem", display: "block" }}>{brand}</strong>
              {tagline ? <span style={{ color: "var(--gk-ft-muted)" }}>{tagline}</span> : null}
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "16px" }}>
              <nav aria-label="Footer navigation">
                <ul className="gk-ft-links" role="list">
                  {links.map((link) => (
                    <li key={link.href}>
                      <a className="gk-ft-link" href={link.href}>
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
              {ctaLabel && ctaHref ? (
                <a href={ctaHref} className="gk-ft-btn gk-ft-btn--primary">
                  {ctaLabel}
                </a>
              ) : null}
            </div>
          </div>
        </div>

        <p className="gk-ft-lift-wordmark" aria-hidden="true">
          {(wordmark ?? brand).toUpperCase()}
        </p>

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
