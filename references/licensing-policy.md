# Licensing & Attribution Policy

## Core Principle

**Public accessibility is NOT open source.** Do not redistribute third-party templates, code, 3D models, HDR environments, or shaders unless their license explicitly permits it.

## Automated License Audit Summary

Generated from `registry/stats.json` across **255** indexed directories:

| Status | Count | Meaning |
|---|---|---|
| `permissive` | **81** | Explicit permissive license detected (`MIT`: 68, `ISC`: 10, `Apache-2.0`: 2, `CC0-1.0`: 1). Reuse permitted with copyright/license preservation. |
| `copyleft` | **2** | `GPL-3.0` detected. Derivative works redistributed externally must comply with GPL-3.0 terms. |
| `review-required` | **7** | Custom license file (`custom-see-file`: 4), `UNLICENSED` (1), `CC-unspecified` (1), or Codrops license (`SEE LICENSE IN http://tympanus.net/codrops/licensing/`: 1). Inspect manually before reuse. |
| `unverified` | **165** | No `LICENSE` file or `package.json` `license` field detected (`unknown`). Treat as all-rights-reserved by original author until verified. |

## Rules for Contributors & AI Agents

1. **Preserve original notices:** Always keep upstream `LICENSE` files and author attribution intact.
2. **Default to permissive templates:** Filter with `node scripts/search-registry.mjs --license permissive` when building commercial or open-source derivatives.
3. **Verify unverified assets before shipping:** Commercial brand models (e.g., iPhone, MacBook, Adidas, Star Wars characters) may carry trademark and copyright restrictions independent of code licenses.
4. **Codrops demos:** Follow the Codrops licensing terms when reusing code from `codrops-*` directories.
5. **Takedown requests:** If you are an original author and want a referenced template or asset removed or updated, open an issue on GitHub.
