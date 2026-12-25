---
name: design-intelligence
description: Design intelligence rules governing UX laws, 19 animation/interaction terms, 20 pre-ship unslop rules, $30K landing-page standards, gradient psychology CSS presets, and canonical naming dictionary mapping vague requests to exact components in Gokulraj Templates.
---

# Design Intelligence — The Governing Brain

Use this skill whenever designing, reviewing, or upgrading any frontend UI or landing page in Gokulraj Templates. It turns vague requests like *"make it feel premium"* or *"add polish"* into exact, named engineering decisions.

## Reference Playbooks

1. **[19 UX & Animation Terms](references/ux-animation-terms.md)** — Rolling numbers, staggering, exaggeration, shared element transition, origin awareness, morph, scroll snap, squash & stretch, rubber banding, labour illusion, Doherty threshold (`<400ms`), anticipation, skeleton screens, Fitts's law, Von Restorff effect, change blindness (fly-to-cart), interruptible motion, peak-end rule, and fling/inertia.
2. **[9 UX Laws (Hard Rules)](references/ux-laws.md)** — Jakob's, Hick's, Fitts's, Von Restorff, Doherty, Miller's, Goal-Gradient, Aesthetic-Usability, and Peak-End enforced as non-negotiable constraints.
3. **[20 Unslop Rules (Pre-Ship Checklist)](references/unslop-checklist.md)** — Mandatory final pass before shipping any interface.
4. **[$30K Website Rules (Landing-Page Checklist)](references/30k-website-rules.md)** — Editorial art direction, hero composition, copy specificity, and anti-gimmick standards.
5. **[Gradient Psychology Presets](references/gradient-psychology.md)** — CSS custom-property tokens for Warm, Trustworthy, Expensive, and Futuristic brand surfaces (never a substitute for real photography).
6. **[Component Naming Dictionary](references/naming-dictionary.md)** — Maps vague prompts directly to exact components across Modules 1–5 (`navigation`, `page-transitions`, `tab-bar`, `primitives`, `showcase`).

## Default Execution Order

1. Map the request to exact named components using `references/naming-dictionary.md`.
2. Verify layout decisions against `references/ux-laws.md` and `references/30k-website-rules.md`.
3. Implement purposeful motion using `references/ux-animation-terms.md` (`150–700ms`, GPU transforms/opacity, `prefers-reduced-motion` instant state changes).
4. Run the full 20-point pre-ship audit in `references/unslop-checklist.md`.
