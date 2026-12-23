# Example: Reusing an R3F + GSAP Scroll Experience

**Scenario:** A user asks: *"Build a cinematic 3D scroll-driven product or storytelling website."*

1. **Query R3F + GSAP templates:**
   ```bash
   node scripts/search-registry.mjs --stack r3f,gsap --limit 10
   ```
   Matches include `adidas-awwwards`, `ali-sanati-r3f-gsap`, `bernie-skateboard-customizer`, and `codrops-cinematic-scroll`.

2. **Select the closest match by category & license:**
   - Filter `--license permissive` if shipping externally.
   - Run `node scripts/search-registry.mjs --info <selected-id>` to inspect `entryFiles`.

3. **Reuse scroll synchronization:**
   Open only the scene wrapper and ScrollTrigger timeline file. Copy the proven scroll-to-camera rig and add `prefers-reduced-motion` fallback handling.
