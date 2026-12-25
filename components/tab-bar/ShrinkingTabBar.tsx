"use client";
/** Gokulraj Templates — 1. ShrinkingTabBar */
import React, { useEffect, useState } from "react";
import type { TabBarBaseProps, TabItem } from "./types";
import "./tab-bar.css";

export interface ShrinkingTabBarProps extends TabBarBaseProps {
  scrollContainerRef?: React.RefObject<HTMLElement | null>;
  threshold?: number;
  forceCompact?: boolean;
}

export function ShrinkingTabBar({
  items, activeId: ctrl, defaultActiveId, onChange, ariaLabel = "App navigation",
  className = "", style, scrollContainerRef, threshold = 48, forceCompact = false,
}: ShrinkingTabBarProps) {
  const [internal, setInternal] = useState(defaultActiveId ?? items[0]?.id ?? "");
  const active = ctrl ?? internal;
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const target = scrollContainerRef?.current ?? window;
    const onScroll = () => {
      const y = scrollContainerRef?.current ? scrollContainerRef.current.scrollTop : window.scrollY;
      setCompact(y > threshold);
    };
    target.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => target.removeEventListener("scroll", onScroll);
  }, [scrollContainerRef, threshold]);

  const pick = (item: TabItem) => { if (ctrl === undefined) setInternal(item.id); onChange?.(item.id, item); };

  return (
    <nav aria-label={ariaLabel} className={`gk-tb-scope gk-tb-shrink ${className}`.trim()} data-compact={forceCompact || compact ? "true" : "false"} style={style}>
      {items.map((item) => (
        <button key={item.id} type="button" className="gk-tb-item" aria-current={active === item.id ? "page" : undefined} onClick={() => pick(item)}>
          {item.icon ? <span aria-hidden="true">{item.icon}</span> : null}
          <span className="gk-tb-label">{item.label}</span>
          {item.badge !== undefined ? <span className="gk-tb-badge">{item.badge}</span> : null}
        </button>
      ))}
    </nav>
  );
}
