# Micro-Interaction Polish (Module 12 — 7 New Rules)

## 7 New Rules

1. **Pulse to confirm** — Success isn't just passive text (`"Saved"`). Draw the checkmark path in (`stroke-dashoffset`) **and** pulse the control once (`scale(1 → 1.04 → 1)`) so the user *feels* confirmation. Apply to save, submit, and add-to-cart states.
2. **Expand the same element** — Never destroy button A and flash open unrelated modal B when the same object can grow/morph smoothly (shared-layout). Reinforces `MorphingNav`, `BottomFloatingNav`, and `ExpandingBarNav`.
3. **Crossfade icons with blur + scale** — Icon state changes (`play → pause`, `menu → close`, `like → liked`) crossfade with subtle `filter: blur(2px)` + `scale(0.82 → 1)` — never hard-swap abruptly.
4. **Rubber band past the edge** — Overscroll/drag past bounds stretches with resistance (`dx * 0.35` or clamped curve), then springs smoothly back. Hard stops feel broken; resistance feels physical.
5. **Reveal with masks** — New content reveals cleanly through a `clip-path` mask (text lines rising from `inset(0 0 100% 0)`, images wiping cleanly), not lazy plain opacity fades everywhere.
6. **Stage the focus** — When something demands attention (modal, rename, confirm), dim and step back the background (Figure-Ground) so nothing else competes for focus.
7. **Frequency of use (Animation Budgeting)** — **The more often an action is used, the LESS it animates.**
   - High frequency (search open, theme toggle, command palette, row hover): **instant or `≤ 120ms`**.
   - Medium frequency (drawer open, tab switch, filter apply): **`180–340ms`**.
   - Rare / milestone moments (onboarding complete, first checkout win, portfolio arrival): earn full choreography (`450–700ms`).

## Already Covered (Cross-References — Do Not Duplicate)
- **8. Fitts's Law** → [`ux-laws.md`](ux-laws.md) & [`niche-hacks.md`](niche-hacks.md) (`inset: -10px` 44px hit areas).
- **9. Hick's Law** → [`ux-laws.md`](ux-laws.md) (one primary action per screen).
- **10. Doherty Threshold (`<400ms`)** → [`ux-animation-terms.md`](ux-animation-terms.md) & [`ux-laws.md`](ux-laws.md).
