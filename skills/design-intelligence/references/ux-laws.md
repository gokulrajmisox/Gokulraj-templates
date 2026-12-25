# 15 UX Laws — Hard Design Rules

## Core 9 UX Laws

1. **Jakob's Law:** Users spend most of their time on other sites. **Never reinvent standard tab bars, search inputs, breadcrumbs, or checkout flows** — reuse recognizable patterns (`SmartHeader`, `Breadcrumbs`, `FloatingPillTabBar`) and invest creativity in craft and brand voice.
2. **Hick's Law:** Decision time grows with choices. **Enforce one main action per screen/viewport**; group secondary actions into drawers, `ActionSheet`, or `ContextMenu`.
3. **Fitts's Law:** **Make primary targets big (`≥ 44×44px`) and close to the thumb** on mobile (`BottomFloatingNav`, `BottomSearchBar`, `ActionSheet`, or pseudo-element `inset: -10px` hit-area expansion).
4. **Von Restorff Effect:** **One memorable element per viewport.** Reserve high contrast and the single accent color for the primary focal point or CTA.
5. **Doherty Threshold:** **Feedback under `0.4s` feels instant.** Respond immediately on tap/click with press states, skeletons, or optimistic UI.
6. **Miller's Law:** **Chunk forms, menus, and content** into digestible groups (`3–5` top-level nav items, grouped form sections).
7. **Goal-Gradient Effect:** **Progress starts partially full** when honest (e.g., onboarding step 1 shows active momentum; `ExpandingNotchNav` tracks real reading progress).
8. **Aesthetic-Usability Effect:** **Polish is functional.** Clean typography, calibrated contrast, and smooth motion measurably increase perceived reliability.
9. **Peak-End Rule:** **End every flow on a win.** Confirmation states, order receipts, and final CTAs feel intentional and reassuring.

## Added 6 UX Laws (Module 8 — With Benchmarks)

10. **Law of Closure:** **Let the next card peek (`~32%` visible)** in horizontal rails/carousels (`RecentlyViewed`, `PageSwitcherNav`) so users immediately perceive there is more content without needing arrow-hunting or text hints.
11. **Figure-Ground:** **Dim behind focus.** Whenever a modal, drawer, `ActionSheet`, or inline confirm opens, drop backdrop luminance so the foreground task owns 100% of attention (`TopDrawerNav`, `Modal`, `ActionSheet`).
12. **Banner Blindness:** **Important UI must never look like an ad.** Avoid loud boxed top strips, blinking badges, promo-colored rectangles, or cluttered side cards for critical alerts, sizing help, or pricing facts.
13. **Parkinson's Law:** **Prefill everything you already know** — trim friction ruthlessly (classic benchmark: **30 fields → 7 fields** via `SmartDefaults`, `AddressAutocomplete`, and progressive disclosure). Let users override defaults cleanly.
14. **Law of Connectedness:** **Visually connect steps of a flow.** Use connector lines, shared cards, or step rails so multi-step checkouts, timelines, and onboarding sequences clearly read as one continuous journey.
15. **Choice Overload (Paradox of Choice):** **Show fewer options up front** — benchmarked in jam-study retail testing (**`3%` bought with 24 options vs `30%` bought with 6 options**). Curate defaults first, collapse long variant/filter lists cleanly.
