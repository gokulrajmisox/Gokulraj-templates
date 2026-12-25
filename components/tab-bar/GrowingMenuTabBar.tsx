"use client";
/** Gokulraj Templates — 3. GrowingMenuTabBar */
import React, { useEffect, useId, useState } from "react";
import type { TabBarBaseProps, TabItem } from "./types";
import "./tab-bar.css";

export interface GrowingMenuTabBarProps extends TabBarBaseProps {
  menuItems?: { label: string; onSelect: () => void }[];
  open?: boolean;
  onOpenChange?: (next: boolean) => void;
}

export function GrowingMenuTabBar({
  items, menuItems = [], activeId: ctrl, defaultActiveId, onChange, open: ctrlOpen, onOpenChange,
  ariaLabel = "Tab bar with growing menu", className = "", style,
}: GrowingMenuTabBarProps) {
  const [internal, setInternal] = useState(defaultActiveId ?? items[0]?.id ?? "");
  const [intOpen, setIntOpen] = useState(false);
  const open = ctrlOpen ?? intOpen;
  const active = ctrl ?? internal;
  const sheetId = useId();
  const setOpen = (v: boolean) => { if (ctrlOpen === undefined) setIntOpen(v); onOpenChange?.(v); };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const pick = (item: TabItem) => { if (ctrl === undefined) setInternal(item.id); onChange?.(item.id, item); setOpen(false); };

  return (
    <div className={`gk-tb-scope gk-tb-grow-wrap ${className}`.trim()} data-open={open ? "true" : "false"} style={style}>
      <div id={sheetId} className="gk-tb-grow-sheet" aria-hidden={!open}>
        {(menuItems.length ? menuItems : items.map((i) => ({ label: i.label, onSelect: () => pick(i) }))).map((m, idx) => (
          <button key={idx} type="button" className="gk-tb-item" style={{ width: "100%", flexDirection: "row", justifyContent: "flex-start" }} tabIndex={open ? 0 : -1} onClick={() => { m.onSelect(); setOpen(false); }}>
            {m.label}
          </button>
        ))}
      </div>
      <nav aria-label={ariaLabel} className="gk-tb-grow-bar">
        {items.slice(0, 3).map((item) => (
          <button key={item.id} type="button" className="gk-tb-item" aria-current={active === item.id ? "page" : undefined} onClick={() => pick(item)}>
            {item.icon ? <span aria-hidden="true">{item.icon}</span> : null}
            <span>{item.label}</span>
          </button>
        ))}
        <button type="button" className="gk-tb-item" aria-expanded={open} aria-controls={sheetId} aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          <span>{open ? "Close" : "More"}</span>
        </button>
      </nav>
    </div>
  );
}
