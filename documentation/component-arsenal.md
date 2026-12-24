# Interactive UI Component Arsenal

Searchable index: [`../components/catalog.json`](../components/catalog.json) (`69` entries).
Interactive browser: [`../previews/index.html`](../previews/index.html).

## Collections

- **Custom Cursor System** ([`../components/cursors/GokulrajCursor.tsx`](../components/cursors/GokulrajCursor.tsx)) — All 14 modes on ONE pointer listener & ONE `requestAnimationFrame` loop. Auto-disabled on touch devices and `prefers-reduced-motion`; preserves native cursor over form inputs.
- **Premium Button Collection** ([`../components/buttons/GokulrajButtons.tsx`](../components/buttons/GokulrajButtons.tsx) + `buttons.css`) — All 18 variants (`magnetic`, `liquid`, `gooey`, `animated-border`, `gradient-border`, `text-swap`, `arrow-reveal`, `icon-transition`, `particle-burst`, `circular`, `morphing`, `split`, `toggle`, `loading`, `tactile-3d`, `elastic`, `cursor-follow`, `svg-animated`) with hover, active, `:focus-visible`, disabled, and loading states.
- **Interactive Card Collection** ([`../components/cards/GokulrajCards.tsx`](../components/cards/GokulrajCards.tsx) + `cards.css`) — All 18 glass-free editorial card types including tilt, perspective, image-reveal, spotlight, magnetic, flip, expandable, stacking, scroll-driven, parallax, product showcase, portfolio, pricing, timeline, profile, hover video, and before/after reveal.
- **Micro-interaction Collection** ([`../components/micro-interactions/MicroInteractions.tsx`](../components/micro-interactions/MicroInteractions.tsx) + `micro.css`) — Reusable tactile toggles, checkbox strike, like burst, ripple surface, text scramble, split text, scroll reveal, stagger group, progress indicator, tooltip, morphing icon, image displacement, and drag-and-drop zone.
- **3D & Asset Ecosystem** — `ScrollCameraRig`, `SmartModelViewer`, `SmartModel`, `AssetVaultBrowser`, `SmartImage`, and `image-fallback/engine.ts`.
- **Category Guides** — `navigation/`, `forms/`, `overlays/`, `dashboards/`, `typography/`, `3d-interactions/`.

## Search CLI

```bash
node scripts/search-registry.mjs --arsenal --category buttons
node scripts/search-registry.mjs --arsenal --query "spotlight"
```
