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

## Quality Audit & Visual Verification Gate (Mandatory)

*Golden rule: **No wireframe junk. No unfinished geometry. No untextured placeholders. Only clean, realistic, production-ready 3D assets.***

1. **Verified-only AI selection:** AI agents MUST ONLY auto-select models from `catalog/assets.json` where `visualAuditStatus === "verified"` (enforced by `scripts/fetch-resource.mjs`; unverified remote vault entries require explicit `--allow-unverified` for manual audit only).
2. **Quality over quantity:** Never retain models that are wireframe-only, untextured, missing PBR maps/UVs/normals, extremely low-poly primitives, unit-test fixtures (cubes/charts/shader balls), disembodied body-part scraps, exploded kit fragments, logo-branded sample props, duplicates, or visibly distorted.
3. **Mandatory visual render before acceptance:** Opening a file or passing `gltf-validator` is NOT enough. Every new asset MUST be rendered in a real-time PBR renderer (Three.js + IBL + tone mapping) and visually inspected for silhouette, proportions, UV mapping, textures, roughness/metallic shading, and scale before setting `visualAuditStatus: "verified"`.
4. **Verify optimization fidelity:** Only ship `lite` / `standard` / `ultra` variants that preserve visual quality (compare rendered frames against the original; drop a degraded variant rather than shipping artifacts — e.g., `threejs-iridescencelamp` skips `lite` due to a lampshade seam from `simplify(0.55)`).
5. **Honest metadata only:** Never invent model counts, quality scores, verification results, collision geometry, mass, or physics simulation metadata when the source GLB does not provide them.

