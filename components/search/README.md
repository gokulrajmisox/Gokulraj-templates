# Search Bars & Command Palettes (`components/search/`)

Production React + TypeScript implementations of **Section 45 (Search Bars, Command Palettes & WAI-ARIA 1.2 Combobox Rules)** from [`frontend-craft-director`](https://github.com/gokulrajmisox/frontend-craft-director/blob/main/references/search-bars-rules.md), reusing hooks from [`components/navigation/useNavUtils.ts`](../navigation/useNavUtils.ts).

## Components (5)

| Component | Pattern & Section 45 Role |
|---|---|
| `PillSearch` | Primary visible search field supporting all 6 states (`default / hover / focus / typing / filled+clear / loading`), zero auto-return timers, concrete rotating placeholder pausing on focus/hover & stopping after first interaction, `>=16px` input, and focus-preserving `>=44px` clear button. |
| `ExpandingSearch` | Secondary icon-to-field search triggered strictly by **click, tap, or keyboard focus (never hover-only)**, expanding `<=260ms` with zero sibling jump and `Escape` focus return. |
| `CommandPalette` | Native `<dialog>` accelerator layered on a visible trigger button, platform-correct `⌘K`/`Ctrl+K`, pinned auto-focused combobox, persisted removable recents, grouped results, per-row shortcut hints, `ESC` chip, **real scored fuzzy matching** (`fuzzy.tsx`), and full WAI-ARIA 1.2 combobox keyboard nav. |
| `AutocompleteSearch` | Large-corpus WAI-ARIA 1.2 combobox with strict empty-query order (**Recents → Trending [real prop only] → Shortcut hints**), title + subtitle + `<mark>` match highlighting, searching status line, and polite live-region counts. |
| `NamePillTabSearch` | Mobile bottom tab bar (`3–5` tabs, `env(safe-area-inset-bottom)`, `>=44px`/`>=48px` coarse targets) with labelled Name Pill active state and `<300ms` thumb-zone search expansion. |

## Integration Standard
- Zero runtime dependencies beyond React (`"use client"` compatible).
- Every `<input>` enforces `font-size: max(16px, 1rem)` and `inputMode="search"` (zero iOS zoom).
- **Live Preview:** Open `previews/search.html` to test all 5 search patterns interactively with mouse, touch (`375px`), and full keyboard-only workflows.
