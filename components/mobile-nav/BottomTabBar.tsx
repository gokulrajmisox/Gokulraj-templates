"use client";

/**
 * Gokulraj Templates — BottomTabBar (Section 42.1)
 *
 * Primary mobile navigation for 3–5 daily destinations:
 * - Enforces 3–5 visible slots (overflow routes to optional onOverflowMore or slices safely)
 * - Icon + Title Case label (never ALL CAPS), filled/tinted active indicator
 * - Safe-area bottom padding (env(safe-area-inset-bottom))
 * - Horizontal slide transition (<300ms) between peer panels (instant under reduced motion)
 * - Full roving keyboard navigation + optional swipe-between-tabs accelerator
 */

import React, { useId, useRef, useState } from "react";
import { usePrefersReducedMotion } from "../navigation/useNavUtils";
import type { MobileNavTab } from "./types";
import "./mobile-nav.css";

export interface BottomTabBarProps {
  items: MobileNavTab[];
  activeId?: string;
  defaultActiveId?: string;
  onChange?: (id: string, item: MobileNavTab) => void;
  /** Optional handler invoked when items.length > 5 and user taps the overflow "More" tab */
  onMoreClick?: (overflowItems: MobileNavTab[]) => void;
  /** Enable swipe-between-tabs gesture accelerator on panels (default: true) */
  enableSwipeAccelerator?: boolean;
  ariaLabel?: string;
  className?: string;
  style?: React.CSSProperties;
}

export function BottomTabBar({
  items,
  activeId: controlledId,
  defaultActiveId,
  onChange,
  onMoreClick,
  enableSwipeAccelerator = true,
  ariaLabel = "Primary mobile navigation",
  className = "",
  style,
}: BottomTabBarProps) {
  const hasOverflow = items.length > 5;
  const visibleItems = hasOverflow ? items.slice(0, 4) : items.slice(0, 5);
  const overflowItems = hasOverflow ? items.slice(4) : [];

  const [internalId, setInternalId] = useState(
    defaultActiveId ?? visibleItems[0]?.id ?? ""
  );
  const activeId = controlledId ?? internalId;
  const activeIndex = Math.max(
    0,
    visibleItems.findIndex((t) => t.id === activeId)
  );
  const reducedMotion = usePrefersReducedMotion();
  const baseId = useId();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const swipeStartX = useRef<number | null>(null);

  const selectTab = (item: MobileNavTab) => {
    if (controlledId === undefined) setInternalId(item.id);
    onChange?.(item.id, item);
  };

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    const count = visibleItems.length;
    if (!count) return;
    let nextIdx: number | null = null;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % count;
    else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + count) % count;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = count - 1;
    if (nextIdx !== null) {
      e.preventDefault();
      const target = visibleItems[nextIdx];
      if (target) {
        selectTab(target);
        tabRefs.current[nextIdx]?.focus();
      }
    }
  };

  const hasPanels = visibleItems.some((it) => it.panel !== undefined);
  const columnCount = visibleItems.length + (hasOverflow ? 1 : 0);

  return (
    <div className={`gk-mn-scope gk-mn-tabbar-shell ${className}`.trim()} style={style}>
      {hasPanels ? (
        <div
          className="gk-mn-tab-viewport"
          onTouchStart={(e) => {
            if (enableSwipeAccelerator) swipeStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (!enableSwipeAccelerator || swipeStartX.current === null) return;
            const dx = (e.changedTouches[0]?.clientX ?? swipeStartX.current) - swipeStartX.current;
            swipeStartX.current = null;
            if (Math.abs(dx) < 48) return;
            const dir = dx < 0 ? 1 : -1;
            const next = visibleItems[activeIndex + dir];
            if (next) selectTab(next);
          }}
        >
          <div
            className="gk-mn-tab-track"
            style={{
              transform: `translate3d(-${activeIndex * 100}%, 0, 0)`,
              transitionDuration: reducedMotion ? "0.01ms" : undefined,
            }}
          >
            {visibleItems.map((item) => {
              const selected = item.id === activeId;
              return (
                <div
                  key={item.id}
                  role="tabpanel"
                  id={`${baseId}-panel-${item.id}`}
                  aria-labelledby={`${baseId}-tab-${item.id}`}
                  hidden={!selected && reducedMotion}
                  className="gk-mn-tab-pane"
                >
                  {item.panel}
                </div>
              );
            })}
          </div>
        </div>
      ) : null}

      <nav
        aria-label={ariaLabel}
        className="gk-mn-bar"
        role="tablist"
        style={{ gridTemplateColumns: `repeat(${Math.max(1, columnCount)}, minmax(0, 1fr))` }}
      >
        {visibleItems.map((item, idx) => {
          const isSelected = item.id === activeId;
          return (
            <button
              key={item.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              id={`${baseId}-tab-${item.id}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-current={isSelected ? "page" : undefined}
              aria-controls={hasPanels ? `${baseId}-panel-${item.id}` : undefined}
              tabIndex={isSelected ? 0 : -1}
              className="gk-mn-tab"
              onClick={() => selectTab(item)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
            >
              <span className="gk-mn-tab-icon" aria-hidden="true">
                {item.avatarSrc ? (
                  <img src={item.avatarSrc} alt="" className="gk-mn-avatar" width={22} height={22} />
                ) : isSelected && item.activeIcon ? (
                  item.activeIcon
                ) : (
                  item.icon
                )}
                {item.notificationDot ? <span className="gk-mn-dot" /> : null}
                {item.badge !== undefined ? <span className="gk-mn-badge">{item.badge}</span> : null}
              </span>
              <span className="gk-mn-tab-label">{item.label}</span>
            </button>
          );
        })}

        {hasOverflow ? (
          <button
            type="button"
            className="gk-mn-tab"
            aria-label={`More (${overflowItems.length} destinations)`}
            onClick={() => onMoreClick?.(overflowItems)}
          >
            <span className="gk-mn-tab-icon" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <circle cx="4.5" cy="10" r="1.5" fill="currentColor" />
                <circle cx="10" cy="10" r="1.5" fill="currentColor" />
                <circle cx="15.5" cy="10" r="1.5" fill="currentColor" />
              </svg>
            </span>
            <span className="gk-mn-tab-label">More</span>
          </button>
        ) : null}
      </nav>
    </div>
  );
}
