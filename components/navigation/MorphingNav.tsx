"use client";

/**
 * Gokulraj Templates — 2. MorphingNav
 *
 * Shared-layout style navigation bar where a single floating panel smoothly
 * morphs its width, height, and horizontal offset (GPU translate3d) to fit
 * each item's content as you move between triggers — zero jump cuts.
 * Recomposes to an accessible vertical sheet on mobile (<768px).
 * Original MIT implementation. Zero runtime dependencies.
 */

import React, { useCallback, useId, useLayoutEffect, useRef, useState } from "react";
import type { BaseNavProps, NavLink } from "./types";
import { useControllableOpen, useMenuFocusTrap } from "./useNavUtils";
import "./navigation.css";

export type MorphingNavProps = BaseNavProps;

export function MorphingNav({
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
}: MorphingNavProps) {
  const [open, setOpen] = useControllableOpen(controlledOpen, defaultOpen, onOpenChange);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [panelStyle, setPanelStyle] = useState<{ w: number; h: number; x: number }>({ w: 280, h: 120, x: 16 });

  const navRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const paneRef = useRef<HTMLDivElement>(null);
  const mobileRef = useRef<HTMLDivElement>(null);
  const mobileToggleRef = useRef<HTMLButtonElement>(null);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const closeTimerRef = useRef<number | null>(null);

  const panelId = useId();
  const mobileId = useId();

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const closeDesktop = useCallback(() => {
    setActiveIndex(null);
    setOpen(false);
  }, [setOpen]);

  const closeMobile = useCallback(() => {
    setOpen(false);
  }, [setOpen]);

  const scheduleClose = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setActiveIndex(null);
      setOpen(false);
    }, 120);
  };

  useMenuFocusTrap(open && activeIndex !== null, panelRef, closeDesktop);
  useMenuFocusTrap(open && activeIndex === null, mobileRef, closeMobile, mobileToggleRef);

  const openItem = (index: number) => {
    clearCloseTimer();
    setActiveIndex(index);
    setOpen(true);
  };

  const activeItem = activeIndex !== null ? links[activeIndex] : null;
  const hasDesktopPanel = Boolean(activeItem && (activeItem.children?.length || activeItem.description));

  useLayoutEffect(() => {
    if (!hasDesktopPanel || activeIndex === null) return;
    const pane = paneRef.current;
    const nav = navRef.current;
    const trigger = triggerRefs.current[activeIndex];
    if (!pane || !nav || !trigger) return;

    const w = Math.ceil(pane.offsetWidth);
    const h = Math.ceil(pane.offsetHeight);
    const navRect = nav.getBoundingClientRect();
    const trigRect = trigger.getBoundingClientRect();
    const rawX = trigRect.left - navRect.left + trigRect.width / 2 - w / 2;
    const maxX = Math.max(12, navRect.width - w - 12);
    const x = Math.round(Math.min(maxX, Math.max(12, rawX)));

    setPanelStyle({ w, h, x });
  }, [activeIndex, hasDesktopPanel, links]);

  const handleTriggerKeyDown = (index: number, e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      const next = (index + 1) % links.length;
      triggerRefs.current[next]?.focus();
      if (hasDesktopPanel) openItem(next);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      const prev = (index - 1 + links.length) % links.length;
      triggerRefs.current[prev]?.focus();
      if (hasDesktopPanel) openItem(prev);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      openItem(index);
    } else if (e.key === "Escape") {
      e.preventDefault();
      closeDesktop();
    }
  };

  const handleNavigate = (link: NavLink, e: React.MouseEvent<HTMLAnchorElement>) => {
    onNavigate?.(link, e);
    setActiveIndex(null);
    setOpen(false);
  };

  return (
    <nav
      ref={navRef}
      aria-label={ariaLabel}
      className={`gk-nav-scope gk-mn-nav ${className}`.trim()}
      style={style}
      onMouseLeave={scheduleClose}
      onMouseEnter={clearCloseTimer}
    >
      <a
        href={links[0]?.href ?? "#"}
        className="gk-nav-logo"
        onClick={(e) => {
          if (links[0] && onNavigate) {
            e.preventDefault();
            handleNavigate(links[0], e);
          }
        }}
      >
        {logo}
      </a>

      <ul className="gk-mn-triggers" role="menubar">
        {links.map((link, index) => {
          const isExpandable = Boolean(link.children?.length || link.description);
          const isOpenItem = open && activeIndex === index && isExpandable;
          const isActive = activeHref !== undefined && activeHref === link.href;

          if (!isExpandable) {
            return (
              <li key={`${link.href}-${index}`} role="none">
                <a
                  role="menuitem"
                  href={link.href}
                  className="gk-mn-trigger"
                  aria-current={isActive ? "page" : undefined}
                  onMouseEnter={scheduleClose}
                  onClick={(e) => handleNavigate(link, e)}
                >
                  {link.label}
                </a>
              </li>
            );
          }

          return (
            <li key={`${link.href}-${index}`} role="none">
              <button
                ref={(el) => {
                  triggerRefs.current[index] = el;
                }}
                type="button"
                role="menuitem"
                className="gk-mn-trigger"
                aria-expanded={isOpenItem}
                aria-controls={panelId}
                aria-current={isActive ? "page" : undefined}
                onMouseEnter={() => openItem(index)}
                onClick={() => (isOpenItem ? closeDesktop() : openItem(index))}
                onKeyDown={(e) => handleTriggerKeyDown(index, e)}
              >
                <span>{link.label}</span>
                <span className="gk-mn-chevron" aria-hidden="true" />
              </button>
            </li>
          );
        })}
      </ul>

      <div className="gk-mn-actions">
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
          className="gk-nav-hamburger gk-mn-mobile-toggle"
          aria-expanded={open && activeIndex === null}
          aria-controls={mobileId}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => {
            setActiveIndex(null);
            setOpen((prev) => !prev);
          }}
        >
          <span className="gk-nav-hamburger__line" aria-hidden="true" />
          <span className="gk-nav-hamburger__line" aria-hidden="true" />
        </button>
      </div>

      {/* Desktop morphing shared-layout panel */}
      <div className="gk-mn-stage" aria-hidden={!hasDesktopPanel || !open}>
        <div
          id={panelId}
          ref={panelRef}
          className="gk-mn-panel"
          data-open={open && hasDesktopPanel ? "true" : "false"}
          tabIndex={-1}
          style={
            {
              width: `${panelStyle.w}px`,
              height: `${panelStyle.h}px`,
              "--gk-mn-x": `${panelStyle.x}px`,
            } as React.CSSProperties
          }
        >
          {activeItem ? (
            <div key={activeIndex} ref={paneRef} className="gk-mn-pane">
              {activeItem.children && activeItem.children.length > 0 ? (
                <ul className="gk-mn-grid" data-cols={activeItem.children.length >= 3 ? "2" : "1"}>
                  {activeItem.children.map((child, idx) => (
                    <li key={`${child.href}-${idx}`}>
                      <a
                        href={child.href}
                        className="gk-mn-sublink"
                        onClick={(e) => handleNavigate(child, e)}
                      >
                        <strong>{child.label}</strong>
                        {child.description ? <span>{child.description}</span> : null}
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <a
                  href={activeItem.href}
                  className="gk-mn-sublink"
                  onClick={(e) => handleNavigate(activeItem, e)}
                >
                  <strong>{activeItem.label}</strong>
                  {activeItem.description ? <span>{activeItem.description}</span> : null}
                </a>
              )}
            </div>
          ) : null}
        </div>
      </div>

      {/* Mobile vertical menu (<768px) */}
      <div
        id={mobileId}
        ref={mobileRef}
        className="gk-mn-mobile-menu"
        data-open={open && activeIndex === null ? "true" : "false"}
        aria-hidden={!(open && activeIndex === null)}
        tabIndex={-1}
      >
        <ul className="gk-mn-mobile-list">
          {links.map((link, idx) => (
            <li key={`${link.href}-${idx}`}>
              <a
                href={link.href}
                className="gk-mn-mobile-link"
                aria-current={activeHref === link.href ? "page" : undefined}
                tabIndex={open && activeIndex === null ? 0 : -1}
                onClick={(e) => handleNavigate(link, e)}
              >
                <span>{link.label}</span>
                {link.description ? (
                  <small style={{ color: "var(--gk-nav-muted)", fontWeight: 400 }}>{link.description}</small>
                ) : null}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
