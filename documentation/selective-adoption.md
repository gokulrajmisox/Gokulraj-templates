# Reference Module: `selective-asset-adoption`

**Canonical skill:** [`../SKILL.md`](../SKILL.md) (Rule #0B)
**Companion CLI:** `Gokulraj-templates/scripts/fetch-resource.mjs`

> **Golden Rule:**
> **The library is a supermarket, not a package deal.**
> Users and agents must be able to take one cursor, two cards, one template, three GLBs, and a specific animation without taking the entire warehouse.

---

## 1. Never Clone or Install the Entire Collection

- **NEVER** clone, download, or copy the entire template repository just to reuse one component or template.
- **NEVER** install all 1,000+ GLB models, textures, videos, fonts, templates, or unused dependencies by default.
- Treat Gokulraj Templates as an **independently retrievable component & asset library**, not a monolithic project starter.

---

## 2. User-Directed Selection First

When a user requests *"this cursor, these two cards, this hero template, and these three GLB models"*:

1. Retrieve **only** the requested cursor file(s).
2. Retrieve **only** the selected card component(s).
3. Retrieve **only** the selected template's entry files (never all 255 templates).
4. Download **only** the three requested GLB files in the chosen quality profile (`lite` / `standard` / `ultra`).
5. Inspect the host project's `package.json` and install **only** missing required dependencies.
6. Integrate cleanly into the existing project, preserving existing content and architecture (Rule #0).

---

## 3. On-Demand GLB Delivery & Quality Variants

Always pull **one model + one quality variant**:
- **`lite`** — mobile and low-end devices.
- **`standard`** — normal desktop usage.
- **`ultra`** — hero showcases and high-end scenes.

Never download all three variants or the entire 622 MB+ release pack when a page only needs 1–3 models. Use individual `downloadUrl` / manifest links or release assets via `scripts/fetch-resource.mjs --model <id> --profile <tier>`.

---

## 4. Dependency Isolation Checklist

1. Inspect the target project's `package.json` before installing anything.
2. Reuse existing libraries already installed (e.g., React, Tailwind, Three.js, GSAP).
3. Install **only** missing packages required by the exact selected resource.
4. Avoid duplicate animation/UI libraries and keep components independent.
5. Never overwrite existing user implementations without checking compatibility.

---

## 5. Intelligent AI Selection Workflow

1. Query the compact catalog (`components/catalog.json`, `catalog/assets.json`, `registry/templates-index.json`).
2. Identify the smallest matching set of components, templates, animations, and 3D assets.
3. Explicitly list what will be reused and why before retrieving files.
4. Retrieve only the selected files (`scripts/fetch-resource.mjs`).
5. Adapt tokens, typography, and content to match the host business.
6. Remove any temporary downloads after integration.

---

## 6. Storage & Performance Budget

- Track actual downloaded byte size for every copied component and model.
- Zero unused assets bundled into the final build.
- Lazy-load heavy assets (`SmartModel`, `IntersectionObserver`, poster fallbacks).
- Use responsive optimization variants (`lite` on mobile, `standard`/`ultra` on desktop).
