"use client";

/**
 * HiddenDashboardFooter — Scrolling past the page reveals the live product UI
 * underneath. Use ONLY when the product interface itself is the primary pitch.
 */

import React from "react";
import type { HiddenDashboardFooterProps } from "./types";
import { FooterLegalBar } from "./FooterLegalBar";
import "./footers.css";

export function HiddenDashboardFooter({
  brand,
  tagline = "Inspect the live workspace before signing up.",
  dashboardPreview,
  primaryCta,
  legalLinks,
  contactEmail,
  copyright,
  className = "",
  style,
}: HiddenDashboardFooterProps) {
  return (
    <footer className={`gk-ft-scope gk-ft-hidden-dash ${className}`} style={style}>
      <div className="gk-ft-hidden-stage">
        <div className="gk-ft-dash-head">
          <div>
            <strong style={{ fontSize: "1.25rem", display: "block" }}>{brand}</strong>
            <span style={{ color: "var(--gk-ft-muted)", fontSize: "0.95rem" }}>{tagline}</span>
          </div>
          <a href={primaryCta.href} className="gk-ft-btn gk-ft-btn--primary">
            {primaryCta.label}
          </a>
        </div>

        <div className="gk-ft-dash-frame" role="region" aria-label={`${brand} product interface preview`}>
          {dashboardPreview}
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
