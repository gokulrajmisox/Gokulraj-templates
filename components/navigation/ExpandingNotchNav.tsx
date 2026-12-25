"use client";

/**
 * Gokulraj Templates — 3. ExpandingNotchNav
 *
 * Starts as a compact centered pill/notch at the top; on scroll it smoothly
 * expands wider to reveal the active section label (scrollspy) and live
 * reading progress bar. Collapses back at top. Clicking toggles a quick-jump menu.
 * Original MIT implementation. Zero runtime dependencies.
 */

import React, { useCallback, useId, useRef } from "react";
import type { BaseNavProps, NavLink } from "./types";
import { useControllableOpen, useMenuFocusTrap, useScrollSpy } from "./useNavUtils";
import "./navigation.css";

export interface ExpandingNotchNavProps extends BaseNavProps {
  /** Scroll offset in px before the notch expands (default: 48) */
  scrollThreshold?: number;
  /** Optional scrollable container ref when previewed inside a bounded pane */
  scrollContainerRef?: React.RefObject<HTMLElement | null>;
  /** Force expanded state (useful for previews) */
  forceExpanded?: boolean;
}

export function ExpandingNotchNav({
  links,
  logo = "Brand",
  cta,
  activeHref,
  onNavigate,
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  ariaLabel = "Section navigation",
  className = "",
  style,
  scrollThreshold = 48,
  scrollContainerRef,
  forceExpanded = false,
}: ExpandingNotchNavProps) {
  const [open, setOpen] = useControllableOpen(controlledOpen, defaultOpen, onOpenChange);
  const { scrolled, progress, activeIndex } = useScrollSpy(links, scrollThreshold, scrollContainerRef);
  const expanded = forceExpanded || scrolled || open;
  const activeLink =
    links.find((l) => activeHref !== undefined && l.href === activeHref) ?? links[activeIndex] ?? links[0];

  const menuId = useId();
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => setOpen(false), [setOpen]);
  useMenuFocusTrap(open, menuRef, close, toggleRef);

  const handleLinkClick = (link: NavLink, e: React.MouseEvent<HTMLAnchorElement>) => {
    onNavigate?.(link, e);
    setOpen(false);
  };

  return (
    <div
      className={`gk-nav-scope gk-notch-wrap ${className}`.trim()}
      style={{ "--gk-progress": progress, ...style } as React.CSSProperties}
    >
      <nav aria-label={ariaLabel} className="gk-notch" data-expanded={expanded ? "true" : "false"} data-open={open ? "true" : "false"}>
        <a
          href={links[0]?.href ?? "#"}
          className="gk-notch-brand"
          onClick={(e) => {
            if (links[0] && onNavigate) {
              e.preventDefault();
              handleLinkClick(links[0], e);
            }
          }}
        >
          {logo}
        </a>

        <div className="gk-notch-status" aria-live="polite">
          <span>{activeLink?.label}</span>
          <span className="gk-notch-pct">{Math.round(progress * 100)}%</span>
        </div>

        <button
          ref={toggleRef}
          type="button"
          className="gk-notch-toggle"
          aria-expanded={open}
          aria-controls={menuId}
          aria-label={open ? "Collapse navigation menu" : "Expand navigation menu"}
          onClick={() => setOpen((prev) => !prev)}
        >
          <span className="gk-sr-only">{open ? "Close menu" : "Open menu"}</span>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            {open ? (
              <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            ) : (
              <path d="M2.5 5.5h11M2.5 10.5h11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            )}
          </svg>
        </button>

        <div className="gk-notch-progress" role="progressbar" aria-label="Scroll progress" aria-valuenow={Math.round(progress * 100)} aria-valuemin={0} aria-valuemax={100}>
          <span />
        </div>
      </nav>

      <div
        id={menuId}
        ref={menuRef}
        className="gk-notch-menu"
        data-open={open ? "true" : "false"}
        aria-hidden={!open}
        tabIndex={-1}
      >
        <ul className="gk-notch-menu-list">
          {links.map((link, index) => {
            const isCurrent = activeLink?.href === link.href;
            return (
              <li key={`${link.href}-${index}`}>
                <a
                  href={link.href}
                  className="gk-notch-menu-link"
                  aria-current={isCurrent ? "page" : undefined}
                  tabIndex={open ? 0 : -1}
                  onClick={(e) => handleLinkClick(link, e)}
                >
                  <span>{link.label}</span>
                  {link.badge ? <small style={{ opacity: 0.65 }}>{link.badge}</small> : null}
                </a>
              </li>
            );
          })}
          {cta ? (
            <li style={{ marginTop: "0.35rem" }}>
              {cta.href ? (
                <a
                  href={cta.href}
                  className="gk-nav-btn gk-nav-btn--primary"
                  style={{ width: "100%", background: "var(--gk-nav-fg-inverse)", color: "var(--gk-nav-fg)" }}
                  tabIndex={open ? 0 : -1}
                  onClick={(e) => {
                    cta.onClick?.(e);
                    setOpen(false);
                  }}
                >
                  {cta.label}
                </a>
              ) : (
                <button
                  type="button"
                  className="gk-nav-btn gk-nav-btn--primary"
                  style={{ width: "100%", background: "var(--gk-nav-fg-inverse)", color: "var(--gk-nav-fg)" }}
                  tabIndex={open ? 0 : -1}
                  onClick={(e) => {
                    cta.onClick?.(e);
                    setOpen(false);
                  }}
                >
                  {cta.label}
                </button>
              )}
            </li>
          ) : null}
        </ul>
      </div>
    </div>
  );
}
