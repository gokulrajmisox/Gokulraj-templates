"use client";

/**
 * Gokulraj Templates — 7. BottomFloatingNav
 *
 * Floating pill bar anchored at bottom center. When opened, the bar itself
 * smoothly morphs into a circular close (X) button while the navigation menu
 * grows upward above it with staggered link reveals.
 * Respects env(safe-area-inset-bottom). Original MIT implementation. Zero deps.
 */

import React, { useCallback, useId, useRef } from "react";
import type { BaseNavProps, NavLink } from "./types";
import { useControllableOpen, useMenuFocusTrap } from "./useNavUtils";
import "./navigation.css";

export interface BottomFloatingNavProps extends BaseNavProps {
  /** Number of inline quick links shown inside the collapsed bar on desktop (default: 2) */
  quickLinkCount?: number;
  /** Use absolute positioning when mounted inside a bounded preview container */
  contained?: boolean;
}

export function BottomFloatingNav({
  links,
  logo = "Menu",
  cta,
  activeHref,
  onNavigate,
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  ariaLabel = "Floating navigation",
  className = "",
  style,
  quickLinkCount = 2,
  contained = false,
}: BottomFloatingNavProps) {
  const [open, setOpen] = useControllableOpen(controlledOpen, defaultOpen, onOpenChange);
  const menuId = useId();
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => setOpen(false), [setOpen]);
  useMenuFocusTrap(open, menuRef, close, toggleRef);

  const handleLinkClick = (link: NavLink, e: React.MouseEvent<HTMLAnchorElement>) => {
    onNavigate?.(link, e);
    setOpen(false);
  };

  const quickLinks = links.slice(0, quickLinkCount);

  return (
    <div
      className={`gk-nav-scope gk-bfn-wrap ${className}`.trim()}
      data-open={open ? "true" : "false"}
      style={{
        ...(contained ? { position: "absolute" } : null),
        ...style,
      }}
    >
      <nav
        id={menuId}
        ref={menuRef}
        aria-label={ariaLabel}
        aria-hidden={!open}
        className="gk-bfn-menu"
        tabIndex={-1}
      >
        <ul className="gk-bfn-list">
          {links.map((link, index) => {
            const isActive = activeHref !== undefined && activeHref === link.href;
            return (
              <li key={`${link.href}-${index}`}>
                <a
                  href={link.href}
                  className="gk-bfn-link"
                  style={{ "--i": links.length - 1 - index } as React.CSSProperties}
                  aria-current={isActive ? "page" : undefined}
                  tabIndex={open ? 0 : -1}
                  onClick={(e) => handleLinkClick(link, e)}
                >
                  <span>{link.label}</span>
                  {link.description ? <small>{link.description}</small> : null}
                </a>
              </li>
            );
          })}
          {cta ? (
            <li style={{ marginTop: "0.35rem" }}>
              {cta.href ? (
                <a
                  href={cta.href}
                  className="gk-nav-btn"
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
                  className="gk-nav-btn"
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
      </nav>

      <div className="gk-bfn-bar">
        <div className="gk-bfn-bar-content" aria-hidden={open}>
          <span style={{ fontWeight: 640, fontSize: "0.88rem", whiteSpace: "nowrap" }}>{logo}</span>
          <div style={{ display: "flex", alignItems: "center", gap: "0.15rem" }}>
            {quickLinks.map((link, idx) => (
              <a
                key={`${link.href}-${idx}`}
                href={link.href}
                className="gk-bfn-quick-link"
                tabIndex={open ? -1 : 0}
                onClick={(e) => handleLinkClick(link, e)}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <button
          ref={toggleRef}
          type="button"
          className="gk-bfn-toggle"
          aria-expanded={open}
          aria-controls={menuId}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setOpen((prev) => !prev)}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            {open ? (
              <path d="M4.5 4.5l9 9M13.5 4.5l-9 9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            ) : (
              <path d="M3 6h12M3 12h12" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>
    </div>
  );
}
