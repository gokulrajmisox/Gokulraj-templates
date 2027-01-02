"use client";

/**
 * Gokulraj Templates — FloatingPillNav (Section 42.1)
 *
 * Marketing/premium floating pill tab bar with shrink-on-scroll variant.
 * Composes conventions from components/tab-bar/FloatingPillTabBar & ShrinkingTabBar:
 * - Never disappears mid-task; active state + active label survive compact shrink
 * - All transitions <300ms; >=44px targets; safe-area bottom offset
 */

import React, { useEffect, useState } from "react";
import type { MobileNavTab } from "./types";
import "./mobile-nav.css";

export interface FloatingPillNavProps {
  items: MobileNavTab[];
  activeId?: string;
  defaultActiveId?: string;
  onChange?: (id: string, item: MobileNavTab) => void;
  /** Enable shrink-on-scroll compact mode (default: true) */
  shrinkOnScroll?: boolean;
  /** Optional scroll container ref when demoed inside a bounded pane */
  scrollContainerRef?: React.RefObject<HTMLElement | null>;
  scrollThreshold?: number;
  forceCompact?: boolean;
  ariaLabel?: string;
  className?: string;
  style?: React.CSSProperties;
}

export function FloatingPillNav({
  items,
  activeId: controlledId,
  defaultActiveId,
  onChange,
  shrinkOnScroll = true,
  scrollContainerRef,
  scrollThreshold = 56,
  forceCompact = false,
  ariaLabel = "Floating navigation",
  className = "",
  style,
}: FloatingPillNavProps) {
  const safeItems = items.slice(0, 5);
  const [internalId, setInternalId] = useState(defaultActiveId ?? safeItems[0]?.id ?? "");
  const [scrolledCompact, setScrolledCompact] = useState(false);
  const activeId = controlledId ?? internalId;

  useEffect(() => {
    if (!shrinkOnScroll || typeof window === "undefined") return;
    const container = scrollContainerRef?.current;
    const target: EventTarget = container ?? window;
    const onScroll = () => {
      const y = container ? container.scrollTop : window.scrollY;
      setScrolledCompact(y > scrollThreshold);
    };
    onScroll();
    target.addEventListener("scroll", onScroll, { passive: true });
    return () => target.removeEventListener("scroll", onScroll);
  }, [shrinkOnScroll, scrollContainerRef, scrollThreshold]);

  const compact = forceCompact || (shrinkOnScroll && scrolledCompact);

  const select = (item: MobileNavTab) => {
    if (controlledId === undefined) setInternalId(item.id);
    onChange?.(item.id, item);
  };

  return (
    <div className={`gk-mn-scope gk-mn-pill-wrap ${className}`.trim()} style={style}>
      <nav aria-label={ariaLabel} className="gk-mn-pill" data-compact={compact ? "true" : "false"} role="tablist">
        {safeItems.map((item) => {
          const selected = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-current={selected ? "page" : undefined}
              aria-label={item.label}
              className="gk-mn-pill-btn"
              onClick={() => select(item)}
            >
              {item.icon ? (
                <span aria-hidden="true" style={{ display: "inline-flex" }}>
                  {selected && item.activeIcon ? item.activeIcon : item.icon}
                </span>
              ) : null}
              <span className="gk-mn-pill-text">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
