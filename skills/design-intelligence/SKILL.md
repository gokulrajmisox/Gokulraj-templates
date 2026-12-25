---
name: design-intelligence
description: Design intelligence rules governing 15 UX laws, 19 animation/interaction terms, 20 unslop rules, 20 practical design tips, 10 niche implementation hacks, per-part easing tokens, 7 micro-interaction polish rules, $30K landing-page standards, gradient psychology presets, explicit rule-conflict resolutions, and canonical naming dictionary.
---

# Design Intelligence — The Governing Brain

Use this skill whenever designing, reviewing, or upgrading any frontend UI, e-commerce store, dashboard, or landing page in Gokulraj Templates.

## Reference Playbooks

1. **[19 UX & Animation Terms](references/ux-animation-terms.md)** — Rolling numbers, staggering, exaggeration, shared element transition, origin awareness, morph, scroll snap, squash & stretch, rubber banding, labour illusion, Doherty threshold (`<400ms`), anticipation, skeleton screens, Fitts's law, Von Restorff effect, change blindness (fly-to-cart), interruptible motion, peak-end rule, fling/inertia.
2. **[15 UX Laws (Hard Rules)](references/ux-laws.md)** — Original 9 (Jakob's, Hick's, Fitts's, Von Restorff, Doherty, Miller's, Goal-Gradient, Aesthetic-Usability, Peak-End) + **6 added in Module 8** (Closure `~32%` peek, Figure-Ground, Banner Blindness, Parkinson's `30→7`, Connectedness, Choice Overload `3% vs 30%`).
3. **[20 Unslop Rules (Pre-Ship Checklist)](references/unslop-checklist.md)** — Mandatory final pass before shipping.
4. **[20 Practical Design Tips](references/practical-design-tips.md)** — Typography, gray tinting, button ratios, spacing, baseline alignment, dark-mode muting, table alignment, and empty states.
5. **[10 Niche Implementation Hacks](references/niche-hacks.md)** — Mandatory production patterns (no double-submit, `inset:-10px` 44px hit areas, blocking theme script, CLS prevention, blur-then-live validation, hover-paused toasts, OG image, etc.).
6. **[Per-Part Easing System](references/easing-system.md)** — `--ease-enter`, `--ease-exit`, `--ease-move`, distance-scaled durations, and `linear` strictly for progress/spinners.
7. **[Micro-Interaction Polish (Module 12)](references/micro-interaction-polish.md)** — Pulse to confirm, expand the same element, blur+scale icon crossfade, rubber band past edge, reveal with masks, stage the focus, and **frequency of use** motion budgeting.
8. **[$30K Website Rules](references/30k-website-rules.md)** — Editorial landing-page checklist.
9. **[Gradient Psychology Presets](references/gradient-psychology.md)** — Warm, Trustworthy, Expensive, Futuristic CSS variable tokens.
10. **[Component Naming Dictionary](references/naming-dictionary.md)** — Exact canonical names for every component across Modules 1–5, 9, and 10.

## Explicit Rule-Conflict Resolutions

Never silently pick one rule over another — follow these governing resolutions:

| Conflict | Resolution |
|---|---|
| **Gradient presets** (`gradient-psychology.md`) vs **"Kill decorative gradients"** (`30k-website-rules.md`) | Real photography always wins the hero and product slots. Use gradient psychology tokens **only** as restrained brand-surface atmosphere (subtle tint behind text, section wash, empty card backdrop) — never as a substitute for real imagery, never as rainbow gradient text, and never default to purple/blue on unrelated brands. |
| **Full showcase animations** (`components/showcase/`) vs **Frequency of Use** (`micro-interaction-polish.md`) | Full choreography belongs to rare/first-visit moments (onboarding completion, portfolio arrival, first checkout win). Repeated daily actions (search open, theme toggle, tab switch, dropdown) must be near-instant (`100–200ms` or instant under reduced motion). |
| **Dramatic easing / distance motion** vs **Doherty Threshold (`<400ms`)** | Immediate press/active/toggle feedback must fire inside `<100ms` (well under `<400ms`). Larger spatial journeys (full-page scroll back-to-top, expanding cover) scale duration smoothly with distance so they don't read as a jump cut. |
| **One primary CTA** (`OnePrimaryButton` / Hick's Law) vs **StickyActionBar** (Module 9) | A sticky bottom bar mirrors the **same** single primary action when the in-page button scrolls out of view — never show two competing primary CTAs with different labels simultaneously. |
| **Real 3D storytelling** vs **Rule #0D (Zero Technical Leakage)** & **Quality Gate** | Use only visually verified models from `catalog/assets.json` (`visualAuditStatus: "verified"`), abstract them behind realistic lighting/materials, and never expose `GLB`, filenames, wireframes, or `"Drag to orbit"` labels in customer-facing UI. |
