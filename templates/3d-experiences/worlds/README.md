# Bounded 3D World Website Templates (`templates/3d-experiences/worlds/`)

Governed by [`frontend-craft-director` Section 40.2](https://github.com/gokulrajmisox/frontend-craft-director/blob/main/references/scroll-3d-and-worlds.md#2-3d-world-websites-templates3d-experiencesworlds).

## Archetypes

- **`WorldShell`** — Core HTML-inside-shell world container (`ENTER WORLD` gate never blocking LCP, persistent 2D nav chrome, primary POI links, avatar-as-host greeter, discrete `noon | dusk | midnight` moods, opt-in budgeted audio, 4-tier degradation).
- **`IslandPortfolio`** — Bounded island-planet portfolio.
- **`CitySitemap`** — Bounded city-as-sitemap navigation world.
- **`MuseumHall`** — Bounded museum interior exhibition hall.
- **`LandscapeDiorama`** — Bounded procedural landscape diorama.

## 10-Layer Droppable Rendering Stack (Drop From Top Down)

1. `god-rays` *(drop 1st)* → 2. `emissive-bloom` → 3. `height-fog` → 4. `soft-particles` → 5. `flow-map-water` → 6. `gtao` → 7. `pcss-shadows` → 8. `instanced-foliage-wind` → 9. `displacement-triplanar-terrain` → 10. `ibl-tone-mapping`.

## Reference World Asset Budget Table

| Asset | Budget Cap | Policy |
|---|---|---|
| Bounded world shell / hero landmark | `<= 600 KB` | Only asset allowed `> 25%` of total 3D budget |
| Instanced trees / buildings / props | `<= 150 KB` each (`<= 25%`) | Clone / `InstancedMesh` only |
| Equirect skybox / IBL | `<= 250 KB` | Size-budgeted (never raw multi-MB 2D HDRs inside a world) |
| Optional ambient audio | `<= 200 KB` | Off by default, explicit toggle |
