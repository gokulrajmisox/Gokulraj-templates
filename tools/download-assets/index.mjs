#!/usr/bin/env node
/**
 * Gokulraj Templates — 3D GLB Asset Downloader (Batch, Retry, Resume)
 *
 * Downloads 1,000+ genuinely unique, permissive GLB models into:
 *   assets/3d/<folder-category>/<asset-id>.glb
 *
 * Never overwrites valid existing files (resume-safe). Never bypasses paywalls or licenses.
 * Preserves originals intact so optimize-assets writes separate profile outputs.
 *
 * Usage:
 *   node tools/download-assets/index.mjs --target 1080 --max-bytes 2600000 --concurrency 16
 */

import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(process.cwd());
const SOURCE_CATALOG = path.join(ROOT, "assets/3d/catalog/models.json");
const ASSETS_3D = path.join(ROOT, "assets/3d");
const META_DIR = path.join(ASSETS_3D, "metadata");
const MANIFEST_OUT = path.join(META_DIR, "download-manifest.json");

const args = process.argv.slice(2);
function getFlag(name, fallback = null) {
  const idx = args.indexOf(`--${name}`);
  if (idx === -1) return fallback;
  return args[idx + 1] && !args[idx + 1].startsWith("--") ? args[idx + 1] : true;
}

const TARGET = parseInt(getFlag("target", "1080"), 10) || 1080;
const MAX_BYTES = parseInt(getFlag("max-bytes", "2600000"), 10) || 2600000;
const CONCURRENCY = parseInt(getFlag("concurrency", "16"), 10) || 16;

export const FOLDER_CATEGORIES = [
  "architecture",
  "interiors",
  "vehicles",
  "characters",
  "animals",
  "nature",
  "electronics",
  "industrial",
  "food",
  "fashion",
  "sci-fi",
  "fantasy",
  "space",
  "environment",
  "props",
];

function mapToFolderCategory(model) {
  const hay = `${model.name} ${model.category} ${model.sourceCategory || ""} ${(model.tags || []).join(" ")}`.toLowerCase();
  if (/\b(shirt|jacket|shoe|sneaker|hat|cap|boot|glasses|sunglasses|bag|backpack|dress|coat|belt|scarf|clothing|apparel|fashion|watch|helmet|jewelry|ring|glove)\b/.test(hay) && model.category !== "weapons-and-props") {
    return "fashion";
  }
  switch (model.category) {
    case "architecture":
    case "buildings":
      return "architecture";
    case "furniture":
    case "interior-design":
      return "interiors";
    case "vehicles":
    case "automotive":
      return "vehicles";
    case "characters":
    case "robots":
      return "characters";
    case "animals":
      return "animals";
    case "trees-and-plants":
      return "nature";
    case "nature":
    case "environments":
      return "environment";
    case "electronics":
    case "technology":
      return "electronics";
    case "industrial":
    case "engineering":
      return "industrial";
    case "food":
      return "food";
    case "sci-fi":
      return "sci-fi";
    case "fantasy":
    case "medieval":
    case "gaming":
      return "fantasy";
    case "space":
      return "space";
    default:
      return "props";
  }
}

function isGlbMagic(buf) {
  return buf.length >= 12 && buf.toString("ascii", 0, 4) === "glTF" && buf.readUInt32LE(4) === 2;
}

function sha256(buf) {
  return crypto.createHash("sha256").update(buf).digest("hex");
}

function slug(s) {
  return String(s || "asset").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 64) || "asset";
}

