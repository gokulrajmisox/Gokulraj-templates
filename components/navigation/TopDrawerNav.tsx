"use client";

/**
 * Gokulraj Templates — 4. TopDrawerNav
 *
 * Drawer slides cleanly down from the top edge while an animated backdrop
 * darkens the page behind it. Links enter with staggered choreography.
 * Closes on Escape, backdrop click, close button, or link selection.
 * Original MIT implementation. Zero runtime dependencies.
 */

import React, { useCallback, useId, useRef } from "react";
import type { BaseNavProps, NavLink } from "./types";
import { useBodyScrollLock, useControllableOpen, useMenuFocusTrap } from "./useNavUtils";
import "./navigation.css";

export interface TopDrawerNavProps extends BaseNavProps {
  /** Lock document scroll while drawer is open (default: true) */
  lockScroll?: boolean;
}

export function TopDrawerNav({
  links,
  logo = "Brand",
  cta,
  activeHref,
  onNavigate,
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  ariaLabel = "Primary navigation",
  className = "",
  style,
  lockScroll = true,
}: TopDrawerNavProps) {
  const [open, setOpen] = useControllableOpen(controlledOpen, defaultOpen, onOpenChange);
  const drawerId = useId();
  const drawerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => setOpen(false), [setOpen]);
  useMenuFocusTrap(open, drawerRef, close, triggerRef);
  useBodyScrollLock(lockScroll && open);

  const handleLinkClick = (link: NavLink, e: React.MouseEvent<HTMLAnchorElement>) => {
    onNavigate?.(link, e);
    setOpen(false);
  };

  return (
    <div className={`gk-nav-scope ${className}`.trim()} style={style}>
      <header className="gk-tdn-header">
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
            className="gk-nav-hamburger"
            aria-expanded={open}
            aria-controls={drawerId}
            aria-label={open ? "Close navigation drawer" : "Open navigation drawer"}
            onClick={() => setOpen((prev) => !prev)}
          >
            <span className="gk-nav-hamburger__line" aria-hidden="true" />
            <span className="gk-nav-hamburger__line" aria-hidden="true" />
          </button>
        </div>
      </header>

      <div
        className="gk-tdn-backdrop"
        data-open={open ? "true" : "false"}
        aria-hidden="true"
        onClick={close}
      />

      <div
        id={drawerId}
        ref={drawerRef}
        className="gk-tdn-drawer"
        data-open={open ? "true" : "false"}
        role="dialog"
        aria-modal={open || undefined}
        aria-label={ariaLabel}
        aria-hidden={!open}
        tabIndex={-1}
      >
        <div className="gk-tdn-top">
          <span className="gk-nav-logo">{logo}</span>
          <button
            type="button"
            className="gk-nav-btn"
            aria-label="Close navigation drawer"
            tabIndex={open ? 0 : -1}
            onClick={close}
          >
            Close
          </button>
        </div>

        <nav aria-label={ariaLabel}>
          <ul className="gk-tdn-list">
            {links.map((link, index) => {
              const isActive = activeHref !== undefined && activeHref === link.href;
              return (
                <li key={`${link.href}-${index}`}>
                  <a
                    href={link.href}
                    className="gk-tdn-link"
                    style={{ "--i": index } as React.CSSProperties}
                    aria-current={isActive ? "page" : undefined}
                    tabIndex={open ? 0 : -1}
                    onClick={(e) => handleLinkClick(link, e)}
                  >
                    <strong>{link.label}</strong>
                    {link.description ? <span>{link.description}</span> : null}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </div>
  );
}
