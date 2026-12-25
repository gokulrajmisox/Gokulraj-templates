# 20 "Unslop" Rules — Pre-Ship Checklist

Run every item before merging or shipping any UI:

- [ ] **1. Delete filler badges** ("AI-Powered", "Best Choice", "New!" clutter with no real signal).
- [ ] **2. Drop redundant labels** (don't write "Title: Shoes" or repeat the heading right underneath itself).
- [ ] **3. Don't italicize random header words** for fake editorial drama.
- [ ] **4. Use monospace only where needed** (code, metrics, indices, timestamps — not body copy).
- [ ] **5. Use a real design system** (consistent tokens via CSS custom properties, not ad-hoc values).
- [ ] **6. Show the actual product** (real photography, genuine UI, or verified PBR 3D assets — never abstract filler shapes).
- [ ] **7. Enlarge the main feature** so the primary value reads immediately at a glance.
- [ ] **8. Group with spacing**, not a box around every sentence.
- [ ] **9. Write specific headlines** stating what the business actually does or sells.
- [ ] **10. Emphasize the single primary CTA** and visually quiet secondary actions.
- [ ] **11. Stick to one accent color** across the interface.
- [ ] **12. Keep icons consistent** (matching stroke weight, size, and style family).
- [ ] **13. Remove empty embellishments** (random dots, floating sparkles, fake telemetry pills).
- [ ] **14. Match nested border radii:** `innerRadius = outerRadius - padding`.
- [ ] **15. Pass text contrast ≥ WCAG AA** (`4.5:1` body text, `3:1` large text & UI controls).
- [ ] **16. Wrap headlines properly** (`text-wrap: balance`, sensible `max-width`, no awkward line breaks).
- [ ] **17. Align by eye** (optical centering for play triangles, icons, pills, and serif display type).
- [ ] **18. Use tabular numbers** (`font-variant-numeric: tabular-nums`) for prices, tables, progress, and counters.
- [ ] **19. Ship real loading, empty, and error states** (never blank screens or frozen buttons).
- [ ] **20. Animate only useful feedback** (state clarity, spatial continuity, orientation — zero decorative jitter).
