# Mobile Navigation System (`components/mobile-nav/`)

Production React + TypeScript implementations of the **Section 42 Mobile Navigation Decision Rules & Mobile-Fix Checklist** from [`frontend-craft-director`](https://github.com/gokulrajmisox/frontend-craft-director/blob/main/references/mobile-navigation-and-fixes.md), composed directly from existing `Gokulraj-templates` utilities (`components/navigation/useNavUtils.ts`, `components/tab-bar/types.ts`).

## Components (8)

| Component | Pattern & Section 42 Role |
|---|---|
| `BottomTabBar` | 3–5 daily destinations, outline → filled active indicator, Title Case labels, `env(safe-area-inset-bottom)`, `<300ms` horizontal slide panel switch, roving keyboard nav + swipe accelerator. |
| `FloatingPillNav` | Marketing/premium floating bottom pill with `shrinkOnScroll` variant that compacts `<300ms` while keeping active state and active label visible. |
| `AdaptiveTabBar` | Unified `<300ms` adaptive bar supporting `morphToSearch` (`>=16px` input, zero iOS zoom), `plusActionSheet`, `dockedPlayer`, and `overflowMore` (`>5` destinations). |
| `DrawerNav` | Strictly for secondary/rare destinations (Settings, Help, Account, Sign Out); supports `overlay` and `push-over` variants (`<300ms`), focus trap, `Escape`, `overscroll-behavior: contain`. |
| `BottomSheet` | Contextual same-screen action sheet with focus trap, `Escape`, `overscroll-behavior: contain`, swipe-down accelerator + visible Close button, and safe-area padding. |
| `SegmentedControl` | Peer sub-view switcher inside one active section with `<220ms` gliding indicator thumb and Arrow/Home/End keyboard support. |
| `StickyShrinkHeader` | Single slim sticky top bar (`<=56px` compact), optional scroll-down hide / scroll-up reveal, clear `>=44px` Back button, and `--gk-mn-header-h` `scroll-margin-top` anchor clearance. |
| `HubSpokeGrid` | Fintech/super-app home launchpad tile grid (`2` cols at `375px`, `3` cols desktop) composing `StickyShrinkHeader` for spoke drill-in and Escape/Back focus return. |

## Non-Negotiable Guarantees
- **Zero runtime dependencies beyond React** (`"use client"` compatible for Next.js App Router).
- **`>= 44×44px` tap targets everywhere** (`>= 48×48px` with expanded spacing under `@media (pointer: coarse)`).
- **Zero hover-dependent primary actions** — all hover styles gated inside `@media (hover: hover) and (pointer: fine)`.
- **Every interactive transition `< 300ms`** with instant `prefers-reduced-motion: reduce` fallback.
- **Live Preview:** Open `previews/mobile-nav.html` to test all 8 components interactively at `375px` mobile and desktop widths, including a live one-thumb reach overlay.
