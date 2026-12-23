# Contributing to Gokulraj Templates

Thank you for helping improve this design intelligence library!

## Guidelines

1. **Verify licensing first:** Only submit templates, shaders, or 3D assets with explicit permissive licenses (e.g., MIT, Apache-2.0, ISC, BSD, CC0-1.0) and include the original `LICENSE` file.
2. **Avoid duplicates:** Run `npm run scan` and inspect `registry/duplicates.json` before adding assets.
3. **Never commit secrets or build artifacts:** Exclude `node_modules/`, `.next/`, `dist/`, `.env`, and `*.blend1` backups.
4. **Regenerate & validate before opening a PR:**
   ```bash
   npm run build:registry
   ```
   All checks in `registry/validation-report.json` must report `PASS`.
5. **Preserve anti-AI-slop standards:** Contributions must follow [`references/anti-ai-slop.md`](references/anti-ai-slop.md).
