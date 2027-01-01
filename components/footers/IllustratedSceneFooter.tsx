"use client";

/**
 * IllustratedSceneFooter — Custom inline SVG architectural/botanical/studio
 * footer scene matched to the brand's niche with reachable links and zero hover
 * dependency.
 */

import React from "react";
import type { IllustratedSceneFooterProps } from "./types";
import { FooterLegalBar } from "./FooterLegalBar";
import "./footers.css";

function SceneArtwork({ scene }: { scene: IllustratedSceneFooterProps["scene"] }) {
  if (scene === "botanical") {
    return (
      <svg viewBox="0 0 1200 320" aria-hidden="true" focusable="false">
        <rect width="1200" height="320" fill="#17201b" />
        <path d="M0 260 Q300 210 600 250 T1200 230 L1200 320 L0 320 Z" fill="#233329" />
        <g stroke="#8fb996" strokeWidth="2.5" fill="none" opacity="0.8">
          <path d="M180 280 C180 190 210 130 250 75" />
          <path d="M210 195 C170 180 140 165 122 140" />
          <path d="M225 145 C265 130 295 110 315 84" />
          <path d="M960 285 C955 180 925 120 885 68" />
          <path d="M940 188 C985 168 1018 148 1042 120" />
        </g>
        <circle cx="600" cy="112" r="46" fill="#e8c89e" opacity="0.16" />
        <circle cx="600" cy="112" r="24" fill="#e8c89e" opacity="0.34" />
      </svg>
    );
  }
  if (scene === "studio") {
    return (
      <svg viewBox="0 0 1200 320" aria-hidden="true" focusable="false">
        <rect width="1200" height="320" fill="#181716" />
        <line x1="0" y1="248" x2="1200" y2="248" stroke="rgba(244,244,241,0.22)" strokeWidth="2" />
        <rect x="140" y="132" width="190" height="116" rx="10" fill="#252320" stroke="rgba(244,244,241,0.2)" />
        <circle cx="520" cy="172" r="64" fill="none" stroke="#e55a34" strokeWidth="2" opacity="0.7" />
        <rect x="740" y="96" width="290" height="152" rx="12" fill="#21201e" stroke="rgba(244,244,241,0.18)" />
        <line x1="780" y1="146" x2="990" y2="146" stroke="rgba(244,244,241,0.3)" strokeWidth="2" />
        <line x1="780" y1="184" x2="930" y2="184" stroke="rgba(244,244,241,0.18)" strokeWidth="2" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 1200 320" aria-hidden="true" focusable="false">
      <rect width="1200" height="320" fill="#14161a" />
      <g fill="none" stroke="rgba(244,244,241,0.22)" strokeWidth="1.5">
        <rect x="80" y="110" width="160" height="210" />
        <rect x="270" y="64" width="210" height="256" />
        <path d="M530 320 L530 130 A110 110 0 0 1 750 130 L750 320" />
        <rect x="800" y="88" width="140" height="232" />
        <rect x="970" y="142" width="150" height="178" />
      </g>
      <line x1="0" y1="286" x2="1200" y2="286" stroke="#e55a34" strokeWidth="2" opacity="0.65" />
    </svg>
  );
}

export function IllustratedSceneFooter({
  brand,
  tagline,
  scene,
  links,
  legalLinks,
  contactEmail,
  copyright,
  className = "",
  style,
}: IllustratedSceneFooterProps) {
  return (
    <footer className={`gk-ft-scope gk-ft-scene ${className}`} style={style}>
      <div className="gk-ft-scene-inner">
        <div className="gk-ft-dash-head">
          <div>
            <strong style={{ fontSize: "1.35rem", display: "block" }}>{brand}</strong>
            {tagline ? <span style={{ color: "var(--gk-ft-muted)" }}>{tagline}</span> : null}
          </div>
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
        </div>

        <div className="gk-ft-scene-art">
          <SceneArtwork scene={scene} />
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
