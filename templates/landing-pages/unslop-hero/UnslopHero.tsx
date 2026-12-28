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
  wordmark?: string;
  sloganLeft?: string;
  sloganRight?: string;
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
 * UnslopHero — authentic Awwwards 100svh full-bleed poster hero adapted directly
 * from 01-awwwards-clones/rejouice-agency + components/navigation/FullScreenNav.
 * Zero rounded-box SaaS split slop: full-bleed photography, colossal bottom
 * letter-by-letter display wordmark, click-to-cycle scenes, and editorial
 * statement band below the fold.
 */
export function UnslopHero({
  brand,
  wordmark,
  sloganLeft = "Editorial Studio",
  sloganRight = "Worldwide",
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
  const [sceneIdx, setSceneIdx] = useState(0);
  const [ready, setReady] = useState(!enablePreloader);
  const [menuOpen, setMenuOpen] = useState(false);

  const displayWord = (wordmark ?? brand.split(" ")[0] ?? brand).toLowerCase();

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

  const cycleScene = () => {
    if (scenes.length > 1) setSceneIdx((i) => (i + 1) % scenes.length);
  };

  return (
    <div className={`uh-wrap ${className}`.trim()}>
      {enablePreloader && (
        <div className="uh-preloader" data-done={ready ? "true" : "false"} aria-hidden={ready}>
          <span>{brand}</span>
        </div>
      )}

      <section
        className="uh-root"
        data-ready={ready ? "true" : "false"}
        data-menu-open={menuOpen ? "true" : "false"}
        aria-label={`${brand} showcase`}
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("a, button")) return;
          cycleScene();
        }}
      >
        <div className="uh-media" aria-hidden="true">
          {scenes.map((scene, idx) => (
            <img
              key={scene.id}
              src={scene.src}
              alt={scene.alt}
              data-active={idx === sceneIdx ? "true" : "false"}
              loading="eager"
              decoding="async"
            />
          ))}
        </div>
        <div className="uh-scrim" aria-hidden="true" />

        <header className="uh-header">
          <a href="#top" className="uh-logo">
            {brand}
          </a>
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

        {scenes.length > 1 && (
          <div className="uh-scene-rail" role="group" aria-label="Switch hero scene">
            {scenes.map((scene, idx) => (
              <button
                key={scene.id}
                type="button"
                className="uh-scene-dot"
                aria-label={scene.label}
                aria-pressed={idx === sceneIdx}
                onClick={(e) => {
                  e.stopPropagation();
                  setSceneIdx(idx);
                }}
              />
            ))}
          </div>
        )}

        <h1
          className="uh-wordmark"
          aria-label={brand}
          style={{ ["--uh-chars" as string]: Math.max(4, displayWord.length) }}
        >
          {displayWord.split("").map((ch, i) => (
            <span key={`${ch}-${i}`} className="uh-ch-mask">
              <span className="uh-ch" style={{ transitionDelay: `${i * 55}ms` }}>
                {ch}
              </span>
            </span>
          ))}
        </h1>
      </section>

      <section className="uh-manifesto" aria-label="Editorial overview">
        <div className="uh-slogan">
          <span>{sloganLeft}</span>
          <span>{sloganRight}</span>
        </div>
        <p className="uh-statement">{headline} {supportingCopy}</p>
        <a href={ctaHref} className="uh-cta">
          <span>{ctaLabel}</span>
          <span className="uh-cta-arrow" aria-hidden="true">→</span>
        </a>
      </section>
    </div>
  );
}
