"use client";

/**
 * Gokulraj Templates — DrawerNav (Section 42.1)
 *
 * Strictly for SECONDARY / rare destinations (Settings, Help, Account, Legal, Sign Out)
 * — never primary daily navigation.
 * Supports `overlay` and `push-over` variants (inspired by ../tab-bar/PushDrawer,
 * compressed under the <300ms interactive ceiling), with focus trap + Escape close
 * + overscroll-behavior: contain.
 */

import React, { useCallback, useId, useRef } from "react";
import { useControllableOpen, useMenuFocusTrap } from "../navigation/useNavUtils";
import type { DrawerNavItem } from "./types";
import "./mobile-nav.css";

export interface DrawerNavProps {
  items: DrawerNavItem[];
  children: React.ReactNode;
  variant?: "overlay" | "push-over";
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (next: boolean) => void;
  onSelect?: (item: DrawerNavItem) => void;
  title?: string;
  triggerLabel?: string;
  className?: string;
  style?: React.CSSProperties;
}

export function DrawerNav({
  items,
  children,
  variant = "push-over",
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  onSelect,
  title = "Account & Settings",
  triggerLabel = "Menu",
  className = "",
  style,
}: DrawerNavProps) {
  const [open, setOpen] = useControllableOpen(controlledOpen, defaultOpen, onOpenChange);
  const drawerId = useId();
  const panelRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => setOpen(false), [setOpen]);
  useMenuFocusTrap(open, panelRef, close, triggerRef);

  return (
    <div
      className={`gk-mn-scope gk-mn-drawer-root ${className}`.trim()}
      data-open={open ? "true" : "false"}
      data-variant={variant}
      style={style}
    >
      <div className="gk-mn-drawer-backdrop" aria-hidden="true" onClick={close} />

      <nav
        ref={panelRef}
        id={drawerId}
        aria-label={title}
        aria-hidden={!open}
        className="gk-mn-drawer-panel"
      >
        <div className="gk-mn-drawer-head">
          <strong style={{ fontSize: "0.92rem" }}>{title}</strong>
          <button
            type="button"
            className="gk-mn-icon-btn"
            tabIndex={open ? 0 : -1}
            onClick={close}
            aria-label={`Close ${title}`}
          >
            Close
          </button>
        </div>

        {items.map((item) => {
          const commonProps = {
            className: "gk-mn-drawer-item",
            "data-destructive": item.destructive ? "true" : undefined,
            tabIndex: open ? 0 : -1,
          };
          if (item.href) {
            return (
              <a
                key={item.id}
                href={item.href}
                {...commonProps}
                onClick={() => {
                  item.onSelect?.();
                  onSelect?.(item);
                  close();
                }}
              >
                {item.icon ? <span aria-hidden="true">{item.icon}</span> : null}
                <span>{item.label}</span>
              </a>
            );
          }
          return (
            <button
              key={item.id}
              type="button"
              {...commonProps}
              onClick={() => {
                item.onSelect?.();
                onSelect?.(item);
                close();
              }}
            >
              {item.icon ? <span aria-hidden="true">{item.icon}</span> : null}
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="gk-mn-drawer-screen">
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "8px 12px",
            borderBottom: "1px solid var(--gk-mn-border)",
            background: "var(--gk-mn-surface)",
          }}
        >
          <button
            ref={triggerRef}
            type="button"
            className="gk-mn-icon-btn"
            aria-expanded={open}
            aria-controls={drawerId}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "Close" : triggerLabel}
          </button>
          <span style={{ fontSize: "0.82rem", color: "var(--gk-mn-muted)" }}>{title}</span>
        </div>
        {children}
      </div>
    </div>
  );
}
