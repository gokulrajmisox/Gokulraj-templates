"use client";
/** Gokulraj Templates — 2. FloatingPillTabBar */
import React, { useState } from "react";
import type { TabBarBaseProps, TabItem } from "./types";
import "./tab-bar.css";

export function FloatingPillTabBar({
  items, activeId: ctrl, defaultActiveId, onChange, ariaLabel = "Floating tab bar", className = "", style,
}: TabBarBaseProps) {
  const [internal, setInternal] = useState(defaultActiveId ?? items[0]?.id ?? "");
  const active = ctrl ?? internal;
  const pick = (item: TabItem) => { if (ctrl === undefined) setInternal(item.id); onChange?.(item.id, item); };

  return (
    <div className={`gk-tb-scope gk-tb-pill-wrap ${className}`.trim()} style={style}>
      <nav aria-label={ariaLabel} className="gk-tb-pill" role="tablist">
        {items.map((item) => (
          <button key={item.id} type="button" role="tab" className="gk-tb-item" aria-selected={active === item.id} onClick={() => pick(item)}>
            {item.icon ? <span aria-hidden="true">{item.icon}</span> : null}
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
