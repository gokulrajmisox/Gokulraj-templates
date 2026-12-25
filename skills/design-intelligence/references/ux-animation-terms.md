# 19 UX & Animation Terms — When to Use & Implementation Notes

| # | Term | When to Use | Concrete Implementation Note |
|---|---|---|---|
| 1 | **Rolling numbers** | KPIs, cart totals, pricing switches, counters | Use `font-variant-numeric: tabular-nums`; animate individual digit columns via `translateY` in `280–450ms` or instant update under `prefers-reduced-motion`. |
| 2 | **Staggering** | Menus, grids, drawers entering on screen | Set CSS `--i` index and `transition-delay: calc(var(--i) * 40–60ms)` capped so total cascade stays under `550ms`. |
| 3 | **Exaggeration** | Small playful confirmations (like burst, icon pop) | Brief `scale(1.12–1.18)` overshoot only on tiny micro-feedback — never wobble large layout panels. |
| 4 | **Shared element transition** | Clicking a card into detail, sticky bar title glide | Use FLIP (`getBoundingClientRect` First → Last → Invert → Play) via `transform: translate3d(...) scale(...)`. See `ExpandingBarNav`. |
| 5 | **Origin awareness** | Dropdowns, popovers, sheets, floating menus | Set `transform-origin` to the trigger edge (e.g., `bottom center` for `BottomFloatingNav`, `top left` for anchored menus). |
| 6 | **Morph** | Floating pill → close button, nav panel resizing | Animate container geometry/opacity smoothly with zero unmount flash (`MorphingNav`, `BottomFloatingNav`). |
| 7 | **Scroll snap** | Horizontal card decks, wheel pickers, carousels | Use native CSS `scroll-snap-type: x mandatory` (or `y mandatory` for `PickerWheel`) — zero scroll hijacking. |
| 8 | **Squash & stretch** | Tactile mobile tap buttons & tab icons | Subtle `:active { transform: scale(0.94); }` on tap targets (see `components/tab-bar/tab-bar.css`). |
| 9 | **Rubber banding** | Swipe-back drags, pull gestures past bounds | Clamp over-drag with damped curve (`Math.min(max, dx * 0.5)` or soft cap) and snap cleanly back on release. |
| 10 | **Labour illusion** | Checkouts, multi-step analysis, real generation | Show honest named progress steps only when real async work occurs — never fake artificial delays. |
| 11 | **Doherty threshold** | Every user tap, toggle, click, keyboard action | Acknowledge input within **`< 400ms`** (ideally `< 100ms` visual press/active state) so UI feels instantaneous. |
| 12 | **Anticipation** | Press before release, dip before icon pop | Brief `scale(0.92)` down-frame (`0% → 40%`) before rising to `scale(1.14)` (`AnimatedIconTabs`). |
| 13 | **Skeleton screens** | Async cards, feeds, catalogs loading real data | Match the exact final layout geometry with subtle luminance pulse; respect `prefers-reduced-motion`. |
| 14 | **Fitts's law** | Mobile CTAs, tab bars, close buttons, search bars | Keep primary targets `≥ 44×44px` and anchor frequent actions in the thumb zone (`BottomSearchBar`, `BottomFloatingNav`). |
| 15 | **Von Restorff effect** | One primary CTA, featured pricing tier, key metric | Make **one** element visually distinct with the single accent color; keep surrounding siblings calm. |
| 16 | **Change blindness (fly-to-cart)** | Add-to-cart, bookmarking, moving items to a list | Briefly connect source and destination (or highlight/badge-bump the destination) so users see where their item went. |
| 17 | **Interruptible motion** | Route transitions, drawers, expanding menus | Always cancel prior timers/animations via token counter (`usePageTransition.ts`) so rapid clicks never break state. |
| 18 | **Peak-end rule** | Checkout completion, onboarding finish, form submit | End flows with a crisp, confident confirmation state and clear next step rather than an abrupt redirect. |
| 19 | **Fling / inertia** | 3D galleries, draggable walls, swipe decks | Exponential lerp smoothing (`cx += (tx - cx) * 0.08`) inside a paused-off-screen `requestAnimationFrame` loop (`ProjectWall3D`). |
