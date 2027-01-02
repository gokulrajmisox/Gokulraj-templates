"use client";

/**
 * Gokulraj Templates — AdaptiveTabBar (Section 42.1.4)
 *
 * Composes BottomSheet + BottomSearchBar semantics into a single <300ms adaptive mobile bar:
 * 1. morphToSearch    — morphs bar into a >=16px thumb-zone search input (zero iOS zoom)
 * 2. plusActionSheet  — center/trailing "+" action opens contextual BottomSheet (never obscures tabs)
 * 3. dockedPlayer     — compact live-status / now-playing bar docked cleanly above the tab bar
 * 4. overflowMore     — >5 items route overflow cleanly into a "More" BottomSheet
 */

import React, { useEffect, useRef, useState } from "react";
import { BottomSheet } from "./BottomSheet";
import type { BottomSheetAction, DockedPlayerState, MobileNavTab } from "./types";
import "./mobile-nav.css";

export interface AdaptiveTabBarProps {
  items: MobileNavTab[];
  activeId?: string;
  defaultActiveId?: string;
  onChange?: (id: string, item: MobileNavTab) => void;
  /** Enable morph-to-search trigger in the tab bar */
  enableSearchMorph?: boolean;
  searchPlaceholder?: string;
  onSearchSubmit?: (query: string) => void;
  /** Quick actions opened by the "+" center action button (opens BottomSheet) */
  plusActions?: BottomSheetAction[];
  plusSheetTitle?: string;
  /** Optional docked now-playing / live-status mini bar */
  dockedPlayer?: DockedPlayerState | null;
  /** Contain sheets inside parent container (for demos/previews) */
  containedSheets?: boolean;
  ariaLabel?: string;
  className?: string;
  style?: React.CSSProperties;
}

