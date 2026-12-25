"use client";
/** Gokulraj Templates — 7. PushDrawer */
import React, { useEffect, useId, useState } from "react";
import type { TabItem } from "./types";
import "./tab-bar.css";

export interface PushDrawerProps {
  items: TabItem[];
  children: React.ReactNode;
  open?: boolean;
  onOpenChange?: (next: boolean) => void;
  onSelect?: (item: TabItem) => void;
  title?: string;
  className?: string;
  style?: React.CSSProperties;
}

export function PushDrawer({
  items, children, open: ctrl, onOpenChange, onSelect, title = "Menu", className = "", style,
}: PushDrawerProps) {
  const [intOpen, setIntOpen] = useState(false);
  const open = ctrl ?? intOpen;
  const drawerId = useId();
  const setOpen = (v: boolean) => { if (ctrl === undefined) setIntOpen(v); onOpenChange?.(v); };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className={`gk-tb-scope gk-tb-pd-root ${className}`.trim()} data-open={open ? "true" : "false"} style={style}>
      <nav id={drawerId} aria-label={title} aria-hidden={!open} className="gk-tb-pd-drawer">
        <strong style={{ marginBottom: "0.5rem", opacity: 0.7 }}>{title}</strong>
        {items.map((it) => (
          <button key={it.id} type="button" tabIndex={open ? 0 : -1} onClick={() => { onSelect?.(it); setOpen(false); }}>
            {it.label}
          </button>
        ))}
      </nav>
      <div className="gk-tb-pd-screen">
        <div style={{ padding: "0.5rem 0.75rem", borderBottom: "1px solid var(--gk-tb-border)" }}>
          <button type="button" className="gk-tb-item" style={{ flexDirection: "row", gap: "0.4rem" }} aria-expanded={open} aria-controls={drawerId} onClick={() => setOpen(!open)}>
            <span>{open ? "Close" : "Menu"}</span>
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
