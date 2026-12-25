#!/usr/bin/env node
/**
 * Gokulraj Templates — 3D Asset Vault Catalog Builder
 *
 * Reads deduplicated.json and produces lightweight searchable shards:
 *   - assets/3d/catalog/models.json      (full normalized metadata)
 *   - assets/3d/catalog/index.json       (compact token-efficient search index)
 *   - assets/3d/catalog/categories.json  (counts & summaries for all 29 categories)
 *   - assets/3d/catalog/stats.json       (vault breakdown by source, license, format)
 *
 * Usage:
 *   node scripts/build-catalog/index.mjs
 *   node scripts/build-catalog/index.mjs --run-all
 */

import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { CANONICAL_CATEGORIES } from "../ingest-models/index.mjs";

const ROOT = path.resolve(process.cwd());
const CATALOG_DIR = path.join(ROOT, "assets/3d/catalog");
const DEDUP_IN = path.join(CATALOG_DIR, "deduplicated.json");

function runNode(rel) {
  const res = spawnSync(process.execPath, [path.join(ROOT, rel)], { stdio: "inherit" });
  if (res.status !== 0) process.exit(res.status || 1);
}

function main() {
  if (process.argv.includes("--run-all")) {
    runNode("scripts/ingest-models/index.mjs");
    runNode("scripts/deduplicate-assets/index.mjs");
  }

  if (!fs.existsSync(DEDUP_IN)) {
    console.error(`Missing ${DEDUP_IN}. Run scripts/deduplicate-assets/index.mjs first or pass --run-all.`);
    process.exit(1);
  }

  const dedup = JSON.parse(fs.readFileSync(DEDUP_IN, "utf8"));
  const models = dedup.models || [];

  // Sort deterministically by category then source then name
  models.sort((a, b) =>
    a.category.localeCompare(b.category) ||
    a.source.localeCompare(b.source) ||
    a.name.localeCompare(b.name)
  );

  const byCategory = {};
  for (const cat of CANONICAL_CATEGORIES) byCategory[cat] = 0;

  const bySource = {};
  const byLicense = {};
  const byFormat = {};
  let animatedCount = 0;
  let withThumbCount = 0;
  let permissiveCount = 0;

  for (const m of models) {
    byCategory[m.category] = (byCategory[m.category] || 0) + 1;
    bySource[m.source] = (bySource[m.source] || 0) + 1;
    byLicense[m.license] = (byLicense[m.license] || 0) + 1;
    byFormat[m.format] = (byFormat[m.format] || 0) + 1;
    if (m.animated) animatedCount++;
    if (m.thumbnailUrl) withThumbCount++;
    if (m.licenseStatus === "permissive") permissiveCount++;
  }

  const stats = {
    generatedAt: new Date().toISOString(),
    vaultVersion: "1.0.0",
    totalModels: models.length,
    permissiveModels: permissiveCount,
    animatedModels: animatedCount,
    modelsWithThumbnails: withThumbCount,
    categoriesTotal: Object.keys(byCategory).length,
    categoriesPopulated: Object.values(byCategory).filter((n) => n > 0).length,
    bySource,
    byLicense,
    byFormat,
    byCategory,
  };

  const compactIndex = models.map((m) => ({
    id: m.id,
    n: m.name,
    c: m.category,
    s: m.source,
    f: m.format,
    l: m.license,
    ls: m.licenseStatus,
    sz: m.fileSizeBytes,
    p: m.polycount,
    a: m.animated ? 1 : 0,
    u: m.modelUrl || null,
    lp: m.localPath || null,
    t: m.thumbnailUrl || `assets/3d/thumbnails/placeholders/${m.category}.svg`,
    cr: m.creator,
    su: m.sourceUrl,
    tg: m.tags.slice(0, 6),
  }));

  const categories = CANONICAL_CATEGORIES.map((id) => ({
    id,
    label: id.split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join(" "),
    count: byCategory[id] || 0,
    placeholderSvg: `assets/3d/thumbnails/placeholders/${id}.svg`,
  }));

  fs.writeFileSync(path.join(CATALOG_DIR, "models.json"), JSON.stringify({ generatedAt: stats.generatedAt, count: models.length, models }, null, 2));
  fs.writeFileSync(path.join(CATALOG_DIR, "index.json"), JSON.stringify(compactIndex));
  fs.writeFileSync(path.join(CATALOG_DIR, "categories.json"), JSON.stringify(categories, null, 2));
  fs.writeFileSync(path.join(CATALOG_DIR, "stats.json"), JSON.stringify(stats, null, 2));

  console.log(`\nBuilt 3D Asset Vault catalog: ${models.length} unique models across ${stats.categoriesPopulated}/${stats.categoriesTotal} categories`);
  console.log(`Permissive: ${permissiveCount} | Animated: ${animatedCount} | With thumbnails: ${withThumbCount}`);
  console.log("By source:", bySource);
}

main();
