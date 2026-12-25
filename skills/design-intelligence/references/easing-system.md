# Per-Part Easing System (CSS Custom Properties)

**Never use one global easing curve for every animation.** Match the curve to the physical intent:

```css
:root {
  /* Entering: fast start, soft landing (menus, drawers, sheets opening) */
  --ease-enter: cubic-bezier(0.16, 1, 0.3, 1);
  /* Exiting: accelerates out, faster than enter (modals, drawers closing) */
  --ease-exit: cubic-bezier(0.7, 0, 0.84, 0);
  /* Moving / morphing on screen (navbar shrink, layout FLIP, panel resize) */
  --ease-move: cubic-bezier(0.45, 0, 0.2, 1);
  /* Linear ONLY for progress bars and spinners */
  --ease-linear: linear;

  --dur-exit: 180ms;
  --dur-enter: 320ms;
  --dur-move: 420ms;
}
```

## Rules

1. **Enter (`--ease-enter`)** — Use for menus, drawers, tooltips, modals, and cards appearing. Fast departure feels responsive; soft landing feels expensive.
2. **Exit (`--ease-exit`)** — **Faster than enter** (`~60–75%` of enter duration, e.g., `180ms` close vs `320ms` open). Users never want to wait for something leaving.
3. **Move (`--ease-move`)** — Use when elements stay visible and change position/size (FLIP glides, navbar shrink, `MorphingNav` resize, `ExpandingBarNav`).
4. **Distance-scaled duration** — Never hardcode `300ms` for huge travel distances (e.g., scrolling back-to-top across a `5,000px` page needs `550–900ms`, or it reads like a harsh teleport). Formula guideline: `duration = clamp(240ms, 180ms + distancePx * 0.14ms, 900ms)`.
5. **`linear` ONLY for continuous indicators** — Progress bars (`ExpandingNotchNav`), indeterminate loading spinners, and infinite marquees. Never use `linear` on UI movement or panels.
6. **Reduced motion** — Under `@media (prefers-reduced-motion: reduce)`, collapse all durations to `0.01ms` and swap states cleanly.
