"use client";

import React, { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { useControllableOpen } from "../navigation/useNavUtils";
import { rankSearchItems, renderHighlightedTitle } from "./fuzzy";
import { detectPlatformShortcut, type SearchItem } from "./types";
import "./search.css";

export interface CommandPaletteProps {
  items: SearchItem[];
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (next: boolean) => void;
  /** Invoked when a command or result item is executed. */
  onSelectItem?: (item: SearchItem) => void;
  /** localStorage key for persisted recents (pass null to disable persistence). */
  recentsStorageKey?: string | null;
  triggerLabel?: string;
  placeholder?: string;
  /** Bind global Cmd/Ctrl+K shortcut (default true). */
  enableGlobalShortcut?: boolean;
  className?: string;
}

/**
 * CommandPalette — Power-user accelerator layered on a visible trigger button.
 * Uses native <dialog> (showModal) with pinned auto-focused >=16px combobox,
 * recents first (persisted & removable), grouped category results, per-row
 * shortcut hints, ESC chip, platform-correct ⌘K/Ctrl+K hint, real scored
 * fuzzy matching, and full WAI-ARIA 1.2 combobox keyboard navigation.
 */
export function CommandPalette({
  items,
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  onSelectItem,
  recentsStorageKey = "gk-command-palette-recents",
  triggerLabel = "Quick jump…",
  placeholder = "Type a command or page (fuzzy search)…",
  enableGlobalShortcut = true,
  className = "",
}: CommandPaletteProps) {
  const inputId = useId();
  const listboxId = useId();
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [open, setOpen] = useControllableOpen(controlledOpen, defaultOpen, onOpenChange);

  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [shortcutChip, setShortcutChip] = useState<"⌘K" | "Ctrl+K">("Ctrl+K");
  const [recentIds, setRecentIds] = useState<string[]>([]);

  useEffect(() => {
    setShortcutChip(detectPlatformShortcut());
    if (!recentsStorageKey || typeof window === "undefined") return;
    try {
      const saved = window.localStorage.getItem(recentsStorageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setRecentIds(parsed.filter((v): v is string => typeof v === "string"));
      }
    } catch {
      // Ignore storage access errors in private browsing.
    }
  }, [recentsStorageKey]);

  const persistRecents = useCallback(
    (next: string[]) => {
      setRecentIds(next);
      if (!recentsStorageKey || typeof window === "undefined") return;
      try {
        window.localStorage.setItem(recentsStorageKey, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors.
      }
    },
    [recentsStorageKey]
  );

  // Sync native <dialog> showModal / close and restore focus on close
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      if (!dialog.open) {
        try {
          dialog.showModal();
        } catch {
          dialog.setAttribute("open", "");
        }
      }
      window.requestAnimationFrame(() => inputRef.current?.focus());
    } else if (dialog.open) {
      dialog.close();
      triggerRef.current?.focus();
    }
  }, [open]);

  // Global Cmd+K / Ctrl+K shortcut
  useEffect(() => {
    if (!enableGlobalShortcut || typeof window === "undefined") return;
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [enableGlobalShortcut, setOpen]);

  const ranked = useMemo(() => rankSearchItems(query, items), [items, query]);

  const grouped = useMemo(() => {
    const byId = new Map(items.map((it) => [it.id, it]));
    const groups: { label: string; isRecent?: boolean; entries: { item: SearchItem; titleIndices: number[] }[] }[] = [];

    if (!query.trim() && recentIds.length > 0) {
      const recentEntries = recentIds
        .map((id) => byId.get(id))
        .filter((it): it is SearchItem => Boolean(it))
        .map((item) => ({ item, titleIndices: [] as number[] }));
      if (recentEntries.length > 0) {
        groups.push({ label: "Recent", isRecent: true, entries: recentEntries });
      }
    }

    const bucketMap = new Map<string, { item: SearchItem; titleIndices: number[] }[]>();
    for (const r of ranked) {
      const cat = r.item.category || "Commands";
      const list = bucketMap.get(cat) ?? [];
      list.push({ item: r.item, titleIndices: r.titleIndices });
      bucketMap.set(cat, list);
    }
    bucketMap.forEach((entries, label) => {
      groups.push({ label, entries });
    });

    return groups;
  }, [items, query, ranked, recentIds]);

  const flatEntries = useMemo(() => {
    const flat: { optionId: string; item: SearchItem; titleIndices: number[]; isRecent?: boolean }[] = [];
    grouped.forEach((g, gi) => {
      g.entries.forEach((entry, ei) => {
        flat.push({
          optionId: `${listboxId}-opt-${gi}-${ei}`,
          item: entry.item,
          titleIndices: entry.titleIndices,
          isRecent: g.isRecent,
        });
      });
    });
    return flat;
  }, [grouped, listboxId]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  const activeEntry = flatEntries[activeIndex] ?? null;

  useEffect(() => {
    if (!open || !activeEntry) return;
    const el = document.getElementById(activeEntry.optionId);
    el?.scrollIntoView({ block: "nearest" });
  }, [activeEntry, open]);

  const closePalette = useCallback(() => {
    setOpen(false);
  }, [setOpen]);

  const runItem = useCallback(
    (item: SearchItem) => {
      const nextRecents = [item.id, ...recentIds.filter((id) => id !== item.id)].slice(0, 5);
      persistRecents(nextRecents);
      item.onSelect?.();
      onSelectItem?.(item);
      setQuery("");
      setOpen(false);
    },
    [onSelectItem, persistRecents, recentIds, setOpen]
  );

  const handleInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (flatEntries.length > 0) setActiveIndex((i) => (i + 1) % flatEntries.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (flatEntries.length > 0) setActiveIndex((i) => (i - 1 + flatEntries.length) % flatEntries.length);
    } else if (event.key === "Enter" && activeEntry) {
      event.preventDefault();
      runItem(activeEntry.item);
    } else if (event.key === "Escape") {
      event.preventDefault();
      closePalette();
    }
  };

  let runningFlatIndex = -1;

  return (
    <div className={`gk-search-scope ${className}`.trim()}>
      <button
        ref={triggerRef}
        type="button"
        className="gk-cmd-trigger"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        <span style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem" }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <span>{triggerLabel}</span>
        </span>
        <kbd className="gk-search-kbd">{shortcutChip}</kbd>
      </button>

      <dialog
        ref={dialogRef}
        className="gk-cmd-dialog"
        aria-label="Command palette"
        onCancel={(e) => {
          e.preventDefault();
          closePalette();
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) closePalette();
        }}
      >
        <div className="gk-cmd-inner">
          <div className="gk-cmd-head">
            <label htmlFor={inputId} className="gk-search-sr">
              Search commands and pages
            </label>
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
              aria-activedescendant={activeEntry?.optionId}
              className="gk-search-input"
              value={query}
              placeholder={placeholder}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleInputKeyDown}
            />
            {query ? (
              <button
                type="button"
                className="gk-search-clear"
                aria-label="Clear search"
                onClick={() => {
                  setQuery("");
                  inputRef.current?.focus();
                }}
              >
                ×
              </button>
            ) : null}
            <button
              type="button"
              className="gk-search-clear"
              aria-label="Close command palette"
              onClick={closePalette}
            >
              <kbd className="gk-search-kbd">ESC</kbd>
            </button>
          </div>

          <div className="gk-search-sr" role="status" aria-live="polite" aria-atomic="true">
            {flatEntries.length === 0
              ? "No matching commands"
              : `${flatEntries.length} ${flatEntries.length === 1 ? "result" : "results"} available`}
          </div>

          <ul id={listboxId} role="listbox" aria-label="Search results" className="gk-cmd-list">
            {grouped.length === 0 ? (
              <li className="gk-auto-status-line">No matches for “{query}”. Try fewer characters.</li>
            ) : (
              grouped.map((group, gi) => (
                <li key={`${group.label}-${gi}`} role="presentation">
                  <div className="gk-search-group-label" id={`${listboxId}-grp-${gi}`}>
                    {group.label}
                  </div>
                  <ul role="group" aria-labelledby={`${listboxId}-grp-${gi}`} style={{ listStyle: "none", margin: 0, padding: 0 }}>
                    {group.entries.map((entry, ei) => {
                      runningFlatIndex += 1;
                      const currentIdx = runningFlatIndex;
                      const optionId = `${listboxId}-opt-${gi}-${ei}`;
                      const isActive = currentIdx === activeIndex;
                      return (
                        <li
                          key={optionId}
                          id={optionId}
                          role="option"
                          aria-selected={isActive}
                          className="gk-search-option"
                          onMouseEnter={() => setActiveIndex(currentIdx)}
                          onClick={() => runItem(entry.item)}
                        >
                          <div className="gk-search-option-main">
                            <span className="gk-search-option-title">
                              {renderHighlightedTitle(entry.item.title, entry.titleIndices)}
                            </span>
                            {entry.item.subtitle ? (
                              <span className="gk-search-option-sub">{entry.item.subtitle}</span>
                            ) : null}
                          </div>
                          <div style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
                            {entry.item.shortcut ? <kbd className="gk-search-kbd">{entry.item.shortcut}</kbd> : null}
                            {group.isRecent ? (
                              <button
                                type="button"
                                className="gk-search-remove-recent"
                                aria-label={`Remove ${entry.item.title} from recent`}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  persistRecents(recentIds.filter((id) => id !== entry.item.id));
                                  inputRef.current?.focus();
                                }}
                              >
                                ×
                              </button>
                            ) : null}
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </li>
              ))
            )}
          </ul>

          <div className="gk-cmd-foot">
            <span>↑↓ Navigate · ↵ Open · Scored fuzzy search</span>
            <span>ESC Close</span>
          </div>
        </div>
      </dialog>
    </div>
  );
}
