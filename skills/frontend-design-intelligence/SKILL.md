---
name: frontend-design-intelligence
description: Apply anti-AI-slop editorial, typographic, compositional, and accessibility standards when adapting templates from Gokulraj Templates.
---

# Frontend Design Intelligence

Use this skill when adapting any template from Gokulraj Templates into a production frontend.

## Checklist Before Shipping

- **Visual identity:** Replace generic template copy, colors, and brand tokens with product-specific typography and color systems.
- **No AI slop:** Remove gratuitous purple/blue gradients, floating filler geometry, stacked glass cards, and unmotivated hover/pulse animations.
- **Real interactions:** Every button, link, nav item, modal, and filter must work or be removed.
- **Accessibility:**
  - Maintain WCAG AA contrast (`>= 4.5:1` for body text).
  - Respect `prefers-reduced-motion: reduce` for GSAP, Framer Motion, and WebGL loops.
  - Provide keyboard navigation and non-WebGL static fallbacks for 3D heroes.
- **Responsive layout:** Verify desktop, tablet, and mobile viewports before finalizing.

See [`../../references/anti-ai-slop.md`](../../references/anti-ai-slop.md) for detailed rules.
