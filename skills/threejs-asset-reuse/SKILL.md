---
name: threejs-asset-reuse
description: Discover, license-check, and reuse existing GLB, GLTF, HDR, EXR, texture, and GLSL shader assets from Gokulraj Templates using Three.js, React Three Fiber, and Drei.
---

# Three.js & 3D Asset Reuse

Before creating procedural geometry or downloading external 3D models, search this collection:

```bash
node scripts/search-registry.mjs --assets models-3d --query "<subject>" --limit 10
node scripts/search-registry.mjs --assets hdr-environments --limit 10
node scripts/search-registry.mjs --assets shaders --query "<effect>" --limit 10
```

## Reuse Rules

1. Prefer `.glb` over uncompressed `.gltf` + `.bin` when both exist.
2. Prefer optimized/compressed files (e.g., `drone_compressed_final.glb`) over raw originals (`drone.glb`).
3. Check `duplicates.json` to avoid copying duplicate copies of the same model across projects.
4. Check `licenseStatus` in the search output before redistributing any model or shader.
5. For React Three Fiber (`R3F`), reuse existing `<Environment>`, `useGLTF`, and `useLoader` setups from templates matched via:
   ```bash
   node scripts/search-registry.mjs --stack r3f,drei --limit 10
   ```
6. Dispose geometries, materials, and textures on unmount and include a non-WebGL fallback.

## Customer-Facing Presentation & Zero Technical Leakage

- **Never leak implementation details into visible UI:** Do NOT show `.glb`/`.gltf`/`.fbx`, filenames, asset IDs, component names, debug stats, library names (`Three.js`, `React Three Fiber`), or `"Drag to orbit"` labels on ordinary business websites (unless genuinely a 3D configurator).
- **Abstract 3D naturally:** Always use realistic PBR materials, textures, and lighting — never raw wireframes, untextured geometry, bounding boxes, or dev spline/debug helpers in production.
- **Use 3D selectively:** Do not force 3D into every section or use the same generic viewer across industries. A fashion site shows fashion; a furniture site shows interiors; a flower shop shows botanicals.
- **Example copy:** Use `"The Black Tuxedo"` / `"Discover the collection"` / `"Explore the look"` — NEVER `"Black Tuxedo Jacket (GLB)"` / `"Model: mint-black-tuxedo-jacket.glb"` / `"Drag to Orbit"`.
