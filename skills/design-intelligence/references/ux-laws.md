# 9 UX Laws — Hard Design Rules

1. **Jakob's Law:** Users spend most of their time on other sites. **Never reinvent standard tab bars, search inputs, breadcrumbs, or checkout flows** — reuse recognizable patterns (`SmartHeader`, `Breadcrumbs`, `FloatingPillTabBar`) and invest creativity in craft and brand voice.
2. **Hick's Law:** Decision time grows with choices. **Enforce one main action per screen/viewport**; group secondary actions into drawers, `ActionSheet`, or `ContextMenu`.
3. **Fitts's Law:** **Make primary targets big (`≥ 44×44px`) and close to the thumb** on mobile (use `BottomFloatingNav`, `BottomSearchBar`, and bottom-anchored `ActionSheet`).
4. **Von Restorff Effect:** **One memorable element per viewport.** If everything screams in bold color, nothing stands out. Reserve contrast/accent for the single key focal point or CTA.
5. **Doherty Threshold:** **Feedback under `0.4s` feels instant.** Provide immediate press, toggle, or skeleton state on tap — never leave a button visually dead while waiting for the network.
6. **Miller's Law:** **Chunk forms, menus, and content** into digestible groups (`3–5` top-level nav items, multi-step or grouped form sections, structured card grids).
7. **Goal-Gradient Effect:** **Progress starts partially full** when honest (e.g., onboarding step 1 already shows active progress; reading progress clearly tracks live position in `ExpandingNotchNav`).
8. **Aesthetic-Usability Effect:** **Polish is functional.** Clean spacing, crisp typography, calibrated contrast, and smooth transitions measurably increase perceived reliability and user trust.
9. **Peak-End Rule:** **End every flow on a win.** Confirmation states, order receipts, and final CTAs should feel intentional, reassuring, and clear — never abrupt.
