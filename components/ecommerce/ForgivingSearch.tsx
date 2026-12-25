"use client";

import React, { useMemo, useState } from "react";
import type { ForgivingSearchProps, SearchCatalogItem } from "./types";
import { formatMoney, levenshtein } from "./helpers";
import "./ecommerce.css";

/**
 * ForgivingSearch — typo-tolerant (Levenshtein), synonym-aware search with "Did you mean"
 * suggestions and popular fallbacks so queries never hit a dead end.
 */
export function ForgivingSearch({
  items,
  synonyms = {},
  placeholder = "Search pieces, fabrics, or colors",
  label = "Search store",
  popularIds = [],
  maxResults = 6,
  currency = "INR",
  locale = "en-IN",
  onSelect,
  onQueryChange,
  className = "",
}: ForgivingSearchProps) {
  const [query, setQuery] = useState("");
  const inputId = "gk-ec-forgiving-search";

  const { results, suggestion, fallbackUsed } = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      const popular = popularIds.length
        ? items.filter((it) => popularIds.includes(it.id))
        : items;
      return {
        results: popular.slice(0, maxResults),
        suggestion: null as string | null,
        fallbackUsed: false,
      };
    }

    const tokens = q.split(/\s+/).filter(Boolean);
    const expandedTokens = new Set<string>(tokens);
    for (const token of tokens) {
      for (const [key, list] of Object.entries(synonyms)) {
        const lowerKey = key.toLowerCase();
        const lowerList = list.map((s) => s.toLowerCase());
        if (lowerKey === token || lowerList.includes(token)) {
          expandedTokens.add(lowerKey);
          lowerList.forEach((s) => expandedTokens.add(s));
        }
      }
    }

    const scoreItem = (item: SearchCatalogItem): { score: number; bestWord?: string } => {
      const haystack = [
        item.title,
        item.category ?? "",
        ...(item.keywords ?? []),
      ]
        .join(" ")
        .toLowerCase();
      const words = haystack.split(/[^a-z0-9]+/).filter(Boolean);

      if (haystack.includes(q)) return { score: 100 };

      let score = 0;
      let bestWord: string | undefined;
      for (const tk of expandedTokens) {
        if (haystack.includes(tk)) {
          score += tokens.includes(tk) ? 45 : 30;
        } else if (tk.length >= 3) {
          let minDist = Infinity;
          let closest = "";
          for (const w of words) {
            const d = levenshtein(tk, w);
            if (d < minDist) {
              minDist = d;
              closest = w;
            }
          }
          const maxAllowed = tk.length <= 4 ? 1 : 2;
          if (minDist <= maxAllowed) {
            score += 24 - minDist * 6;
            bestWord = closest;
          }
        }
      }
      return { score, bestWord };
    };

    const scored = items
      .map((item) => ({ item, ...scoreItem(item) }))
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score);

    if (scored.length > 0) {
      const exactTitleMatch = scored.some((s) =>
        s.item.title.toLowerCase().includes(q),
      );
      const topFuzzyWord = !exactTitleMatch ? scored.find((s) => s.bestWord)?.bestWord ?? null : null;
      return {
        results: scored.slice(0, maxResults).map((s) => s.item),
        suggestion: topFuzzyWord,
        fallbackUsed: false,
      };
    }

    // Never dead-end: suggest closest word + show popular items
    let bestCorrection: string | null = null;
    let bestDist = Infinity;
    for (const item of items) {
      const words = `${item.title} ${item.category ?? ""}`
        .toLowerCase()
        .split(/[^a-z0-9]+/)
        .filter((w) => w.length >= 3);
      for (const w of words) {
        const d = levenshtein(q, w);
        if (d < bestDist) {
          bestDist = d;
          bestCorrection = w;
        }
      }
    }
    const popular = popularIds.length
      ? items.filter((it) => popularIds.includes(it.id))
      : items;
    return {
      results: popular.slice(0, Math.min(4, maxResults)),
      suggestion: bestDist <= 3 ? bestCorrection : null,
      fallbackUsed: true,
    };
  }, [items, synonyms, query, popularIds, maxResults]);

  const updateQuery = (next: string) => {
    setQuery(next);
    onQueryChange?.(next);
  };

  return (
    <form
      className={`gk-ec-scope gk-ec-search ${className}`}
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        if (results[0]) onSelect?.(results[0]);
      }}
    >
      <div className="gk-ec-field">
        <label htmlFor={inputId} className="gk-ec-label">
          {label}
        </label>
        <input
          id={inputId}
          type="search"
          className="gk-ec-input"
          value={query}
          placeholder={placeholder}
          autoComplete="off"
          onChange={(e) => updateQuery(e.target.value)}
        />
      </div>

      <div className="gk-ec-search-panel" aria-live="polite">
        {suggestion ? (
          <div className="gk-ec-search-didyoumean">
            Did you mean{" "}
            <button type="button" onClick={() => updateQuery(suggestion)}>
              {suggestion}
            </button>
            ?
          </div>
        ) : null}

        {fallbackUsed ? (
          <div className="gk-ec-search-didyoumean">
            No exact matches for &ldquo;{query}&rdquo;. Showing popular picks instead:
          </div>
        ) : null}

        <ul className="gk-ec-search-list" role="listbox" aria-label="Search suggestions">
          {results.map((item) => {
            const content = (
              <>
                <span>
                  <span>{item.title}</span>
                  {item.category ? (
                    <span className="gk-ec-search-meta">{item.category}</span>
                  ) : null}
                </span>
                {typeof item.price === "number" ? (
                  <span className="gk-ec-nums">
                    {formatMoney(item.price, currency, locale)}
                  </span>
                ) : null}
              </>
            );
            return (
              <li key={item.id}>
                {item.href && !onSelect ? (
                  <a href={item.href} className="gk-ec-search-item">
                    {content}
                  </a>
                ) : (
                  <button
                    type="button"
                    className="gk-ec-search-item"
                    onClick={() => onSelect?.(item)}
                  >
                    {content}
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </form>
  );
}
