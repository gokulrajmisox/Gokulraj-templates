"use client";

/**
 * SelfOpeningMenuFooter — Replaces static footer link columns with a clean
 * interactive navigation menu that opens automatically as you reach page end.
 * Fully keyboard navigable and NEVER traps focus.
 */

import React, { useEffect, useId, useRef, useState } from "react";
import type { SelfOpeningMenuFooterProps } from "./types";
import { FooterLegalBar } from "./FooterLegalBar";
import "./footers.css";

export function SelfOpeningMenuFooter({
  brand,
  tagline = "Where would you like to go next?",
  menuLinks,
  defaultOpenOnView = true,
  legalLinks,
  contactEmail,
  copyright,
  className = "",
  style,
}: SelfOpeningMenuFooterProps) {
  const [open, setOpen] = useState(false);
  const footerRef = useRef<HTMLElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!defaultOpenOnView || typeof window === "undefined") return;
    if (typeof IntersectionObserver === "undefined") {
      setOpen(true);
      return;
    }
    const el = footerRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setOpen(true);
        }
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [defaultOpenOnView]);

  return (
    <footer ref={footerRef} className={`gk-ft-scope gk-ft-menu ${className}`} style={style}>
      <div className="gk-ft-menu-inner">
        <div className="gk-ft-menu-panel">
          <div className="gk-ft-dash-head">
            <div>
              <strong style={{ fontSize: "1.25rem", display: "block" }}>{brand}</strong>
              <span style={{ color: "var(--gk-ft-muted)" }}>{tagline}</span>
            </div>
            <button
              type="button"
              className="gk-ft-btn"
              aria-expanded={open}
              aria-controls={menuId}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? "Collapse menu" : "Open menu"}
            </button>
          </div>

          <nav id={menuId} aria-label={`${brand} end-of-page menu`} hidden={!open}>
            <ul className="gk-ft-menu-list" role="list">
              {menuLinks.map((link) => (
                <li key={link.href}>
                  <a className="gk-ft-menu-item-link" href={link.href}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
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
