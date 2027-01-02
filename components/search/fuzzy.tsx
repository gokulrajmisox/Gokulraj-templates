/**
 * Gokulraj Templates — Real Scored Fuzzy Matcher & Highlight Helper
 *
 * Honors Section 45.2 Fuzzy Honesty Rule: performs genuine ordered subsequence
 * scoring with prefix, word-boundary, and consecutive-character bonuses and
 * returns exact matched character indices for <mark> highlighting.
 */

import React from "react";
import type { FuzzyMatchResult, SearchItem } from "./types";

export function fuzzyScoreText(query: string, target: string): FuzzyMatchResult | null {
  const q = query.trim().toLowerCase();
  if (!q) return { score: 0, indices: [] };

  const t = target.toLowerCase();
  let qi = 0;
  let score = 0;
  let consecutive = 0;
  const indices: number[] = [];

  for (let ti = 0; ti < t.length && qi < q.length; ti++) {
    if (t[ti] === q[qi]) {
      indices.push(ti);
      let bonus = 10;
      if (ti === 0) bonus += 24;
      if (ti > 0 && /[\s\-_/·]/.test(t[ti - 1])) bonus += 16;
      if (consecutive > 0) bonus += 14 * consecutive;
      score += bonus;
      consecutive += 1;
      qi += 1;
    } else {
      consecutive = 0;
      score -= 1;
    }
  }

  if (qi < q.length) return null;
  if (t === q) score += 80;
  else if (t.startsWith(q)) score += 35;

  return { score, indices };
}

export interface ScoredSearchItem {
  item: SearchItem;
  score: number;
  titleIndices: number[];
}

export function rankSearchItems(query: string, items: SearchItem[]): ScoredSearchItem[] {
  const q = query.trim();
  if (!q) {
    return items.map((item) => ({ item, score: 0, titleIndices: [] }));
  }

  const ranked: ScoredSearchItem[] = [];
  for (const item of items) {
    const titleMatch = fuzzyScoreText(q, item.title);
    const subMatch = item.subtitle ? fuzzyScoreText(q, item.subtitle) : null;
    const catMatch = item.category ? fuzzyScoreText(q, item.category) : null;
    let kwScore = -Infinity;
    if (item.keywords) {
      for (const kw of item.keywords) {
        const m = fuzzyScoreText(q, kw);
        if (m && m.score > kwScore) kwScore = m.score;
      }
    }

    const bestScore = Math.max(
      titleMatch ? titleMatch.score + 40 : -Infinity,
      subMatch ? subMatch.score + 10 : -Infinity,
      catMatch ? catMatch.score + 5 : -Infinity,
      kwScore
    );

    if (bestScore > -Infinity) {
      ranked.push({
        item,
        score: bestScore,
        titleIndices: titleMatch ? titleMatch.indices : [],
      });
    }
  }

  ranked.sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title));
  return ranked;
}

export function renderHighlightedTitle(text: string, indices: number[]): React.ReactNode {
  if (!indices || indices.length === 0) return text;
  const set = new Set(indices);
  const nodes: React.ReactNode[] = [];
  let buffer = "";
  let inMark = false;

  const flush = (key: number) => {
    if (!buffer) return;
    nodes.push(
      inMark ? (
        <mark key={key} className="gk-search-mark">
          {buffer}
        </mark>
      ) : (
        <React.Fragment key={key}>{buffer}</React.Fragment>
      )
    );
    buffer = "";
  };

  for (let i = 0; i < text.length; i++) {
    const matched = set.has(i);
    if (matched !== inMark) {
      flush(i);
      inMark = matched;
    }
    buffer += text[i];
  }
  flush(text.length);
  return nodes;
}
