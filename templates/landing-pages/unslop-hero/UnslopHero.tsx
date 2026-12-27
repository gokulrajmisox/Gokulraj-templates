"use client";

import React, { useEffect, useState } from "react";
import "./unslop-hero.css";

export interface UnslopHeroScene {
  id: string;
  label: string;
  src: string;
  alt: string;
}

export interface UnslopHeroLink {
  label: string;
  href: string;
}

export interface UnslopHeroProps {
  brand: string;
  headline: string;
  supportingCopy: string;
  ctaLabel: string;
  ctaHref: string;
  headerActionLabel: string;
  headerActionHref: string;
  links: UnslopHeroLink[];
  scenes: UnslopHeroScene[];
  enablePreloader?: boolean;
  preloaderMs?: number;
  className?: string;
}

/**
 * UnslopHero — reference implementation of the 11-step Hero Unslop Sequence
 * (frontend-craft-director Section 36): no decorative eyebrow, decluttered copy,
 * distinctive serif display, max 4 font sizes, full-bleed media with optional
 * scene switch, spread editorial layout, simple header, optional short
 * preloader, eased reveal from scale(0.95), and separate mobile recomposition.
 */
export function UnslopHero({
  brand,
  headline,
  supportingCopy,
  ctaLabel,
  ctaHref,
  headerActionLabel,
  headerActionHref,
  links,
  scenes,
  enablePreloader = true,
  preloaderMs = 520,
  className = "",
}: UnslopHeroProps) {
  const [activeSceneId, setActiveSceneId] = useState(scenes[0]?.id ?? "");
  const [ready, setReady] = useState(!enablePreloader);

  useEffect(() => {
    if (!enablePreloader) {
      setReady(true);
      return;
    }
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setReady(true);
      return;
    }
    const timer = window.setTimeout(() => setReady(true), Math.min(900, Math.max(200, preloaderMs)));
    return () => window.clearTimeout(timer);
  }, [enablePreloader, preloaderMs]);

  return (
    <section
      className={`uh-root ${className}`.trim()}
      data-ready={ready ? "true" : "false"}
      aria-label={`${brand} introduction`}
    >
      {enablePreloader && (
        <div className="uh-preloader" data-done={ready ? "true" : "false"} aria-hidden={ready}>
          <span>{brand}</span>
        </div>
      )}

      <div className="uh-media" aria-hidden="true">
        {scenes.map((scene) => (
          <img
            key={scene.id}
            src={scene.src}
            alt={scene.alt}
            data-active={scene.id === activeSceneId ? "true" : "false"}
            decoding="async"
          />
        ))}
      </div>
      <div className="uh-scrim" aria-hidden="true" />

      <header className="uh-header">
        <a href="#top" className="uh-logo">
          {brand}
        </a>
        <nav className="uh-nav" aria-label="Primary navigation">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <a href={headerActionHref} className="uh-header-cta">
          {headerActionLabel}
        </a>
      </header>

      <div className="uh-canvas">
        <h1 className="uh-title uh-reveal" data-step="1">
          {headline}
        </h1>

        <div className="uh-aside">
          <p className="uh-copy uh-reveal" data-step="2">
            {supportingCopy}
          </p>
          <div className="uh-actions uh-reveal" data-step="3">
            <a href={ctaHref} className="uh-cta">
              <span>{ctaLabel}</span>
              <span className="uh-cta-arrow" aria-hidden="true">→</span>
            </a>
            {scenes.length > 1 && (
              <div className="uh-switch" role="group" aria-label="Switch scene light">
                {scenes.map((scene) => (
                  <button
                    key={scene.id}
                    type="button"
                    className="uh-switch-btn"
                    aria-pressed={scene.id === activeSceneId}
                    onClick={() => setActiveSceneId(scene.id)}
                  >
                    {scene.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
