/**
 * Gokulraj Templates — Search Bars & Command Palette Types (Section 45)
 *
 * Implements frontend-craft-director Section 45 (Search Bars, Command Palettes
 * & WAI-ARIA 1.2 Combobox Rules).
 *
 * Origin: Original MIT implementation. Zero dependencies beyond React.
 */

import type React from "react";

export interface SearchItem {
  id: string;
  title: string;
  /** One-line context subtitle (category, route, SKU price, summary). */
  subtitle?: string;
  /** Group/category heading label, e.g. "Pages", "Actions", "Products". */
  category?: string;
  /** Per-row shortcut badge, e.g. "G then O" or "⌘D". */
  shortcut?: string;
  href?: string;
  keywords?: string[];
  onSelect?: () => void;
}

export interface SearchShortcutHint {
  id: string;
  label: string;
  exampleQuery: string;
  keyHint?: string;
}

export interface FuzzyMatchResult {
  score: number;
  /** Character indices matched in the primary title string. */
  indices: number[];
}

export interface NamePillTabItem {
  id: string;
  /** Short Title Case label (never ALL CAPS). */
  label: string;
  icon: React.ReactNode;
  activeIcon?: React.ReactNode;
  isSearchTab?: boolean;
}

export function detectPlatformShortcut(): "⌘K" | "Ctrl+K" {
  if (typeof navigator === "undefined") return "Ctrl+K";
  const ua = `${navigator.platform ?? ""} ${navigator.userAgent ?? ""}`;
  return /Mac|iPhone|iPad|iPod/i.test(ua) ? "⌘K" : "Ctrl+K";
}
