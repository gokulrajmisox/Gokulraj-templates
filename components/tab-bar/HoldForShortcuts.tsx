"use client";
/** Gokulraj Templates — 8. HoldForShortcuts (long-press tab for shortcut menu) */
import React, { useEffect, useRef, useState } from "react";
import type { TabBarBaseProps, TabItem } from "./types";
import "./tab-bar.css";

export function HoldForShortcuts({
  items, activeId: ctrl, defaultActiveId, onChange, ariaLabel = "Tab bar with shortcuts", className = "", style,
}: TabBarBaseProps) {
  const [internal, setInternal] = useState(defaultActiveId ?? items[0]?.id ?? "");
  const [menuId, setMenuId] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);
  const active = ctrl ?? internal;

  const clearTimer = () => { if (timerRef.current !== null) { window.clearTimeout(timerRef.current); timerRef.current = null; } };

  useEffect(() => {
    if (!menuId) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMenuId(null); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuId]);

  const activeMenuItem = items.find((i) => i.id === menuId);

  return (
    <nav aria-label={ariaLabel} className={`gk-tb-scope gk-tb-hold-bar ${className}`.trim()} style={style}>
      {activeMenuItem && activeMenuItem.shortcuts?.length ? (
        <div className="gk-tb-shortcut-pop" role="menu" aria-label={`${activeMenuItem.label} shortcuts`}>
          {activeMenuItem.shortcuts.map((s, idx) => (
            <button key={idx} type="button" role="menuitem" onClick={() => { s.onSelect(); setMenuId(null); }}>
              {s.label}
            </button>
          ))}
        </div>
      ) : null}
      {items.map((item: TabItem) => (
        <button
          key={item.id}
          type="button"
          className="gk-tb-item"
          aria-current={active === item.id ? "page" : undefined}
          aria-haspopup={item.shortcuts?.length ? "menu" : undefined}
          aria-expanded={menuId === item.id ? true : undefined}
          onPointerDown={() => {
            clearTimer();
            if (item.shortcuts?.length) {
              timerRef.current = window.setTimeout(() => setMenuId(item.id), 420);
            }
          }}
          onPointerUp={clearTimer}
          onPointerLeave={clearTimer}
          onContextMenu={(e) => { if (item.shortcuts?.length) { e.preventDefault(); setMenuId(item.id); } }}
          onKeyDown={(e) => { if ((e.key === "ContextMenu" || (e.shiftKey && e.key === "F10")) && item.shortcuts?.length) { e.preventDefault(); setMenuId(item.id); } }}
          onClick={() => { if (ctrl === undefined) setInternal(item.id); onChange?.(item.id, item); }}
        >
          {item.icon ? <span aria-hidden="true">{item.icon}</span> : null}
          <span>{item.label}</span>
        </button>
      ))}
    </nav>
  );
}
