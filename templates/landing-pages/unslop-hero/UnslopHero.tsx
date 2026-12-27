"use client";

import React, { useEffect, useId, useRef, useState } from "react";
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
 * UnslopHero — anti-collision editorial hero implementing the 11-step Hero Unslop
 * Sequence (frontend-craft-director Section 36) with integrated FullScreenNav drawer.
 * Keeps copy, CTA, and navigation completely clear of the photographic subject.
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
  const menuId = useId();
  const menuBtnRef = useRef<HTMLButtonElement | null>(null);
  const [activeSceneId, setActiveSceneId] = useState(scenes[0]?.id ?? "");
  const [ready, setReady] = useState(!enablePreloader);
  const [menuOpen, setMenuOpen] = useState(false);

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

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <section
      className={`uh-root ${className}`.trim()}
      data-ready={ready ? "true" : "false"}
      data-menu-open={menuOpen ? "true" : "false"}
      aria-label={`${brand} introduction`}
    >
      {enablePreloader && (
        <div className="uh-preloader" data-done={ready ? "true" : "false"} aria-hidden={ready}>
          <span>{brand}</span>
        </div>
      )}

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
        <div className="uh-header-actions">
          <a href={headerActionHref} className="uh-header-cta">
            {headerActionLabel}
          </a>
          <button
            ref={menuBtnRef}
            type="button"
            className="uh-menu-btn"
            aria-expanded={menuOpen}
            aria-controls={menuId}
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </header>

      <nav id={menuId} className="uh-fs-panel" aria-label="Full-screen menu" aria-hidden={!menuOpen}>
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="uh-fs-link"
            tabIndex={menuOpen ? 0 : -1}
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </a>
        ))}
        <a
          href={headerActionHref}
          className="uh-fs-link"
          tabIndex={menuOpen ? 0 : -1}
          onClick={() => setMenuOpen(false)}
        >
          {headerActionLabel}
        </a>
      </nav>

      <div className="uh-canvas">
        <div className="uh-editorial">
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
            </div>
          </div>
        </div>

        <div className="uh-media-stage uh-reveal" data-step="2">
          <div className="uh-media" aria-hidden="true">
            {scenes.map((scene) => (
              <img
                key={scene.id}
                src={scene.src}
                alt={scene.alt}
                data-active={scene.id === activeSceneId ? "true" : "false"}
                loading="eager"
                decoding="async"
              />
            ))}
          </div>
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
    </section>
  );
}
