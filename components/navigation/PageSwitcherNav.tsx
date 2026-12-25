"use client";

/**
 * Gokulraj Templates — 5. PageSwitcherNav
 *
 * Current page scales down into a visual preview card while sibling pages
 * appear beside it in a horizontal snap-scroll deck. Users switch pages
 * visually (click or ArrowLeft / ArrowRight + Enter) rather than plain text links.
 * Original MIT implementation. Zero runtime dependencies.
 */

import React, { useCallback, useId, useRef } from "react";
import type { BaseNavProps, NavPagePreview } from "./types";
import { useControllableOpen, useMenuFocusTrap } from "./useNavUtils";
import "./navigation.css";

export interface PageSwitcherNavProps extends Omit<BaseNavProps, "links"> {
  /** Page items rendered as visual preview cards */
  links: NavPagePreview[];
  /** Current page content rendered on the stage */
  children?: React.ReactNode;
  /** Optional heading shown above the card deck */
  deckTitle?: string;
}

export function PageSwitcherNav({
  links,
  logo = "Brand",
  cta,
  activeHref,
  onNavigate,
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  ariaLabel = "Page switcher",
  className = "",
  style,
  children,
  deckTitle = "Switch view",
}: PageSwitcherNavProps) {
  const [open, setOpen] = useControllableOpen(controlledOpen, defaultOpen, onOpenChange);
  const deckId = useId();
  const deckRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const close = useCallback(() => setOpen(false), [setOpen]);
  useMenuFocusTrap(open, deckRef, close, triggerRef);

  const selectPage = (page: NavPagePreview, e: React.MouseEvent<HTMLButtonElement>) => {
    onNavigate?.(page, e);
    setOpen(false);
  };

  const handleCardKeyDown = (index: number, e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      cardRefs.current[(index + 1) % links.length]?.focus();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      cardRefs.current[(index - 1 + links.length) % links.length]?.focus();
    }
  };

  return (
    <div
      className={`gk-nav-scope gk-psn-root ${className}`.trim()}
      data-open={open ? "true" : "false"}
      style={style}
    >
      <header className="gk-psn-bar">
        <span className="gk-nav-logo">{logo}</span>
        <div className="gk-fsn-actions">
          {cta ? (
            cta.href ? (
              <a
                href={cta.href}
                className="gk-nav-btn gk-nav-btn--primary"
                aria-label={cta.ariaLabel}
                onClick={(e) => cta.onClick?.(e)}
              >
                {cta.label}
              </a>
            ) : (
              <button
                type="button"
                className="gk-nav-btn gk-nav-btn--primary"
                aria-label={cta.ariaLabel}
                onClick={(e) => cta.onClick?.(e)}
              >
                {cta.label}
              </button>
            )
          ) : null}

          <button
            ref={triggerRef}
            type="button"
            className="gk-nav-btn"
            aria-expanded={open}
            aria-controls={deckId}
            aria-label={open ? "Return to current page" : "Open visual page switcher"}
            onClick={() => setOpen((prev) => !prev)}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <rect x="2" y="3" width="5" height="10" rx="1.2" stroke="currentColor" strokeWidth="1.4" />
              <rect x="9" y="3" width="5" height="10" rx="1.2" stroke="currentColor" strokeWidth="1.4" />
            </svg>
            <span>{open ? "Done" : "Pages"}</span>
          </button>
        </div>
      </header>

      <div className="gk-psn-stage">
        <div className="gk-psn-current" aria-hidden={open}>
          {children}
        </div>

        <nav
          id={deckId}
          ref={deckRef}
          aria-label={ariaLabel}
          aria-hidden={!open}
          className="gk-psn-deck"
          tabIndex={-1}
        >
          <div className="gk-psn-deck-header">
            <p className="gk-psn-deck-title">{deckTitle}</p>
            <button
              type="button"
              className="gk-nav-btn"
              tabIndex={open ? 0 : -1}
              onClick={close}
            >
              Close
            </button>
          </div>

          <div className="gk-psn-track" role="list">
            {links.map((page, index) => {
              const isCurrent = activeHref !== undefined && activeHref === page.href;
              return (
                <button
                  key={`${page.href}-${index}`}
                  ref={(el) => {
                    cardRefs.current[index] = el;
                  }}
                  type="button"
                  role="listitem"
                  className="gk-psn-card"
                  aria-current={isCurrent ? "page" : undefined}
                  tabIndex={open ? 0 : -1}
                  onClick={(e) => selectPage(page, e)}
                  onKeyDown={(e) => handleCardKeyDown(index, e)}
                >
                  <div className="gk-psn-preview">
                    {page.renderPreview ? (
                      page.renderPreview()
                    ) : page.thumbnail ? (
                      <img src={page.thumbnail} alt="" loading="lazy" decoding="async" />
                    ) : (
                      <span
                        style={{
                          fontSize: "0.8rem",
                          color: "var(--gk-nav-muted)",
                          padding: "0.75rem",
                          textAlign: "center",
                        }}
                      >
                        {page.eyebrow ?? page.label}
                      </span>
                    )}
                  </div>
                  <div className="gk-psn-meta">
                    {page.eyebrow ? <small>{page.eyebrow}</small> : null}
                    <strong>{page.label}</strong>
                    {page.description ? (
                      <span style={{ fontSize: "0.78rem", color: "var(--gk-nav-muted)" }}>{page.description}</span>
                    ) : null}
                  </div>
                </button>
              );
            })}
          </div>
        </nav>
      </div>
    </div>
  );
}
