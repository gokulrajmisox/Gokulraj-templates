# Scroll-Driven 3D (`components/scroll-3d/`)

Governed by [`frontend-craft-director` Section 40](https://github.com/gokulrajmisox/frontend-craft-director/blob/main/references/scroll-3d-and-worlds.md).

## Components

1. **`ScrollCameraScene`** — Continuous scroll-driven camera path (`ease: "none"`, reversible), HTML paints LCP first, off-screen & hidden-tab rAF pause.
2. **`StationsScene`** — Campaign/portfolio microsite stations-as-pages IA with visible station index, skip link, deep-linkable `#station-*` DOM fallback sections, and keyboard/SR navigation.
3. **`VelocityGrid`** — WebGL fragment shader driving velocity bulge/distortion over an infinite `fract()`-looped grid, degrading to a flat grid under reduced motion or no-WebGL.
4. **`RefractiveHero`** — One-material iridescent/dispersive hero exporting verified Three.js `MeshPhysicalMaterial` presets (`REFRACTIVE_PHYSICAL_PRESET` vs `REFRACTIVE_REDUCED_PRESET`, where `transmission` and `dispersion` are cut first).

## Reference Asset Budget Table (Declare Before Building)

| Asset | Role | Budget Cap | Notes |
|---|---|---|---|
| Hero sculpture / procedural shader | Hero | `<= 600 KB` (or `0 KB` procedural) | Only asset permitted `> 25%` of total 3D budget |
| Supporting instanced props | Prop | `<= 150 KB` (`<= 25%` each) | Use `InstancedMesh` cloning |
| In-world IBL / equirect sky | Skybox | `<= 250 KB` | Size-budgeted (2D HDR rule applies to 2D photos only) |
| Normal / roughness maps | Texture | `<= 150 KB` | Prefer procedural shader detail where viable |
