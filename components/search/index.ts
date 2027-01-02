/**
 * Gokulraj Templates — Search Bars & Command Palette Collection (Section 45)
 */

export { PillSearch } from "./PillSearch";
export { ExpandingSearch } from "./ExpandingSearch";
export { CommandPalette } from "./CommandPalette";
export { AutocompleteSearch } from "./AutocompleteSearch";
export { NamePillTabSearch } from "./NamePillTabSearch";
export { fuzzyScoreText, rankSearchItems, renderHighlightedTitle } from "./fuzzy";
export { detectPlatformShortcut } from "./types";

export type {
  SearchItem,
  SearchShortcutHint,
  FuzzyMatchResult,
  NamePillTabItem,
} from "./types";
export type { ScoredSearchItem } from "./fuzzy";
export type { PillSearchProps } from "./PillSearch";
export type { ExpandingSearchProps } from "./ExpandingSearch";
export type { CommandPaletteProps } from "./CommandPalette";
export type { AutocompleteSearchProps } from "./AutocompleteSearch";
export type { NamePillTabSearchProps } from "./NamePillTabSearch";
