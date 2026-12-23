# Example: Reusing an Existing GLB Model & R3F Product Showcase

**Scenario:** A user asks: *"Build a 3D skateboard product customizer landing page with color/deck switching."*

## Bad (AI-slop / high-token approach)

- Generate a fake box-shaped skateboard out of primitive meshes.
- Write 400 lines of guessed camera/lighting boilerplate.
- Never check if a real MIT-licensed template and GLTF model already exist locally.

## Good (Gokulraj Templates workflow)

1. **Search the registry:**
   ```bash
   node scripts/search-registry.mjs --query "skateboard" --limit 5
   ```
   Output returns `bernie-skateboard-customizer` (`MIT`, `Next.js, React, Tailwind CSS, TypeScript, Three.js, R3F, Drei, GSAP`) at `04-gaming/bernie-skateboard-customizer`.

2. **Inspect metadata + linked assets:**
   ```bash
   node scripts/search-registry.mjs --info bernie-skateboard-customizer
   ```
   Shows `entryFiles` and `3D: 5` assets, including the existing skateboard `.gltf` model.

3. **Check licensing:**
   `license: "MIT"`, `licenseStatus: "permissive"` — safe to adapt while preserving the original MIT license notice.

4. **Adapt only relevant files:**
   Inspect only the 3D scene component, customizer state store, and hero page instead of loading the entire repo into context. Rebrand typography, copy, and color palette for the new product while reusing the proven model, lighting, and GSAP/R3F camera choreography.
