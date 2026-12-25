#!/usr/bin/env node
/**
 * Gokulraj Templates — 3D Asset Deduplicator
 *
 * Removes duplicate entries by:
 *   1. Exact SHA-256 hash (for local files)
 *   2. Normalized modelUrl / localPath
 *   3. Exact unique ID collision resolution
 *   4. Same source + normalized name + file size
 *
 * Usage:
 *   node scripts/deduplicate-assets/index.mjs
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(process.cwd());
const CATALOG_DIR = path.join(ROOT, "assets/3d/catalog");
const RAW_IN = path.join(CATALOG_DIR, "raw-ingested.json");
const DEDUP_OUT = path.join(CATALOG_DIR, "deduplicated.json");
const REPORT_OUT = path.join(CATALOG_DIR, "duplicates-report.json");

function normUrl(url) {
  if (!url) return "";
  return String(url).trim().toLowerCase().replace(/\/+$/, "").replace(/\?.*$/, "");
}

function normName(name) {
  return String(name || "").toLowerCase().replace(/[^a-z0-9]/g, "");
}

function main() {
  if (!fs.existsSync(RAW_IN)) {
    console.error(`Missing ${RAW_IN}. Run scripts/ingest-models/index.mjs first.`);
    process.exit(1);
  }

  const raw = JSON.parse(fs.readFileSync(RAW_IN, "utf8"));
  const models = Array.isArray(raw.models) ? raw.models : [];

  const seenSha = new Set();
  const seenUrl = new Set();
  const seenLocal = new Set();
  const seenId = new Set();
  const seenSourceSig = new Set();

  const unique = [];
  const removed = [];

  for (const m of models) {
    let reason = null;
    const urlKey = normUrl(m.modelUrl);
    const localKey = normUrl(m.localPath);
    const sigKey = `${m.source}|${normName(m.name)}|${m.fileSizeBytes || ""}`;

    if (m.sha256 && seenSha.has(m.sha256)) {
      reason = "duplicate-sha256";
    } else if (urlKey && seenUrl.has(urlKey)) {
      reason = "duplicate-model-url";
    } else if (localKey && seenLocal.has(localKey)) {
      reason = "duplicate-local-path";
    } else if (seenSourceSig.has(sigKey)) {
      reason = "duplicate-source-name-size";
    }

    if (reason) {
      removed.push({ id: m.id, name: m.name, source: m.source, reason });
      continue;
    }

    // Ensure globally unique ID
    let id = m.id;
    let suffix = 2;
    while (seenId.has(id)) {
      id = `${m.id}-${suffix++}`;
    }

    if (m.sha256) seenSha.add(m.sha256);
    if (urlKey) seenUrl.add(urlKey);
    if (localKey) seenLocal.add(localKey);
    seenSourceSig.add(sigKey);
    seenId.add(id);

    unique.push({ ...m, id });
  }

  fs.writeFileSync(
    DEDUP_OUT,
    JSON.stringify(
      {
        generatedAt: new Date().toISOString(),
        inputCount: models.length,
        uniqueCount: unique.length,
        removedCount: removed.length,
        models: unique,
      },
      null,
      2
    )
  );

  const byReason = removed.reduce((acc, r) => {
    acc[r.reason] = (acc[r.reason] || 0) + 1;
    return acc;
  }, {});

  fs.writeFileSync(
    REPORT_OUT,
    JSON.stringify(
      {
        generatedAt: new Date().toISOString(),
        inputCount: models.length,
        uniqueCount: unique.length,
        removedCount: removed.length,
        byReason,
        sampleRemoved: removed.slice(0, 50),
      },
      null,
      2
    )
  );

  console.log(`Deduplication complete: ${models.length} -> ${unique.length} unique (${removed.length} removed)`);
  if (removed.length > 0) console.log("Reasons:", byReason);
}

main();
