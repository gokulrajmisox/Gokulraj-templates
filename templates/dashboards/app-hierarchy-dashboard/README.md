# App Hierarchy Dashboard Template (`templates/dashboards/app-hierarchy-dashboard/`)

Reference app-shell / dashboard demonstrating all **10 required hierarchy, depth, and motion traits** from [`frontend-craft-director` Section 36](https://github.com/gokulrajmisox/frontend-craft-director/blob/main/references/named-design-motion-rules.md).

Live preview: [`../../../previews/app-hierarchy-dashboard.html`](../../../previews/app-hierarchy-dashboard.html)

## Demonstrated Traits (10 / 10)

1. **One dominant metric/action** — primary output figure and single dominant CTA lead the viewport.
2. **8-pt spacing grid** — consistent `8 / 16 / 24 / 32 / 48` spacing scale.
3. **Controlled 4-size type scale** — display, H2, body, and meta with `tabular-nums`.
4. **Full-bleed hero media** — studio photograph anchoring the top metric band.
5. **Layered glass strictly over media** — translucent detail panels appear only over photography for contrast, never scattered across flat surfaces.
6. **Ambient directional light & depth** — coherent top-left warm key light with soft layered elevation shadows.
7. **Skeleton-to-content handoff** — imports `SkeletonHandoff` / `SkeletonBlock` from `components/microinteractions/`.
8. **Odometer rolling numbers** — digits scroll vertically inside fixed `1em` windows when switching periods.
9. **Origin-aware menus/popovers** — imports `MenuFromButton` computing `transform-origin` from the trigger button.
10. **Staggered card entrances** — `70ms` (`0.07s`) stagger starting at `scale(0.95) + opacity: 0`.

## Reused Arsenal Components

- `GlidingTabs`, `MenuFromButton`, `SearchUnroll`, `SkeletonHandoff`, `SkeletonBlock`, `ToggleSquash` from [`../../../components/microinteractions/`](../../../components/microinteractions/README.md).
- Zero extra runtime dependencies beyond `react`.
