# Token-Efficient Agent Workflow

```
REQUEST → SEARCH REGISTRY → SELECT TEMPLATE → INSPECT RELEVANT FILES → REUSE ASSETS → ADAPT → VALIDATE
```

| Step | Action | Tool / File | Approximate Context Cost |
|---|---|---|---|
| 1 | Inspect collection totals | `registry/stats.json` | ~70 lines |
| 2 | Filter templates or assets | `node scripts/search-registry.mjs ...` | ~15–30 lines |
| 3 | Drill into 1 chosen template | `node scripts/search-registry.mjs --info <id>` | ~40 lines |
| 4 | Inspect only key entry files | `entryFiles` from step 3 | ~100–400 lines |
| 5 | Copy needed 3D/HDR/shader asset | Path from `registry/assets.json` | 0 tokens (file copy) |
| 6 | Adapt & verify | `npm run validate` | ~15 lines |

Avoid scanning whole directories recursively or reading `registry/templates.json` / `registry/assets.json` directly into context.
