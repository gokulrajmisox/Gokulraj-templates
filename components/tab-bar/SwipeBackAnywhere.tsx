"use client";
/** Gokulraj Templates — 10. SwipeBackAnywhere */
import React, { useRef, useState } from "react";
import "./tab-bar.css";

export interface SwipeBackAnywhereProps {
  onBack: () => void;
  children: React.ReactNode;
  threshold?: number;
  backLabel?: string;
  className?: string;
  style?: React.CSSProperties;
}

export function SwipeBackAnywhere({
  onBack, children, threshold = 88, backLabel = "Back", className = "", style,
}: SwipeBackAnywhereProps) {
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const startRef = useRef<{ x: number; y: number } | null>(null);

  return (
    <div className={`gk-tb-scope gk-tb-sb-root ${className}`.trim()} style={style}>
      <span className="gk-tb-sb-indicator" aria-hidden="true">← {backLabel}</span>
      <div
        className="gk-tb-sb-surface"
        data-dragging={dragging ? "true" : "false"}
        style={{ "--gk-drag-x": `${dragX}px` } as React.CSSProperties}
        onPointerDown={(e) => { startRef.current = { x: e.clientX, y: e.clientY }; setDragging(true); }}
        onPointerMove={(e) => {
          if (!startRef.current) return;
          const dx = e.clientX - startRef.current.x;
          const dy = Math.abs(e.clientY - startRef.current.y);
          if (dx > 0 && dx > dy) setDragX(Math.min(180, dx));
        }}
        onPointerUp={() => {
          if (dragX >= threshold) onBack();
          startRef.current = null; setDragging(false); setDragX(0);
        }}
        onPointerCancel={() => { startRef.current = null; setDragging(false); setDragX(0); }}
      >
        <div style={{ padding: "0.4rem 0.75rem", borderBottom: "1px solid var(--gk-tb-border)" }}>
          <button type="button" className="gk-tb-item" style={{ flexDirection: "row", gap: "0.3rem" }} onClick={onBack} aria-label={backLabel}>
            ← {backLabel}
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