async function fetchThreeJsSampleAssets() {
  const candidates = [
    ["RobotExpressive", "characters", "RobotExpressive/RobotExpressive.glb", true],
    ["Soldier", "characters", "Soldier.glb", true],
    ["Xbot", "characters", "Xbot.glb", true],
    ["Horse", "animals", "Horse.glb", true],
    ["Flamingo", "animals", "Flamingo.glb", true],
    ["Parrot", "animals", "Parrot.glb", true],
    ["Stork", "animals", "Stork.glb", true],
    ["Michelle", "characters", "Michelle.glb", true],
    ["Flower", "nature", "Flower/Flower.glb", false],
    ["PrimaryIonDrive", "space", "PrimaryIonDrive.glb", false],
    ["SheenChair", "interiors", "SheenChair.glb", false],
    ["MaterialsVariantsShoe", "fashion", "MaterialsVariantsShoe/glTF-Binary/MaterialsVariantsShoe.glb", false],
    ["IridescenceLamp", "interiors", "IridescenceLamp.glb", false],
    ["ShadowmappableMesh", "props", "ShadowmappableMesh.glb", false],
  ];
  return candidates.map(([name, folder, rel, animated]) => ({
    id: `threejs-${slug(name)}`,
    name: name.replace(/([a-z])([A-Z])/g, "$1 $2"),
    category: folder,
    folderCategory: folder,
    source: "threejs-examples",
    sourceName: "Three.js Examples (MIT)",
    sourceUrl: `https://github.com/mrdoob/three.js/tree/dev/examples/models/gltf/${rel}`,
    creator: "Three.js Contributors",
    license: "MIT",
    licenseStatus: "permissive",
    attributionRequired: true,
    attribution: `${name} from Three.js examples (MIT License)`,
    modelUrl: `https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/models/gltf/${rel}`,
    thumbnailUrl: null,
    animated,
    tags: ["threejs", "mit", folder, animated ? "animated" : "static"],
    fileSizeBytes: null,
  }));
}

async function downloadWithRetry(url, retries = 3, timeoutMs = 25000) {
  let lastErr;
  for (let attempt = 1; attempt <= retries; attempt++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const res = await fetch(url, {
        headers: { "User-Agent": "Gokulraj-Templates-3D-Downloader/2.0" },
        signal: controller.signal,
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length > MAX_BYTES * 2) throw new Error(`Too large: ${buf.length} bytes`);
      if (!isGlbMagic(buf)) throw new Error("Not a valid glTF 2.0 binary (GLB)");
      return buf;
    } catch (err) {
      lastErr = err;
      if (attempt < retries) {
        await new Promise((r) => setTimeout(r, 400 * attempt));
      }
    } finally {
      clearTimeout(timer);
    }
  }
  throw lastErr;
}

