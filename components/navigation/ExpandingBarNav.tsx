"use client";

/**
 * Gokulraj Templates — 6. ExpandingBarNav (Apple-style FLIP bar)
 *
 * Sticky editorial bar where the title AND CTA button glide smoothly between
 * their spacious top positions and compact scrolled positions using true FLIP
 * (First → Last → Invert → Play via GPU transforms only, zero layout thrash)
 * while secondary links fade/slide in between them.
 * Original MIT implementation. Zero runtime dependencies.
 */

import React, { useCallback, useId, useLayoutEffect, useRef } from "react";
import type { BaseNavProps, NavLink } from "./types";
import {
  useControllableOpen,
  useMenuFocusTrap,
  usePrefersReducedMotion,
  useScrollSpy,
} from "./useNavUtils";
import "./navigation.css";

export interface ExpandingBarNavProps extends BaseNavProps {
  /** Scroll offset in px before transitioning to compact bar (default: 72) */
  scrollThreshold?: number;
  /** Optional scrollable container ref when previewed inside a bounded pane */
  scrollContainerRef?: React.RefObject<HTMLElement | null>;
  /** Force scrolled/compact state (useful for previews) */
  forceScrolled?: boolean;
}

export function ExpandingBarNav({
  links,
  logo = "Product",
  cta = { label: "Explore" },
  activeHref,
  onNavigate,
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  ariaLabel = "Section navigation",
  className = "",
  style,
  scrollThreshold = 72,
  scrollContainerRef,
  forceScrolled = false,
}: ExpandingBarNavProps) {
  const [open, setOpen] = useControllableOpen(controlledOpen, defaultOpen, onOpenChange);
  const { scrolled: rawScrolled, activeIndex } = useScrollSpy(links, scrollThreshold, scrollContainerRef);
  const scrolled = forceScrolled || rawScrolled;
  const reducedMotion = usePrefersReducedMotion();

  const titleRef = useRef<HTMLAnchorElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const committedTitleRect = useRef<DOMRect | null>(null);
  const committedRightRect = useRef<DOMRect | null>(null);
  const prevScrolled = useRef<boolean>(scrolled);

  const mobileSheetId = useId();
  const mobileSheetRef = useRef<HTMLDivElement>(null);
  const mobileToggleRef = useRef<HTMLButtonElement>(null);

  const closeMobile = useCallback(() => setOpen(false), [setOpen]);
  useMenuFocusTrap(open, mobileSheetRef, closeMobile, mobileToggleRef);

  // FLIP: Compare previously committed rect (First) with newly laid-out rect (Last)
  useLayoutEffect(() => {
    const titleEl = titleRef.current;
    const rightEl = rightRef.current;
    const didChange = prevScrolled.current !== scrolled;
    prevScrolled.current = scrolled;

    const playFlip = (el: HTMLElement | null, first: DOMRect | null): DOMRect | null => {
      if (!el) return null;
      const last = el.getBoundingClientRect();
      if (didChange && !reducedMotion && first) {
        const dx = first.left - last.left;
        const dy = first.top - last.top;
        const sx = last.width > 0 ? first.width / last.width : 1;
        const sy = last.height > 0 ? first.height / last.height : 1;
        if (Math.abs(dx) >= 0.5 || Math.abs(dy) >= 0.5 || Math.abs(sx - 1) >= 0.01 || Math.abs(sy - 1) >= 0.01) {
          el.style.transition = "none";
          el.style.transformOrigin = "top left";
          el.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${sx}, ${sy})`;
          // Force single frame commit before releasing to play transform
          void el.offsetWidth;
          el.style.transition = "transform 480ms cubic-bezier(0.22, 1, 0.36, 1)";
          el.style.transform = "translate3d(0, 0, 0) scale(1, 1)";
        }
      }
      return last;
    };

    committedTitleRect.current = playFlip(titleEl, committedTitleRect.current);
    committedRightRect.current = playFlip(rightEl, committedRightRect.current);
  }, [scrolled, reducedMotion]);

  const activeLink =
    links.find((l) => activeHref !== undefined && l.href === activeHref) ?? links[activeIndex];

  const handleLinkClick = (link: NavLink, e: React.MouseEvent<HTMLAnchorElement>) => {
    onNavigate?.(link, e);
    setOpen(false);
  };

  return (
    <nav
      aria-label={ariaLabel}
      className={`gk-nav-scope gk-ebn ${className}`.trim()}
      data-scrolled={scrolled ? "true" : "false"}
      style={style}
    >
      <div className="gk-ebn-inner">
        <a
          ref={titleRef}
          href={links[0]?.href ?? "#"}
          className="gk-nav-logo gk-ebn-title"
          onClick={(e) => {
            if (links[0] && onNavigate) {
              e.preventDefault();
              handleLinkClick(links[0], e);
            }
          }}
        >
          {logo}
        </a>

        <ul className="gk-ebn-links">
          {links.map((link, index) => {
            const isCurrent = activeLink?.href === link.href;
            return (
              <li key={`${link.href}-${index}`}>
                <a
                  href={link.href}
                  className="gk-ebn-link"
                  aria-current={isCurrent ? "page" : undefined}
                  tabIndex={scrolled ? 0 : -1}
                  onClick={(e) => handleLinkClick(link, e)}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div ref={rightRef} className="gk-ebn-right">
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
            ref={mobileToggleRef}
            type="button"
            className="gk-nav-hamburger gk-ebn-mobile-btn"
            aria-expanded={open}
            aria-controls={mobileSheetId}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((prev) => !prev)}
          >
            <span className="gk-nav-hamburger__line" aria-hidden="true" />
            <span className="gk-nav-hamburger__line" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        id={mobileSheetId}
        ref={mobileSheetRef}
        className="gk-ebn-mobile-sheet"
        hidden={!open}
        tabIndex={-1}
      >
        {links.map((link, index) => (
          <a
            key={`${link.href}-${index}`}
            href={link.href}
            className="gk-ebn-link"
            style={{ width: "100%" }}
            aria-current={activeLink?.href === link.href ? "page" : undefined}
            onClick={(e) => handleLinkClick(link, e)}
          >
            {link.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
