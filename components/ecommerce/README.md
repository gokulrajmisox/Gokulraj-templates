# E-commerce Conversion Patterns (Module 9)

Twelve original, themeable, zero-dependency React + TypeScript components built around conversion clarity and perceived value. Uses the Module 8D per-part easing tokens (`--gk-ease-enter`, `--gk-ease-exit`, `--gk-ease-move`) and Module 12 micro-interaction polish (pulse-to-confirm, icon blur+scale crossfade).

Live interactive preview: [previews/ecommerce.html](../../previews/ecommerce.html)

## Components

| Component | Purpose | Key rule |
|---|---|---|
| `StickyActionBar` | Keeps price + primary CTA reachable while scrolling | Mirrors the single primary action |
| `OnePrimaryButton` | Dominant primary CTA + optional quiet secondary | Busy-label lock (no double-submit) + pulse confirm |
| `TotalPriceUpfront` | Subtotal, shipping, tax, fees, discount, total | Right-aligned `tabular-nums`, no checkout surprises |
| `LivePreview` | Instant swatch & monogram product customizer | Visual swatches, never color dropdowns |
| `ForgivingSearch` | Typo-tolerant (Levenshtein), synonym-aware search | `"Did you mean"` + popular fallback (never dead-ends) |
| `LabeledIcons` | Commerce action buttons | Icons always paired with visible text labels |
| `InlineValidationField` | Accessible form field | Validates on blur; re-checks on type only after an error |
| `AddressAutocomplete` | Structured address suggestions | Always offers manual entry fallback |
| `SmartDefaults` | Prefilled editable preferences | Parkinson's law — prefill what you know |
| `RecentlyViewed` | Horizontal scroll rail | Closure law: `~32%` of the next card visibly peeks |
| `SizeAdvisor` | Local-only fit recommendation + `%` match | Privacy-first: body data never leaves the device + chart fallback |
| `PremiumProductPage` | Restrained editorial product page template | Bans stacked sale banners, badge clutter, fake timers & emoji trust rows |

## Perceived-Value Audit Checklist (`PremiumProductPage`)

Before shipping any product page, verify:

- [ ] No stacked sale banners above the header.
- [ ] No bestseller/trending/hot badge clutter over the product photo.
- [ ] No crossed-out price paired with loud coupon code noise.
- [ ] Variants use visual swatches (not `<select>` dropdowns).
- [ ] Product photography has generous breathing room (not aggressive full-bleed zoom).
- [ ] No fake countdown timers or manufactured scarcity.
- [ ] No emoji trust rows ("🚀 Free shipping! 🔥 10k sold!").
- [ ] One restrained primary CTA per view (sticky bar mirrors it only).
- [ ] Short, scannable product title — detailed specs sit cleanly below.
- [ ] Zero technical leakage (no internal filenames, API routes, or debug labels).

## Usage

```tsx
import {
  PremiumProductPage,
  SizeAdvisor,
  ForgivingSearch,
  TotalPriceUpfront,
} from "./components/ecommerce";
```

## Theme Tokens

Override CSS custom properties on any parent container:

- `--gk-ec-bg`, `--gk-ec-surface`, `--gk-ec-surface-alt`
- `--gk-ec-fg`, `--gk-ec-muted`, `--gk-ec-border`
- `--gk-ec-accent`, `--gk-ec-accent-fg`
- `--gk-ease-enter`, `--gk-ease-exit`, `--gk-ease-move`

## Accessibility & Privacy

- All tap targets `>= 44px` (swatches expand hit area via `::after { inset: -6px; }`).
- Labels always sit above inputs (never placeholder-as-label).
- `prefers-reduced-motion: reduce` disables animations and transitions immediately.
- `SizeAdvisor` persists optionally in `localStorage` only; no measurements are sent over the network.
