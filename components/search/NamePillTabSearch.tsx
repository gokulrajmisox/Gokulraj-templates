"use client";

import React, { useId, useRef, useState } from "react";
import type { NamePillTabItem } from "./types";
import "./search.css";

export interface NamePillTabSearchProps {
  /** 3–5 daily mobile destinations (one marked isSearchTab: true). */
  tabs: NamePillTabItem[];
  activeId?: string;
  defaultActiveId?: string;
  onActiveChange?: (id: string) => void;
  searchPlaceholder?: string;
  onSearchChange?: (query: string) => void;
  onSearchSubmit?: (query: string) => void;
  className?: string;
}

/**
 * NamePillTabSearch — Mobile bottom tab bar with labelled Name Pill active
 * state and integrated <300ms thumb-zone search expansion (Section 45.1 + 42.1).
 * Keeps active orientation clear, enforces >=44px (>=48px coarse) targets,
 * env(safe-area-inset-bottom), and >=16px search input (zero iOS zoom).
 */
export function NamePillTabSearch({
  tabs,
  activeId: controlledActive,
  defaultActiveId,
  onActiveChange,
  searchPlaceholder = "Search items or orders…",
  onSearchChange,
  onSearchSubmit,
  className = "",
}: NamePillTabSearchProps) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [internalActive, setInternalActive] = useState(defaultActiveId ?? tabs[0]?.id ?? "");
  const isControlled = controlledActive !== undefined;
  const activeId = isControlled ? controlledActive : internalActive;

  const [query, setQuery] = useState("");
  const activeTab = tabs.find((t) => t.id === activeId);
  const searchOpen = Boolean(activeTab?.isSearchTab);

  const selectTab = (tab: NamePillTabItem) => {
    if (!isControlled) setInternalActive(tab.id);
    onActiveChange?.(tab.id);
    if (tab.isSearchTab) {
      window.requestAnimationFrame(() => inputRef.current?.focus());
    }
  };

  return (
    <div className={`gk-search-scope gk-namepill-shell ${className}`.trim()}>
      {searchOpen ? (
        <form
          role="search"
          className="gk-namepill-drawer"
          onSubmit={(e) => {
            e.preventDefault();
            onSearchSubmit?.(query);
          }}
        >
          <label htmlFor={inputId} className="gk-search-sr">
            Search
          </label>
          <div className={`gk-pill-search ${query ? "gk-pill-search--filled" : ""}`.trim()}>
            <span className="gk-search-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
            </span>
            <input
              ref={inputRef}
              id={inputId}
              type="search"
              inputMode="search"
              className="gk-search-input"
              value={query}
              placeholder={searchPlaceholder}
              onChange={(e) => {
                setQuery(e.target.value);
                onSearchChange?.(e.target.value);
              }}
              onKeyDown={(e) => {
                if (e.key === "Escape") {
                  e.preventDefault();
                  const fallback = tabs.find((t) => !t.isSearchTab);
                  if (fallback) selectTab(fallback);
                }
              }}
            />
            {query ? (
              <button
                type="button"
                className="gk-search-clear"
                aria-label="Clear search"
                onClick={() => {
                  setQuery("");
                  onSearchChange?.("");
                  inputRef.current?.focus();
                }}
              >
                ×
              </button>
            ) : null}
          </div>
        </form>
      ) : null}

      <nav className="gk-namepill-bar" role="tablist" aria-label="Primary mobile navigation">
        {tabs.slice(0, 5).map((tab) => {
          const isActive = tab.id === activeId;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-expanded={tab.isSearchTab ? isActive : undefined}
              className="gk-namepill-tab"
              onClick={() => selectTab(tab)}
            >
              <span aria-hidden="true" style={{ display: "inline-flex" }}>
                {isActive && tab.activeIcon ? tab.activeIcon : tab.icon}
              </span>
              <span className="gk-namepill-label">{tab.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
