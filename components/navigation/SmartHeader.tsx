"use client";

/**
 * Gokulraj Templates — SmartHeader (Default E-Commerce Header)
 *
 * Inspired by smart-header usability testing: smoothly tucks away on scroll
 * down to maximize content viewport, then returns immediately (260ms < 500ms)
 * on any upward scroll. Never stays hidden at top, while the mobile menu is
 * open, or while keyboard focus is inside the header (:focus-within).
 *
 * Original MIT implementation. Zero runtime dependencies.
 */

import React, { useCallback, useEffect, useId, useRef, useState } from "react";
import type { BaseNavProps, NavLink } from "./types";
import { useControllableOpen, useMenuFocusTrap } from "./useNavUtils";
import "./navigation.css";

export interface SmartHeaderProps extends BaseNavProps {
  /** Scroll offset in px before hiding on downward scroll is allowed (default: 80) */
  hideThreshold?: number;
  /** Minimum scroll delta in px to avoid jitter (default: 8) */
  scrollDelta?: number;
  /** Optional scroll container ref when previewed inside a bounded pane */
  scrollContainerRef?: React.RefObject<HTMLElement | null>;
  /** Optional right-side slot (e.g. cart button, account icon, search trigger) */
  trailingSlot?: React.ReactNode;
}

export function SmartHeader({
  links,
  logo = "Store",
  cta,
  activeHref,
  onNavigate,
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  ariaLabel = "Primary navigation",
  className = "",
  style,
  hideThreshold = 80,
  scrollDelta = 8,
  scrollContainerRef,
  trailingSlot,
}: SmartHeaderProps) {
  const [open, setOpen] = useControllableOpen(controlledOpen, defaultOpen, onOpenChange);
  const [hidden, setHidden] = useState(false);
  const [elevated, setElevated] = useState(false);
  const lastYRef = useRef(0);
  const menuId = useId();
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => setOpen(false), [setOpen]);
  useMenuFocusTrap(open, menuRef, close, toggleRef);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const container = scrollContainerRef?.current ?? null;
    lastYRef.current = container ? container.scrollTop : window.scrollY;
    let ticking = false;

    const update = () => {
      ticking = false;
      const y = container ? container.scrollTop : window.scrollY;
      const delta = y - lastYRef.current;

      setElevated(y > 12);

      if (y <= hideThreshold || open) {
        setHidden(false);
        lastYRef.current = y;
        return;
      }

      if (Math.abs(delta) < scrollDelta) return;

      if (delta > 0) {
        // Scrolling down — tuck away cleanly
        setHidden(true);
      } else {
        // Scrolling up — return instantaneously (< 500ms)
        setHidden(false);
      }
      lastYRef.current = y;
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    };

    const target: EventTarget = container ?? window;
    target.addEventListener("scroll", onScroll, { passive: true });
    return () => target.removeEventListener("scroll", onScroll);
  }, [hideThreshold, scrollDelta, open, scrollContainerRef]);

  const handleLinkClick = (link: NavLink, e: React.MouseEvent<HTMLAnchorElement>) => {
    onNavigate?.(link, e);
    setOpen(false);
  };

  return (
    <header
      className={`gk-nav-scope gk-sh ${className}`.trim()}
      data-hidden={hidden && !open ? "true" : "false"}
      data-elevated={elevated ? "true" : "false"}
      style={style}
    >
      <div className="gk-sh-inner">
        <a
          href={links[0]?.href ?? "#"}
          className="gk-nav-logo"
          onClick={(e) => {
            if (links[0] && onNavigate) {
              e.preventDefault();
              handleLinkClick(links[0], e);
            }
          }}
        >
          {logo}
        </a>

        <nav aria-label={ariaLabel} className="gk-sh-links-wrap">
          <ul className="gk-sh-links">
            {links.map((link, index) => {
              const isActive = activeHref !== undefined && activeHref === link.href;
              return (
                <li key={`${link.href}-${index}`}>
                  <a
                    href={link.href}
                    className="gk-sh-link"
                    aria-current={isActive ? "page" : undefined}
                    onClick={(e) => handleLinkClick(link, e)}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="gk-sh-actions">
          {trailingSlot}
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
            ref={toggleRef}
            type="button"
            className="gk-nav-hamburger gk-sh-mobile-btn"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((prev) => !prev)}
          >
            <span className="gk-nav-hamburger__line" aria-hidden="true" />
            <span className="gk-nav-hamburger__line" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        id={menuId}
        ref={menuRef}
        className="gk-sh-mobile-menu"
        hidden={!open}
        tabIndex={-1}
      >
        <nav aria-label={`${ariaLabel} mobile`}>
          <ul className="gk-mn-mobile-list">
            {links.map((link, index) => (
              <li key={`${link.href}-${index}`}>
                <a
                  href={link.href}
                  className="gk-mn-mobile-link"
                  aria-current={activeHref === link.href ? "page" : undefined}
                  onClick={(e) => handleLinkClick(link, e)}
                >
                  <span>{link.label}</span>
                  {link.description ? (
                    <small style={{ color: "var(--gk-nav-muted)", fontWeight: 400 }}>{link.description}</small>
                  ) : null}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
