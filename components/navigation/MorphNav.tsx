"use client";

/**
 * Gokulraj Templates — MorphNav
 *
 * Merged bar-and-panel navigation rendered as ONE continuous frosted-glass
 * surface (near-black, backdrop-filter: blur(18px), panel radius 32px,
 * padding 60px, 44px links, pill close button — zero eyebrows, badges,
 * subtitles, or decorative icons).
 *
 * Two-phase opening morph:
 *   1. Width expands first:  cubic-bezier(0.2, 0, 0, 1)      0.65s
 *   2. Height expands next:  cubic-bezier(0.3, 0.65, 0.05, 1) 0.65s (0.12s delay)
 * Links stagger in with cubic-bezier(0.19, 1, 0.22, 1), 0.06s apart.
 * Hovering a link fades siblings on hover-capable pointers.
 * Full keyboard navigation, focus trap + Escape close, and instant
 * prefers-reduced-motion fallback.
 *
 * Original MIT implementation. Zero runtime dependencies beyond React.
 */

import React, { useCallback, useId, useRef, useState } from "react";
import type { BaseNavProps, NavLink } from "./types";
import {
  useControllableOpen,
  useMenuFocusTrap,
  usePrefersReducedMotion,
} from "./useNavUtils";
import "./navigation.css";

export interface MorphNavProps extends Omit<BaseNavProps, "cta"> {
  /** Label for the closed trigger button (default: "Menu") */
  triggerLabel?: string;
  /** Label for the pill close button when open (default: "Close") */
  closeLabel?: string;
  /** Optional expanded surface width in px (default: 560) */
  expandedWidth?: number;
  /** Optional expanded surface height in px (default: auto-sized from links) */
  expandedHeight?: number;
}

export function MorphNav({
  links,
  logo = "Studio",
  activeHref,
  onNavigate,
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  triggerLabel = "Menu",
  closeLabel = "Close",
  expandedWidth = 560,
  expandedHeight,
  ariaLabel = "Primary navigation",
  className = "",
  style,
}: MorphNavProps) {
  const [open, setOpen] = useControllableOpen(controlledOpen, defaultOpen, onOpenChange);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  const surfaceRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  const close = useCallback(() => {
    setHoveredIdx(null);
    setOpen(false);
  }, [setOpen]);

  useMenuFocusTrap(open, surfaceRef, close, triggerRef);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, link: NavLink) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(link);
    }
    close();
  };

  const computedHeight = expandedHeight ?? Math.max(360, 180 + links.length * 64);

  return (
    <nav
      aria-label={ariaLabel}
      className={`gk-nav-scope gk-mnav ${open ? "is-open" : ""} ${reducedMotion ? "is-reduced" : ""} ${className}`}
      style={
        {
          ...style,
          "--gk-mnav-open-w": `${expandedWidth}px`,
          "--gk-mnav-open-h": `${computedHeight}px`,
        } as React.CSSProperties
      }
    >
      {open ? (
        <div
          className="gk-mnav-backdrop"
          aria-hidden="true"
          onClick={close}
        />
      ) : null}

      <div
        ref={surfaceRef}
        className="gk-mnav-surface"
        data-open={open ? "true" : "false"}
      >
        <div className="gk-mnav-bar">
          <a
            href="#top"
            className="gk-mnav-logo"
            onClick={(e) => {
              if (onNavigate) {
                e.preventDefault();
                onNavigate({ label: typeof logo === "string" ? logo : "Home", href: "#top" });
              }
              if (open) close();
            }}
          >
            {logo}
          </a>

          <button
            ref={triggerRef}
            type="button"
            className="gk-mnav-pill-btn"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? closeLabel : triggerLabel}
          </button>
        </div>

        <div
          id={panelId}
          className={`gk-mnav-panel ${hoveredIdx !== null ? "has-hover" : ""}`}
          aria-hidden={!open}
        >
          <ul className="gk-mnav-list" role="list">
            {links.map((link, idx) => {
              const isCurrent = activeHref === link.href;
              const isDimmed = hoveredIdx !== null && hoveredIdx !== idx;
              return (
                <li
                  key={link.href}
                  className="gk-mnav-item"
                  style={{ "--gk-mnav-idx": idx } as React.CSSProperties}
                >
                  <a
                    href={link.href}
                    className={`gk-mnav-link ${isCurrent ? "is-active" : ""} ${isDimmed ? "is-dimmed" : ""}`}
                    aria-current={isCurrent ? "page" : undefined}
                    tabIndex={open ? 0 : -1}
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onMouseLeave={() => setHoveredIdx(null)}
                    onFocus={() => setHoveredIdx(idx)}
                    onBlur={() => setHoveredIdx(null)}
                    onClick={(e) => handleLinkClick(e, link)}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </nav>
  );
}
