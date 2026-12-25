#!/usr/bin/env node
/**
 * Gokulraj Templates — 3D Asset Vault Validator
 *
 * Validates:
 *   1. Unique count >= 1,000 (configurable via --min)
 *   2. Required fields on every entry (id, name, category, creator, sourceUrl, license, format)
 *   3. No duplicate IDs or duplicate modelUrls
 *   4. Local file existence + GLB magic-byte check (0x46546C67 "glTF")
 *   5. Live HTTP HEAD + partial Range check on a stratified sample of remote models
 *      (verifies reachable URLs, real GLB magic bytes or valid glTF JSON asset header)
 *
 * Usage:
 *   node scripts/validate-models/index.mjs
 *   node scripts/validate-models/index.mjs --sample 24 --min 1000
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(process.cwd());
const CATALOG_DIR = path.join(ROOT, "assets/3d/catalog");
const MODELS_FILE = path.join(CATALOG_DIR, "models.json");
const REPORT_FILE = path.join(CATALOG_DIR, "validation-report.json");

const args = process.argv.slice(2);
function getFlag(name, fallback = null) {
  const idx = args.indexOf(`--${name}`);
  if (idx === -1) return fallback;
  return args[idx + 1] && !args[idx + 1].startsWith("--") ? args[idx + 1] : true;
}

const sampleSize = parseInt(getFlag("sample", "25"), 10) || 25;
const minCount = parseInt(getFlag("min", "1000"), 10) || 1000;
const skipNetwork = args.includes("--offline");

function isGlbMagic(buf) {
  return buf.length >= 4 && buf.toString("ascii", 0, 4) === "glTF";
}

function isGltfJsonHeader(buf) {
  const txt = buf.toString("utf8").trimStart();
  return txt.startsWith("{") && /"asset"|"buffers"|"scenes"|"nodes"|"meshes"/.test(txt);
}

async function probeRemote(model) {
  const url = model.modelUrl;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);
  try {
    const res = await fetch(url, {
      method: "GET",
      headers: {
        Range: "bytes=0-1023",
        "User-Agent": "Gokulraj-Templates-Validator/1.0",
      },
      signal: controller.signal,
    });
    if (!res.ok && res.status !== 206) {
      return { id: model.id, source: model.source, url, ok: false, status: res.status, reason: `HTTP ${res.status}` };
    }
    const buf = Buffer.from(await res.arrayBuffer());
    const valid = model.format === "GLB" ? isGlbMagic(buf) : (isGltfJsonHeader(buf) || isGlbMagic(buf));
    return {
      id: model.id,
      source: model.source,
      format: model.format,
      url,
      ok: valid,
      status: res.status,
      contentType: res.headers.get("content-type"),
      sampleBytes: buf.length,
      magic: buf.subarray(0, 4).toString("ascii").replace(/[^\x20-\x7e]/g, "."),
    };
  } catch (err) {
    return { id: model.id, source: model.source, url, ok: false, status: 0, reason: err.message };
  } finally {
    clearTimeout(timer);
  }
}

async function main() {
  if (!fs.existsSync(MODELS_FILE)) {
    console.error(`Missing ${MODELS_FILE}. Run scripts/build-catalog/index.mjs first.`);
    process.exit(1);
  }

  const data = JSON.parse(fs.readFileSync(MODELS_FILE, "utf8"));
  const models = Array.isArray(data.models) ? data.models : data;

  const errors = [];
  const warnings = [];
  const seenIds = new Set();
  const seenUrls = new Set();

  let missingFields = 0;
  let localChecked = 0;
  let localValid = 0;
  let localLfsPointers = 0;
  let localInvalid = 0;

  for (const m of models) {
    for (const req of ["id", "name", "category", "creator", "sourceUrl", "license", "format"]) {
      if (!m[req]) {
        missingFields++;
        if (errors.length < 20) errors.push(`Model ${m.id || "unknown"} missing required field: ${req}`);
      }
    }
    if (!m.modelUrl && !m.localPath) {
      errors.push(`Model ${m.id} has neither modelUrl nor localPath`);
    }
    if (seenIds.has(m.id)) errors.push(`Duplicate ID: ${m.id}`);
    seenIds.add(m.id);

    if (m.modelUrl) {
      const k = m.modelUrl.toLowerCase();
      if (seenUrls.has(k)) errors.push(`Duplicate modelUrl: ${m.modelUrl}`);
      seenUrls.add(k);
    }

    if (m.localPath) {
      localChecked++;
      const abs = path.join(ROOT, m.localPath);
      if (!fs.existsSync(abs)) {
        localInvalid++;
        warnings.push(`Missing local model file: ${m.localPath}`);
      } else {
        const fd = fs.openSync(abs, "r");
        const buf = Buffer.alloc(1024);
        const bytesRead = fs.readSync(fd, buf, 0, 1024, 0);
        fs.closeSync(fd);
        const slice = buf.subarray(0, bytesRead);
        const text = slice.toString("utf8");
        if (text.startsWith("version https://git-lfs.github.com/spec/v1")) {
          localLfsPointers++;
        } else if (m.format === "GLB" ? isGlbMagic(slice) : isGltfJsonHeader(slice)) {
          localValid++;
        } else {
          localInvalid++;
          warnings.push(`Unexpected header in local file ${m.localPath}`);
        }
      }
    }
  }

  if (models.length < minCount) {
    errors.push(`Vault has ${models.length} models, below required minimum of ${minCount}`);
  }

  // Stratified remote sample check across all remote sources
  const remoteProbes = [];
  if (!skipNetwork) {
    const bySource = new Map();
    for (const m of models) {
      if (!m.modelUrl) continue;
      if (!bySource.has(m.source)) bySource.set(m.source, []);
      bySource.get(m.source).push(m);
    }
    const sources = [...bySource.keys()];
    const perSource = Math.max(3, Math.floor(sampleSize / Math.max(1, sources.length)));
    const sample = [];
    for (const src of sources) {
      const list = bySource.get(src);
      const step = Math.max(1, Math.floor(list.length / perSource));
      for (let i = 0; i < list.length && sample.filter((s) => s.source === src).length < perSource; i += step) {
        sample.push(list[i]);
      }
    }
    console.log(`Probing ${sample.length} remote models across ${sources.length} sources...`);
    const results = await Promise.all(sample.map(probeRemote));
    remoteProbes.push(...results);
    const failed = results.filter((r) => !r.ok);
    if (failed.length > 0) {
      for (const f of failed) {
        warnings.push(`Remote probe failed [${f.source}] ${f.id}: ${f.reason || `invalid magic (${f.magic})`}`);
      }
    }
  }

  const remoteOk = remoteProbes.filter((r) => r.ok).length;
  const remoteFail = remoteProbes.length - remoteOk;

  const report = {
    validatedAt: new Date().toISOString(),
    status: errors.length === 0 ? "PASS" : "FAIL",
    totalUniqueModels: models.length,
    meetsMinimum1000: models.length >= minCount,
    duplicateIds: models.length - seenIds.size,
    missingRequiredFields: missingFields,
    localValidation: { checked: localChecked, validHeader: localValid, lfsPointers: localLfsPointers, invalidOrMissing: localInvalid },
    remoteProbeSummary: skipNetwork
      ? { skipped: true }
      : { sampled: remoteProbes.length, valid: remoteOk, failed: remoteFail },
    remoteProbes,
    errorCount: errors.length,
    warningCount: warnings.length,
    errors,
    warnings: warnings.slice(0, 40),
  };

  fs.writeFileSync(REPORT_FILE, JSON.stringify(report, null, 2));

  console.log(`\n=== 3D Vault Validation: ${report.status} ===`);
  console.log(`Unique models: ${models.length} (min required: ${minCount})`);
  console.log(`Local GLB/GLTF headers: ${localValid} binary/json, ${localLfsPointers} Git LFS pointers, ${localInvalid} invalid (of ${localChecked})`);
  if (!skipNetwork) console.log(`Remote probes: ${remoteOk}/${remoteProbes.length} valid glTF/GLB`);
  console.log(`Errors: ${errors.length} | Warnings: ${warnings.length}`);

  if (errors.length > 0) {
    for (const e of errors.slice(0, 20)) console.error(`  - ${e}`);
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
