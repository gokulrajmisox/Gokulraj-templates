# Example: Reusing an Existing GLSL Shader

**Scenario:** A user asks: *"Add an interactive fluid or distortion WebGL effect to a creative hero section."*

1. **Search shader assets directly:**
   ```bash
   node scripts/search-registry.mjs --assets shaders --query "water" --limit 10
   ```
   Or search by template:
   ```bash
   node scripts/search-registry.mjs --query "fluid" --limit 10
   ```

2. **Inspect the owning template's license and entry file:**
   ```bash
   node scripts/search-registry.mjs --info <template-id>
   ```

3. **Integrate cleanly:**
   Copy only the `.glsl`/`.vert`/`.frag` shader pair and its uniform setup, preserve author attribution, and verify a non-WebGL CSS fallback is rendered when WebGL is unavailable.