async function mapPool(items, limit, fn) {
  const results = [];
  let idx = 0;
  async function worker() {
    while (idx < items.length) {
      const current = idx++;
      results[current] = await fn(items[current], current);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return results;
}

async function main() {
  for (const cat of [...FOLDER_CATEGORIES, "optimized/lite", "optimized/standard", "optimized/ultra", "previews", "metadata"]) {
    fs.mkdirSync(path.join(ASSETS_3D, cat), { recursive: true });
  }

  const catalog = JSON.parse(fs.readFileSync(SOURCE_CATALOG, "utf8"));
  const threeAssets = await fetchThreeJsSampleAssets();

  // Select permissive remote GLBs within size budget, balanced across folder categories
  const eligible = [
    ...threeAssets,
    ...catalog.models
      .filter((m) => m.format === "GLB" && m.modelUrl && m.licenseStatus === "permissive")
      .filter((m) => !m.fileSizeBytes || m.fileSizeBytes <= MAX_BYTES)
      .map((m) => ({ ...m, folderCategory: mapToFolderCategory(m) })),
  ];

  // Round-robin pick across folder categories so all 15 folders get balanced coverage
  const buckets = new Map();
  for (const cat of FOLDER_CATEGORIES) buckets.set(cat, []);
  for (const m of eligible) {
    const fc = buckets.has(m.folderCategory) ? m.folderCategory : "props";
    buckets.get(fc).push(m);
  }
  for (const [k, list] of buckets.entries()) {
    list.sort((a, b) => {
      // Prefer Three.js / Khronos / animated + smaller web-friendly files
      const score = (x) =>
        (x.source === "threejs-examples" ? -500000 : 0) +
        (x.source === "khronos-gltf-samples" ? -300000 : 0) +
        (x.animated ? -250000 : 0) +
        (x.fileSizeBytes || 800000);
      return score(a) - score(b);
    });
  }

  const selected = [];
  const seenIds = new Set();
  let round = 0;
  while (selected.length < TARGET) {
    let addedInRound = 0;
    for (const cat of FOLDER_CATEGORIES) {
      const list = buckets.get(cat);
      if (round < list.length && selected.length < TARGET) {
        const item = list[round];
        if (!seenIds.has(item.id)) {
          seenIds.add(item.id);
          selected.push(item);
          addedInRound++;
        }
      }
    }
    if (addedInRound === 0) break;
    round++;
  }

  console.log(`Downloading up to ${selected.length} unique permissive GLBs (concurrency=${CONCURRENCY}, maxBytes=${MAX_BYTES})...`);

  let okCount = 0;
  let resumedCount = 0;
  let failCount = 0;
  const failures = [];
  const started = Date.now();

  const records = await mapPool(selected, CONCURRENCY, async (item, i) => {
    const relPath = `assets/3d/${item.folderCategory}/${item.id}.glb`;
    const absPath = path.join(ROOT, relPath);

    if (fs.existsSync(absPath)) {
      const buf = fs.readFileSync(absPath);
      if (isGlbMagic(buf)) {
        resumedCount++;
        okCount++;
        return {
          id: item.id,
          name: item.name,
          category: item.folderCategory,
          sourceCategory: item.category,
          tags: item.tags || [],
          source: item.source,
          sourceName: item.sourceName || item.source,
          sourceUrl: item.sourceUrl,
          author: item.creator || "Unknown",
          license: item.license,
          licenseStatus: item.licenseStatus,
          attributionRequired: Boolean(item.attributionRequired),
          attribution: item.attribution || `${item.name} (${item.license})`,
          downloadUrl: item.modelUrl,
          thumbnailUrl: item.thumbnailUrl || null,
          localPath: relPath,
          fileSizeBytes: buf.length,
          sha256: sha256(buf),
          animatedHint: Boolean(item.animated),
          status: "downloaded-resumed",
        };
      }
    }

    try {
      const buf = await downloadWithRetry(item.modelUrl, 3, 25000);
      fs.writeFileSync(absPath, buf);
      okCount++;
      if (okCount % 100 === 0) {
        console.log(`  [${okCount}/${selected.length}] downloaded (${((Date.now() - started) / 1000).toFixed(1)}s)...`);
      }
      return {
        id: item.id,
        name: item.name,
        category: item.folderCategory,
        sourceCategory: item.category,
        tags: item.tags || [],
        source: item.source,
        sourceName: item.sourceName || item.source,
        sourceUrl: item.sourceUrl,
        author: item.creator || "Unknown",
        license: item.license,
        licenseStatus: item.licenseStatus,
        attributionRequired: Boolean(item.attributionRequired),
        attribution: item.attribution || `${item.name} (${item.license})`,
        downloadUrl: item.modelUrl,
        thumbnailUrl: item.thumbnailUrl || null,
        localPath: relPath,
        fileSizeBytes: buf.length,
        sha256: sha256(buf),
        animatedHint: Boolean(item.animated),
        status: "downloaded",
      };
    } catch (err) {
      failCount++;
      failures.push({ id: item.id, url: item.modelUrl, error: err.message });
      return null;
    }
  });

  const downloaded = records.filter(Boolean);
  const totalBytes = downloaded.reduce((s, r) => s + r.fileSizeBytes, 0);

  fs.mkdirSync(META_DIR, { recursive: true });
  fs.writeFileSync(
    MANIFEST_OUT,
    JSON.stringify(
      {
        generatedAt: new Date().toISOString(),
        requested: selected.length,
        downloaded: downloaded.length,
        resumed: resumedCount,
        failed: failCount,
        totalBytes,
        totalMB: Number((totalBytes / (1024 * 1024)).toFixed(2)),
        failures: failures.slice(0, 60),
        assets: downloaded,
      },
      null,
      2
    )
  );

  console.log(`\nDownload complete in ${((Date.now() - started) / 1000).toFixed(1)}s`);
  console.log(`  Succeeded: ${downloaded.length} (${resumedCount} resumed) | Failed: ${failCount}`);
  console.log(`  Total raw size: ${(totalBytes / (1024 * 1024)).toFixed(2)} MB`);
}

const isCli = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname);
if (isCli) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
