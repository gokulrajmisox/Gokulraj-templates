# Three.js, R3F & Asset Reuse Patterns

## Inventory Snapshot

- **83 templates** include 3D dependencies or assets (`Three.js`, `R3F`, `Drei`, `OGL`, `WebGI`, `GLSL`).
- **287 3D model files** (`.glb`, `.gltf`, `.fbx`, `.obj`, `.bin`, `.blend`).
- **37 HDR/EXR environment maps** (`.hdr`, `.exr`).
- **223 GLSL shader files** (`.glsl`, `.vert`, `.frag`, `.wgsl`).
- **4 texture files** (`.tif`).

## Useful Queries

```bash
# Find R3F + Drei + GSAP templates
node scripts/search-registry.mjs --stack r3f,drei,gsap --limit 10

# Find permissive 3D templates
node scripts/search-registry.mjs --category 3d-experiences --license permissive --limit 10

# Find specific GLB models
node scripts/search-registry.mjs --assets models-3d --query "drone"
```

## Engineering Guidelines

- Prefer compressed `.glb` assets when duplicates exist (see `registry/duplicates.json`).
- Use `useGLTF.preload(path)` in R3F for hero models to avoid pop-in.
- Provide a static fallback UI when WebGL context creation fails or `prefers-reduced-motion: reduce` is enabled.
- Pair HDR environment lighting with physical tone mapping (`ACESFilmicToneMapping`) rather than flooding scenes with unmotivated point lights.
