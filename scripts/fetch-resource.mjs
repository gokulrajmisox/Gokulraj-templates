#!/usr/bin/env node
/**
 * Gokulraj Templates — Selective Single-Resource Retriever ("Supermarket Checkout")
 *
 * Retrieves ONLY the exact component, single GLB model (with chosen quality profile),
 * or single template entry files needed for the current project — NEVER clones the
 * entire repository or downloads the full 1,125+ GLB archive.
 *
 * Usage:
 *   node scripts/fetch-resource.mjs --component cursor-magnetic --dest ./out/components
 *   node scripts/fetch-resource.mjs --model threejs-robotexpressive --profile lite --dest ./out/models
 *   node scripts/fetch-resource.mjs --template <template-id> --dest ./out/template
 *   node scripts/fetch-resource.mjs --list --type models --query "chair" --limit 8
 *   node scripts/fetch-resource.mjs --list --type components --query "button" --limit 10
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(process.cwd());
const args = process.argv.slice(2);

function getFlag(name, fallback = null) {
  const idx = args.indexOf(`--${name}`);
  if (idx === -1) return fallback;
  return args[idx + 1] && !args[idx + 1].startsWith("--") ? args[idx + 1] : true;
}

const componentId = getFlag("component");
const modelId = getFlag("model");
const templateId = getFlag("template");
const listMode = args.includes("--list");
const type = String(getFlag("type", "components")).toLowerCase();
const profile = String(getFlag("profile", "standard")).toLowerCase();
const query = String(getFlag("query", "") || "").toLowerCase();
const dest = getFlag("dest");
const dryRun = args.includes("--dry-run");
const allowUnverified = args.includes("--allow-unverified");
const tierFilter = String(getFlag("tier", "all")).toLowerCase();
const limit = parseInt(getFlag("limit", "10"), 10) || 10;

function fmtBytes(n) {
  if (!n) return "—";
  return n >= 1048576 ? `${(n / 1048576).toFixed(2)} MB` : `${(n / 1024).toFixed(1)} KB`;
}

function copyFileSafe(srcAbs, dstAbs, dry) {
  if (dry) return fs.statSync(srcAbs).size;
  fs.mkdirSync(path.dirname(dstAbs), { recursive: true });
  fs.copyFileSync(srcAbs, dstAbs);
  return fs.statSync(dstAbs).size;
}

function findCompanionAssets(codePath) {
  const dir = path.dirname(path.join(ROOT, codePath));
  const files = [path.join(ROOT, codePath)];
  if (!fs.existsSync(dir)) return files;
  const stem = path.basename(codePath, path.extname(codePath)).toLowerCase();
  for (const entry of fs.readdirSync(dir)) {
    const full = path.join(dir, entry);
    if (files.includes(full) || !fs.statSync(full).isFile()) continue;
    const ext = path.extname(entry).toLowerCase();
    const base = path.basename(entry, ext).toLowerCase();
    // Include paired stylesheets or local types file inside the same component folder only
    if (ext === ".css" || (ext === ".ts" && base.includes("type"))) {
      files.push(full);
    } else if (stem.includes("cursor") && base.includes("cursor")) {
      files.push(full);
    }
  }
  return files;
}

function loadComponents() {
  return JSON.parse(fs.readFileSync(path.join(ROOT, "components/catalog.json"), "utf8")).components || [];
}

function loadModels() {
  const prod = path.join(ROOT, "catalog/assets.json");
  if (fs.existsSync(prod)) {
    return JSON.parse(fs.readFileSync(prod, "utf8")).assets || [];
  }
  return [];
}

function loadVaultModels() {
  const vault = path.join(ROOT, "assets/3d/catalog/index.json");
  if (fs.existsSync(vault)) {
    return JSON.parse(fs.readFileSync(vault, "utf8"));
  }
  return [];
}

function loadTemplates() {
  return JSON.parse(fs.readFileSync(path.join(ROOT, "registry/templates.json"), "utf8"));
}

async function handleComponent(id) {
  const comps = loadComponents();
  const c = comps.find((x) => x.id === id || x.name.toLowerCase() === id.toLowerCase());
  if (!c) {
    console.error(`Component not found: ${id}`);
    console.error(`Search with: node scripts/fetch-resource.mjs --list --type components --query "${id}"`);
    process.exit(1);
  }
  const files = findCompanionAssets(c.codePath).filter((f) => fs.existsSync(f));
  let totalBytes = 0;

  console.log(`Component: ${c.name} [${c.id}]`);
  console.log(`  Category: ${c.category} | License: ${c.license} | Origin: ${c.origin}`);
  console.log(`  Source: ${c.sourceLibrary} (${c.sourceUrl})`);
  console.log(`  Dependencies to reuse/check: ${(c.dependencies || []).length ? c.dependencies.join(", ") : "none"}`);
  console.log(`  Files (${files.length}):`);

  for (const f of files) {
    const rel = path.relative(ROOT, f);
    if (dest) {
      const target = path.join(path.resolve(dest), path.basename(f));
      const sz = copyFileSafe(f, target, dryRun);
      totalBytes += sz;
      console.log(`    ${dryRun ? "[dry-run] " : ""}${rel} -> ${path.relative(ROOT, target)} (${fmtBytes(sz)})`);
    } else {
      const sz = fs.statSync(f).size;
      totalBytes += sz;
      console.log(`    ${rel} (${fmtBytes(sz)})`);
    }
  }
  console.log(`  Total payload: ${fmtBytes(totalBytes)}`);
}

async function handleModel(id) {
  if (!["lite", "standard", "ultra"].includes(profile)) {
    console.error(`Invalid profile "${profile}". Choose: lite, standard, ultra`);
    process.exit(1);
  }

  const prodModels = loadModels();
  let model = prodModels.find((m) => m.assetId === id);
  let selectedUrl = null;
  let localCandidate = null;
  let license = "";
  let attribution = "";
  let name = id;
  let category = "";
  let usedProfile = profile;

  if (model) {
    if (model.visualAuditStatus !== "verified" && !allowUnverified) {
      console.error(`Refusing to select unverified model "${id}" (visualAuditStatus: ${model.visualAuditStatus || "unknown"}). Pass --allow-unverified only for manual inspection.`);
      process.exit(1);
    }
    name = model.modelName;
    category = model.category;
    license = model.license;
    attribution = model.attributionRequirements;
    const pObj = model.profiles?.[profile] || model.profiles?.standard;
    usedProfile = model.profiles?.[profile] ? profile : "standard";
    localCandidate = pObj?.path ? path.join(ROOT, pObj.path) : path.join(ROOT, model.localGlbPath);
    selectedUrl = model.downloadUrl;
  } else {
    const vault = loadVaultModels();
    const vm = vault.find((m) => m.id === id);
    if (!vm) {
      console.error(`Model not found: ${id}`);
      console.error(`Search verified models with: node scripts/fetch-resource.mjs --list --type models --query "${id}"`);
      process.exit(1);
    }
    if (!allowUnverified && vm.vs !== "visually-verified") {
      console.error(`Refusing to auto-select unverified remote model "${id}". Only the 406 visually verified models in catalog/assets.json may be auto-selected.`);
      console.error(`Pass --allow-unverified only for manual inspection/audit.`);
      process.exit(1);
    }
    name = vm.n;
    category = vm.c;
    license = vm.l;
    attribution = `${vm.n} by ${vm.cr} (${vm.l})`;
    selectedUrl = vm.u;
    localCandidate = vm.lp ? path.join(ROOT, vm.lp) : null;
  }

  console.log(`3D Model: ${name} [${id}]`);
  console.log(`  Category: ${category} | Profile: ${usedProfile} | License: ${license}`);
  console.log(`  Attribution: ${attribution}`);

  if (!dest) {
    console.log(`  Local path: ${localCandidate && fs.existsSync(localCandidate) ? path.relative(ROOT, localCandidate) : "(not cached locally — pass --dest to stream single GLB)"}`);
    console.log(`  Direct URL: ${selectedUrl || "none"}`);
    return;
  }

  const outFile = path.join(path.resolve(dest), `${id}.glb`);
  if (localCandidate && fs.existsSync(localCandidate)) {
    const sz = copyFileSafe(localCandidate, outFile, dryRun);
    console.log(`  ${dryRun ? "[dry-run] " : ""}Copied single local GLB: ${path.relative(ROOT, outFile)} (${fmtBytes(sz)})`);
    return;
  }

  if (!selectedUrl) {
    console.error("  No local file or direct download URL available for this asset.");
    process.exit(1);
  }
  if (dryRun) {
    console.log(`  [dry-run] Would stream single GLB from ${selectedUrl} -> ${path.relative(ROOT, outFile)}`);
    return;
  }

  const res = await fetch(selectedUrl, { headers: { "User-Agent": "Gokulraj-Templates-FetchResource/1.0" } });
  if (!res.ok) throw new Error(`HTTP ${res.status} fetching ${selectedUrl}`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 12 || buf.toString("ascii", 0, 4) !== "glTF") {
    throw new Error(`Downloaded payload for ${id} is not a valid GLB binary.`);
  }
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, buf);
  console.log(`  Downloaded single GLB: ${path.relative(ROOT, outFile)} (${fmtBytes(buf.length)}) — zero unused models fetched.`);
}

async function handleTemplate(id) {
  const tpls = loadTemplates();
  const tpl = tpls.find((t) => t.id === id || t.name === id);
  if (!tpl) {
    console.error(`Template not found: ${id}`);
    console.error(`Search with: node scripts/fetch-resource.mjs --list --type templates --query "${id}"`);
    process.exit(1);
  }

  const entryFiles = Array.isArray(tpl.entryFiles) ? tpl.entryFiles : [];
  console.log(`Template: ${tpl.name} [${tpl.id}]`);
  console.log(`  Category: ${tpl.category} | License: ${tpl.license} (${tpl.licenseStatus})`);
  console.log(`  Source dir: ${tpl.path}`);
  if (tpl.sharedCorePath) {
    console.log(`  Shared engine core: ${tpl.sharedCorePath}`);
  }
  console.log(`  Stack / deps to inspect: ${(tpl.stack || []).join(", ")}`);
  console.log(`  Entry files only (${entryFiles.length}):`);

  let totalBytes = 0;
  for (const relEntry of entryFiles) {
    const srcAbs = path.join(ROOT, tpl.path, relEntry);
    if (!fs.existsSync(srcAbs)) {
      console.log(`    (missing) ${relEntry}`);
      continue;
    }
    if (dest) {
      const dstAbs = path.join(path.resolve(dest), relEntry);
      const sz = copyFileSafe(srcAbs, dstAbs, dryRun);
      totalBytes += sz;
      console.log(`    ${dryRun ? "[dry-run] " : ""}${relEntry} -> ${path.relative(ROOT, dstAbs)} (${fmtBytes(sz)})`);
    } else {
      const sz = fs.statSync(srcAbs).size;
      totalBytes += sz;
      console.log(`    ${path.join(tpl.path, relEntry)} (${fmtBytes(sz)})`);
    }
  }
  console.log(`  Total entry payload: ${fmtBytes(totalBytes)}`);
}

function handleList() {
  if (type === "models") {
    const models = loadModels().filter((m) => {
      if (!allowUnverified && m.visualAuditStatus !== "verified") return false;
      if (tierFilter !== "all" && (m.qualityTier || "").toLowerCase() !== tierFilter) return false;
      return !query || `${m.assetId} ${m.modelName} ${m.category} ${m.qualityTier || ""} ${(m.tags || []).join(" ")}`.toLowerCase().includes(query);
    });
    console.log(`Verified models matching "${query}" (tier=${tierFilter}, ${models.length} total, showing ${Math.min(limit, models.length)}):`);
    for (const m of models.slice(0, limit)) {
      const profs = Object.keys(m.profiles || {}).join("/");
      console.log(`  - ${m.assetId} | ${m.modelName} (${m.category}) [${m.license}] ${fmtBytes(m.fileSizeBytes)} profiles:${profs}`);
    }
  } else if (type === "templates") {
    const tpls = loadTemplates().filter((t) =>
      !query || `${t.id} ${t.name} ${t.category} ${t.description || ""} ${(t.stack || []).join(" ")}`.toLowerCase().includes(query)
    );
    console.log(`Templates matching "${query}" (${tpls.length} total, showing ${Math.min(limit, tpls.length)}):`);
    for (const t of tpls.slice(0, limit)) {
      console.log(`  - ${t.id} | ${t.category} [${t.licenseStatus}] (${(t.entryFiles || []).length} entry files)`);
    }
  } else {
    const comps = loadComponents().filter((c) =>
      !query || `${c.id} ${c.name} ${c.category} ${c.sourceLibrary}`.toLowerCase().includes(query)
    );
    console.log(`Components matching "${query}" (${comps.length} total, showing ${Math.min(limit, comps.length)}):`);
    for (const c of comps.slice(0, limit)) {
      console.log(`  - ${c.id} | ${c.name} (${c.category}) [${c.license}] deps:${(c.dependencies || []).join(",") || "none"}`);
    }
  }
}

async function main() {
  if (componentId) return handleComponent(String(componentId));
  if (modelId) return handleModel(String(modelId));
  if (templateId) return handleTemplate(String(templateId));
  if (listMode) return handleList();
  console.log("Usage:");
  console.log("  node scripts/fetch-resource.mjs --component <id> [--dest <dir>] [--dry-run]");
  console.log("  node scripts/fetch-resource.mjs --model <id> [--profile lite|standard|ultra] [--dest <dir>] [--dry-run]");
  console.log("  node scripts/fetch-resource.mjs --template <id> [--dest <dir>] [--dry-run]");
  console.log("  node scripts/fetch-resource.mjs --list --type components|models|templates [--query <text>] [--limit N]");
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
