"use client";
/** Gokulraj Templates — 4. SwipeTabs */
import React, { useRef, useState } from "react";
import type { TabBarBaseProps } from "./types";
import "./tab-bar.css";

export interface SwipeTabsProps extends TabBarBaseProps {
  panels: React.ReactNode[];
}

export function SwipeTabs({
  items, panels, activeId: ctrl, defaultActiveId, onChange, ariaLabel = "Swipeable tabs", className = "", style,
}: SwipeTabsProps) {
  const [internal, setInternal] = useState(defaultActiveId ?? items[0]?.id ?? "");
  const active = ctrl ?? internal;
  const activeIndex = Math.max(0, items.findIndex((i) => i.id === active));
  const startXRef = useRef<number | null>(null);

  const selectIndex = (idx: number) => {
    const clamped = Math.max(0, Math.min(items.length - 1, idx));
    const item = items[clamped];
    if (!item) return;
    if (ctrl === undefined) setInternal(item.id);
    onChange?.(item.id, item);
  };

  return (
    <div className={`gk-tb-scope ${className}`.trim()} style={style}>
      <div className="gk-tb-swipe-bar" role="tablist" aria-label={ariaLabel}>
        {items.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            className="gk-tb-swipe-tab"
            aria-selected={idx === activeIndex}
            onClick={() => selectIndex(idx)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") selectIndex(idx + 1);
              if (e.key === "ArrowLeft") selectIndex(idx - 1);
            }}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div
        className="gk-tb-swipe-viewport"
        onPointerDown={(e) => { startXRef.current = e.clientX; }}
        onPointerUp={(e) => {
          if (startXRef.current === null) return;
          const dx = e.clientX - startXRef.current;
          startXRef.current = null;
          if (dx < -48) selectIndex(activeIndex + 1);
          else if (dx > 48) selectIndex(activeIndex - 1);
        }}
      >
        <div className="gk-tb-swipe-track" style={{ transform: `translate3d(-${activeIndex * 100}%, 0, 0)` }}>
          {items.map((item, idx) => (
            <div key={item.id} role="tabpanel" className="gk-tb-swipe-pane" aria-hidden={idx !== activeIndex}>
              {panels[idx] ?? null}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
