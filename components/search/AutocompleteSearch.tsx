"use client";

import React, { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { rankSearchItems, renderHighlightedTitle } from "./fuzzy";
import type { SearchItem, SearchShortcutHint } from "./types";
import "./search.css";

export interface AutocompleteSearchProps {
  label?: string;
  placeholder?: string;
  items: SearchItem[];
  /**
   * Real trending/popular items ONLY (Section 45.3).
   * Omit when real application trend data is unavailable — never fabricate.
   */
  trendingItems?: SearchItem[];
  /** Helpful query/category hints shown third when the input is empty. */
  shortcutHints?: SearchShortcutHint[];
  loading?: boolean;
  recentsStorageKey?: string | null;
  onSelectItem?: (item: SearchItem) => void;
  onSubmitQuery?: (query: string) => void;
  className?: string;
}

/**
 * AutocompleteSearch — WAI-ARIA 1.2 combobox search with strict empty-query
 * priority order (Recents [persisted & removable] -> Trending [real data only]
 * -> Shortcut hints), match highlighting, async searching status line, and
 * labelled >=44px clear button preserving input focus.
 */
export function AutocompleteSearch({
  label = "Search catalogue",
  placeholder = "Search items, collections, or SKU…",
  items,
  trendingItems = [],
  shortcutHints = [],
  loading = false,
  recentsStorageKey = "gk-autocomplete-recents",
  onSelectItem,
  onSubmitQuery,
  className = "",
}: AutocompleteSearchProps) {
  const inputId = useId();
  const listboxId = useId();
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [recentIds, setRecentIds] = useState<string[]>([]);

  useEffect(() => {
    if (!recentsStorageKey || typeof window === "undefined") return;
    try {
      const raw = window.localStorage.getItem(recentsStorageKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setRecentIds(parsed.filter((v): v is string => typeof v === "string"));
      }
    } catch {
      // Ignore private browsing storage restrictions.
    }
  }, [recentsStorageKey]);

  const persistRecents = useCallback(
    (next: string[]) => {
      setRecentIds(next);
      if (!recentsStorageKey || typeof window === "undefined") return;
      try {
        window.localStorage.setItem(recentsStorageKey, JSON.stringify(next));
      } catch {
        // Ignore storage errors.
      }
    },
    [recentsStorageKey]
  );

  // Close popup on outside click
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  type RowEntry =
    | { kind: "item"; optionId: string; item: SearchItem; indices: number[]; removable?: boolean }
    | { kind: "hint"; optionId: string; hint: SearchShortcutHint };

  const sections = useMemo(() => {
    const out: { label: string; rows: RowEntry[] }[] = [];
    const byId = new Map(items.map((i) => [i.id, i]));
    let counter = 0;

    if (!query.trim()) {
      // 1. Recents (persisted & removable)
      const recents = recentIds
        .map((id) => byId.get(id))
        .filter((it): it is SearchItem => Boolean(it));
      if (recents.length > 0) {
        out.push({
          label: "Recent searches",
          rows: recents.map((item) => ({
            kind: "item",
            optionId: `${listboxId}-opt-${counter++}`,
            item,
            indices: [],
            removable: true,
          })),
        });
      }
      // 2. Trending (real prop data only)
      if (trendingItems.length > 0) {
        out.push({
          label: "Popular right now",
          rows: trendingItems.map((item) => ({
            kind: "item",
            optionId: `${listboxId}-opt-${counter++}`,
            item,
            indices: [],
          })),
        });
      }
      // 3. Shortcut hints
      if (shortcutHints.length > 0) {
        out.push({
          label: "Search tips",
          rows: shortcutHints.map((hint) => ({
            kind: "hint",
            optionId: `${listboxId}-opt-${counter++}`,
            hint,
          })),
        });
      }
    } else {
      const ranked = rankSearchItems(query, items);
      if (ranked.length > 0) {
        out.push({
          label: "Matches",
          rows: ranked.map((r) => ({
            kind: "item",
            optionId: `${listboxId}-opt-${counter++}`,
            item: r.item,
            indices: r.titleIndices,
          })),
        });
      }
    }
    return out;
  }, [items, listboxId, query, recentIds, shortcutHints, trendingItems]);

  const flatRows = useMemo(() => sections.flatMap((s) => s.rows), [sections]);
  const activeRow = activeIndex >= 0 ? flatRows[activeIndex] ?? null : null;

  useEffect(() => {
    setActiveIndex(query.trim() && flatRows.length > 0 ? 0 : -1);
  }, [query, flatRows.length]);

  useEffect(() => {
    if (!open || !activeRow) return;
    document.getElementById(activeRow.optionId)?.scrollIntoView({ block: "nearest" });
  }, [activeRow, open]);

  const activateRow = (row: RowEntry) => {
    if (row.kind === "hint") {
      setQuery(row.hint.exampleQuery);
      inputRef.current?.focus();
      return;
    }
    const nextRecents = [row.item.id, ...recentIds.filter((id) => id !== row.item.id)].slice(0, 5);
    persistRecents(nextRecents);
    setQuery(row.item.title);
    row.item.onSelect?.();
    onSelectItem?.(row.item);
    setOpen(false);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (!open) setOpen(true);
      if (flatRows.length > 0) setActiveIndex((i) => (i + 1) % flatRows.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (flatRows.length > 0) setActiveIndex((i) => (i <= 0 ? flatRows.length - 1 : i - 1));
    } else if (event.key === "Enter") {
      if (open && activeRow) {
        event.preventDefault();
        activateRow(activeRow);
      }
    } else if (event.key === "Escape") {
      if (open) {
        event.preventDefault();
        setOpen(false);
        setActiveIndex(-1);
      }
    }
  };

  return (
    <div ref={wrapRef} className={`gk-search-scope gk-auto-wrap ${className}`.trim()}>
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          onSubmitQuery?.(query);
          setOpen(false);
        }}
      >
        <label htmlFor={inputId} className="gk-search-sr">
          {label}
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
            role="combobox"
            aria-expanded={open}
            aria-controls={listboxId}
            aria-autocomplete="list"
            aria-activedescendant={activeRow?.optionId}
            aria-busy={loading || undefined}
            className="gk-search-input"
            value={query}
            placeholder={placeholder}
            onFocus={() => setOpen(true)}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpen(true);
            }}
            onKeyDown={handleKeyDown}
          />
          {loading ? <span className="gk-search-spinner" role="status" aria-label="Searching" /> : null}
          {query ? (
            <button
              type="button"
              className="gk-search-clear"
              aria-label="Clear search"
              onClick={() => {
                setQuery("");
                setOpen(true);
                inputRef.current?.focus();
              }}
            >
              ×
            </button>
          ) : null}
        </div>
      </form>

      <div className="gk-search-sr" role="status" aria-live="polite" aria-atomic="true">
        {open
          ? loading
            ? "Searching…"
            : flatRows.length === 0
              ? "No matching suggestions"
              : `${flatRows.length} ${flatRows.length === 1 ? "suggestion" : "suggestions"} available`
          : ""}
      </div>

      {open ? (
        <div className="gk-auto-popup">
          {loading ? <div className="gk-auto-status-line">Searching catalogue…</div> : null}
          <ul id={listboxId} role="listbox" aria-label={label} className="gk-auto-list">
            {sections.length === 0 ? (
              <li className="gk-auto-status-line">No suggestions for “{query}”.</li>
            ) : (
              sections.map((section, si) => (
                <li key={`${section.label}-${si}`} role="presentation">
                  <div className="gk-search-group-label" id={`${listboxId}-sec-${si}`}>
                    {section.label}
                  </div>
                  <ul role="group" aria-labelledby={`${listboxId}-sec-${si}`} style={{ listStyle: "none", margin: 0, padding: 0 }}>
                    {section.rows.map((row) => {
                      const idx = flatRows.findIndex((r) => r.optionId === row.optionId);
                      const isActive = idx === activeIndex;
                      if (row.kind === "hint") {
                        return (
                          <li
                            key={row.optionId}
                            id={row.optionId}
                            role="option"
                            aria-selected={isActive}
                            className="gk-search-option"
                            onMouseEnter={() => setActiveIndex(idx)}
                            onMouseDown={(e) => e.preventDefault()}
                            onClick={() => activateRow(row)}
                          >
                            <div className="gk-search-option-main">
                              <span className="gk-search-option-title">{row.hint.label}</span>
                              <span className="gk-search-option-sub">Try “{row.hint.exampleQuery}”</span>
                            </div>
                            {row.hint.keyHint ? <kbd className="gk-search-kbd">{row.hint.keyHint}</kbd> : null}
                          </li>
                        );
                      }
                      return (
                        <li
                          key={row.optionId}
                          id={row.optionId}
                          role="option"
                          aria-selected={isActive}
                          className="gk-search-option"
                          onMouseEnter={() => setActiveIndex(idx)}
                          onMouseDown={(e) => e.preventDefault()}
                          onClick={() => activateRow(row)}
                        >
                          <div className="gk-search-option-main">
                            <span className="gk-search-option-title">
                              {renderHighlightedTitle(row.item.title, row.indices)}
                            </span>
                            {row.item.subtitle ? (
                              <span className="gk-search-option-sub">{row.item.subtitle}</span>
                            ) : null}
                          </div>
                          {row.removable ? (
                            <button
                              type="button"
                              className="gk-search-remove-recent"
                              aria-label={`Remove ${row.item.title} from recent`}
                              onMouseDown={(e) => e.preventDefault()}
                              onClick={(e) => {
                                e.stopPropagation();
                                persistRecents(recentIds.filter((id) => id !== row.item.id));
                                inputRef.current?.focus();
                              }}
                            >
                              ×
                            </button>
                          ) : null}
                        </li>
                      );
                    })}
                  </ul>
                </li>
              ))
            )}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
