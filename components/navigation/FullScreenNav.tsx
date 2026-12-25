"use client";

/**
 * Gokulraj Templates — 1. FullScreenNav
 *
 * Menu drops open from the top while the whole page surface shifts and scales
 * down slightly. Links reveal with staggered clip-path + translateY motion.
 * Original MIT implementation. Zero runtime dependencies.
 */

import React, { useCallback, useId, useRef } from "react";
import type { BaseNavProps, NavLink } from "./types";
import { useBodyScrollLock, useControllableOpen, useMenuFocusTrap } from "./useNavUtils";
import "./navigation.css";

export interface FullScreenNavProps extends BaseNavProps {
  /** Page content rendered beneath the top menu so it shifts & scales down when open */
  children?: React.ReactNode;
  /** Lock document scroll while open (default: false when embedded inside a container) */
  lockScroll?: boolean;
}

export function FullScreenNav({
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
  children,
  lockScroll = false,
}: FullScreenNavProps) {
  const [open, setOpen] = useControllableOpen(controlledOpen, defaultOpen, onOpenChange);
  const panelId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => setOpen(false), [setOpen]);
  useMenuFocusTrap(open, panelRef, close, triggerRef);
  useBodyScrollLock(lockScroll && open);

  const handleLinkClick = (link: NavLink, event: React.MouseEvent<HTMLAnchorElement>) => {
    onNavigate?.(link, event);
    setOpen(false);
  };

  return (
    <div
      className={`gk-nav-scope gk-fsn-root ${className}`.trim()}
      data-open={open ? "true" : "false"}
      style={style}
    >
      <header className="gk-fsn-header">
        <a
          href={links[0]?.href ?? "#"}
          className="gk-nav-logo"
          onClick={(e) => {
            if (links[0] && onNavigate) {
              e.preventDefault();
              onNavigate(links[0], e);
              setOpen(false);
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
            aria-controls={panelId}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setOpen((prev) => !prev)}
          >
            <span className="gk-nav-hamburger__line" aria-hidden="true" />
            <span className="gk-nav-hamburger__line" aria-hidden="true" />
          </button>
        </div>
      </header>

      <div
        id={panelId}
        ref={panelRef}
        className="gk-fsn-panel"
        aria-hidden={!open}
        tabIndex={-1}
      >
        <nav aria-label={ariaLabel}>
          <ul className="gk-fsn-list">
            {links.map((link, index) => {
              const isActive = activeHref !== undefined && activeHref === link.href;
              return (
                <li className="gk-fsn-item" key={`${link.href}-${index}`}>
                  <a
                    href={link.href}
                    className="gk-fsn-link"
                    style={{ "--i": index } as React.CSSProperties}
                    aria-current={isActive ? "page" : undefined}
                    tabIndex={open ? 0 : -1}
                    onClick={(e) => handleLinkClick(link, e)}
                  >
                    <span>{link.label}</span>
                    {link.description ? <span className="gk-fsn-desc">{link.description}</span> : null}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      <div className="gk-fsn-page" aria-hidden={open}>
        {children}
      </div>
    </div>
  );
}