export function AdaptiveTabBar({
  items,
  activeId: controlledId,
  defaultActiveId,
  onChange,
  enableSearchMorph = true,
  searchPlaceholder = "Search destinations…",
  onSearchSubmit,
  plusActions,
  plusSheetTitle = "Quick Actions",
  dockedPlayer,
  containedSheets = false,
  ariaLabel = "Adaptive mobile navigation",
  className = "",
  style,
}: AdaptiveTabBarProps) {
  const hasPlus = Boolean(plusActions && plusActions.length > 0);
  const maxDirectTabs = hasPlus ? 4 : 5;
  const hasOverflow = items.length > maxDirectTabs;
  const primaryCount = hasOverflow ? maxDirectTabs - 1 : Math.min(items.length, maxDirectTabs);
  const primaryItems = items.slice(0, primaryCount);
  const overflowItems = hasOverflow ? items.slice(primaryCount) : [];

  const [internalId, setInternalId] = useState(defaultActiveId ?? primaryItems[0]?.id ?? "");
  const activeId = controlledId ?? internalId;

  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [plusOpen, setPlusOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchBtnRef = useRef<HTMLButtonElement>(null);
  const plusBtnRef = useRef<HTMLButtonElement>(null);
  const moreBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (searchOpen) {
      window.requestAnimationFrame(() => searchInputRef.current?.focus());
    }
  }, [searchOpen]);

  const selectTab = (item: MobileNavTab) => {
    if (controlledId === undefined) setInternalId(item.id);
    onChange?.(item.id, item);
  };

  const closeSearch = () => {
    setSearchOpen(false);
    window.requestAnimationFrame(() => searchBtnRef.current?.focus());
  };

  const leftItems = hasPlus ? primaryItems.slice(0, Math.ceil(primaryItems.length / 2)) : primaryItems;
  const rightItems = hasPlus ? primaryItems.slice(Math.ceil(primaryItems.length / 2)) : [];
  const totalCols =
    primaryItems.length +
    (hasPlus ? 1 : 0) +
    (enableSearchMorph && !hasOverflow ? 1 : 0) +
    (hasOverflow ? 1 : 0);

  const renderTabButton = (item: MobileNavTab) => {
    const selected = item.id === activeId;
    return (
      <button
        key={item.id}
        type="button"
        role="tab"
        aria-selected={selected}
        aria-current={selected ? "page" : undefined}
        className="gk-mn-tab"
        onClick={() => selectTab(item)}
      >
        <span className="gk-mn-tab-icon" aria-hidden="true">
          {selected && item.activeIcon ? item.activeIcon : item.icon}
          {item.badge !== undefined ? <span className="gk-mn-badge">{item.badge}</span> : null}
        </span>
        <span className="gk-mn-tab-label">{item.label}</span>
      </button>
    );
  };

  return (
    <div className={`gk-mn-scope gk-mn-adaptive ${className}`.trim()} style={style}>
      {dockedPlayer ? (
        <div className="gk-mn-player" role="region" aria-label="Now playing">
          <div className="gk-mn-player-meta">
            <span className="gk-mn-player-title">{dockedPlayer.title}</span>
            {dockedPlayer.subtitle ? (
              <span className="gk-mn-player-sub">{dockedPlayer.subtitle}</span>
            ) : null}
          </div>
          <div className="gk-mn-player-actions">
            <button
              type="button"
              className="gk-mn-player-btn"
              aria-label={dockedPlayer.playing ? "Pause" : "Play"}
              onClick={dockedPlayer.onTogglePlay}
            >
              {dockedPlayer.playing ? "❚❚" : "▶"}
            </button>
            {dockedPlayer.onDismiss ? (
              <button
                type="button"
                className="gk-mn-player-btn"
                aria-label="Dismiss player"
                onClick={dockedPlayer.onDismiss}
              >
                ✕
              </button>
            ) : null}
          </div>
        </div>
      ) : null}

      {searchOpen ? (
        <form
          className="gk-mn-search-morph"
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            onSearchSubmit?.(query.trim());
          }}
        >
          <input
            ref={searchInputRef}
            type="search"
            inputMode="search"
            className="gk-mn-search-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                e.preventDefault();
                closeSearch();
              }
            }}
            placeholder={searchPlaceholder}
            aria-label={searchPlaceholder}
          />
          <button type="button" className="gk-mn-icon-btn" onClick={closeSearch}>
            Cancel
          </button>
        </form>
      ) : (
        <nav
          aria-label={ariaLabel}
          role="tablist"
          className="gk-mn-bar"
          style={{ gridTemplateColumns: `repeat(${Math.max(1, totalCols)}, minmax(0, 1fr))` }}
        >
          {leftItems.map(renderTabButton)}

          {hasPlus ? (
            <button
              ref={plusBtnRef}
              type="button"
              className="gk-mn-plus-btn"
              aria-label={plusSheetTitle}
              aria-expanded={plusOpen}
              onClick={() => setPlusOpen(true)}
            >
              +
            </button>
          ) : null}

          {rightItems.map(renderTabButton)}

          {enableSearchMorph && !hasOverflow ? (
            <button
              ref={searchBtnRef}
              type="button"
              className="gk-mn-tab"
              aria-label="Search"
              aria-expanded={searchOpen}
              onClick={() => setSearchOpen(true)}
            >
              <span className="gk-mn-tab-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <circle cx="9" cy="9" r="5.5" stroke="currentColor" strokeWidth="1.7" />
                  <path d="M13.5 13.5L17 17" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                </svg>
              </span>
              <span className="gk-mn-tab-label">Search</span>
            </button>
          ) : null}

          {hasOverflow ? (
            <button
              ref={moreBtnRef}
              type="button"
              className="gk-mn-tab"
              aria-label="More destinations"
              aria-expanded={moreOpen}
              onClick={() => setMoreOpen(true)}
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
      )}

      {hasPlus ? (
        <BottomSheet
          open={plusOpen}
          onClose={() => setPlusOpen(false)}
          title={plusSheetTitle}
          actions={plusActions}
          contained={containedSheets}
          returnFocusRef={plusBtnRef}
        />
      ) : null}

      {hasOverflow ? (
        <BottomSheet
          open={moreOpen}
          onClose={() => setMoreOpen(false)}
          title="More"
          actions={[
            ...(enableSearchMorph
              ? [
                  {
                    id: "__adaptive-search",
                    label: "Search",
                    description: "Open thumb-zone search bar",
                    onSelect: () => setSearchOpen(true),
                  },
                ]
              : []),
            ...overflowItems.map((it) => ({
              id: it.id,
              label: it.label,
              icon: it.icon,
              onSelect: () => selectTab(it),
            })),
          ]}
          contained={containedSheets}
          returnFocusRef={moreBtnRef}
        />
      ) : null}
    </div>
  );
}
