"use client";
/** Gokulraj Templates — 5. AnimatedIconTabs */
import React, { useState } from "react";
import type { TabBarBaseProps, TabItem } from "./types";
import "./tab-bar.css";

export function AnimatedIconTabs({
  items, activeId: ctrl, defaultActiveId, onChange, ariaLabel = "Animated icon tabs", className = "", style,
}: TabBarBaseProps) {
  const [internal, setInternal] = useState(defaultActiveId ?? items[0]?.id ?? "");
  const [pulsing, setPulsing] = useState<string | null>(null);
  const active = ctrl ?? internal;

  const pick = (item: TabItem) => {
    if (ctrl === undefined) setInternal(item.id);
    setPulsing(null);
    window.requestAnimationFrame(() => setPulsing(item.id));
    onChange?.(item.id, item);
  };

  return (
    <nav aria-label={ariaLabel} className={`gk-tb-scope gk-tb-icon-bar ${className}`.trim()} style={style}>
      {items.map((item) => (
        <button key={item.id} type="button" className="gk-tb-item" data-pulse={pulsing === item.id ? "true" : "false"} aria-current={active === item.id ? "page" : undefined} onClick={() => pick(item)}>
          <span className="gk-tb-icon-glyph" aria-hidden="true">{item.icon ?? "●"}</span>
          <span>{item.label}</span>
        </button>
      ))}
    </nav>
  );
}
