"use client";

import React, { useCallback, useEffect, useId, useRef, useState } from "react";
import type { MenuFromButtonProps } from "./types";
import "./microinteractions.css";

/**
 * MenuFromButton — popover menu that computes transform-origin directly from
 * the exact clicked trigger button, closes on Escape/outside click, and
 * restores focus to the trigger.
 */
export function MenuFromButton({
  triggerLabel,
  items,
  align = "start",
  triggerAriaLabel,
  className = "",
}: MenuFromButtonProps) {
  const menuId = useId();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [open, setOpen] = useState(false);
  const [origin, setOrigin] = useState("top left");

  const computeOrigin = useCallback(() => {
    const trigger = triggerRef.current;
    const menu = menuRef.current;
    if (!trigger || !menu) return;
    const tRect = trigger.getBoundingClientRect();
    const mRect = menu.getBoundingClientRect();
    const originX = tRect.left + tRect.width / 2 - mRect.left;
    const originY = tRect.bottom - mRect.top;
    setOrigin(`${Math.round(originX)}px ${Math.round(originY)}px`);
  }, []);

  const closeMenu = useCallback((restoreFocus = true) => {
    setOpen(false);
    if (restoreFocus) triggerRef.current?.focus();
  }, []);

  const toggleMenu = () => {
    if (open) {
      closeMenu(true);
    } else {
      computeOrigin();
      setOpen(true);
      window.requestAnimationFrame(() => {
        const firstEnabled = itemRefs.current.find((el) => el && !el.disabled);
        firstEnabled?.focus();
      });
    }
  };

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) closeMenu(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeMenu(true);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, closeMenu]);

  const handleMenuKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const enabled = itemRefs.current.filter((el): el is HTMLButtonElement => Boolean(el && !el.disabled));
    const idx = enabled.indexOf(document.activeElement as HTMLButtonElement);
    if (e.key === "ArrowDown") {
      e.preventDefault();
      enabled[(idx + 1 + enabled.length) % enabled.length]?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      enabled[(idx - 1 + enabled.length) % enabled.length]?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      enabled[0]?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      enabled[enabled.length - 1]?.focus();
    }
  };

  return (
    <div ref={rootRef} className={`gk-mi-menu-root ${className}`.trim()}>
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={triggerAriaLabel}
        className="gk-mi-btn"
        onClick={toggleMenu}
      >
        <span className="gk-mi-btn-label">{triggerLabel}</span>
      </button>
      <div
        ref={menuRef}
        id={menuId}
        role="menu"
        data-align={align}
        data-open={open ? "true" : "false"}
        className="gk-mi-menu"
        style={{ transformOrigin: origin }}
        aria-hidden={!open}
        onKeyDown={handleMenuKeyDown}
      >
        {items.map((item, idx) => (
          <button
            key={item.id}
            ref={(el) => {
              itemRefs.current[idx] = el;
            }}
            type="button"
            role="menuitem"
            tabIndex={open ? -1 : -1}
            disabled={item.disabled}
            data-destructive={item.destructive ? "true" : "false"}
            className="gk-mi-menu-item"
            onClick={() => {
              item.onSelect();
              closeMenu(true);
            }}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}
