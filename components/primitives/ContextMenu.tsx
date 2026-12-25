"use client";
/** Gokulraj Templates — ContextMenu */
import React, { useEffect, useState } from "react";
import "./primitives.css";

export interface ContextMenuItem {
  label: string;
  onSelect: () => void;
}

export interface ContextMenuProps {
  items: ContextMenuItem[];
  children: React.ReactNode;
  ariaLabel?: string;
}

export function ContextMenu({ items, children, ariaLabel = "Context menu" }: ContextMenuProps) {
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (!pos) return;
    const close = () => setPos(null);
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    document.addEventListener("click", close);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("click", close); document.removeEventListener("keydown", onKey); };
  }, [pos]);

  return (
    <div
      className="gk-pr-scope gk-pr-ctx-target"
      onContextMenu={(e) => { e.preventDefault(); setPos({ x: Math.min(e.clientX, window.innerWidth - 200), y: Math.min(e.clientY, window.innerHeight - 180) }); }}
      onKeyDown={(e) => { if (e.key === "ContextMenu" || (e.shiftKey && e.key === "F10")) { e.preventDefault(); const r = e.currentTarget.getBoundingClientRect(); setPos({ x: r.left, y: r.bottom + 4 }); } }}
    >
      {children}
      {pos ? (
        <div role="menu" aria-label={ariaLabel} className="gk-pr-ctx-menu" style={{ left: pos.x, top: pos.y }} onClick={(e) => e.stopPropagation()}>
          {items.map((it, idx) => (
            <button key={idx} type="button" role="menuitem" onClick={() => { it.onSelect(); setPos(null); }}>
              {it.label}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
