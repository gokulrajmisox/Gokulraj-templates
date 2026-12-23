#!/usr/bin/env node
/**
 * Gokulraj Templates — Token-Efficient Registry Search CLI
 *
 * Usage:
 *   node scripts/search-registry.mjs --query "iphone"
 *   node scripts/search-registry.mjs --category 3d-experiences --limit 10
 *   node scripts/search-registry.mjs --stack r3f,gsap
 *   node scripts/search-registry.mjs --assets models-3d --query "drone"
 *   node scripts/search-registry.mjs --license permissive --limit 15
 *   node scripts/search-registry.mjs --info iphone-15-jsm
 */

import fs from "node:fs";
import path from "node:path";

const REGISTRY_DIR = path.resolve(process.cwd(), "registry");
const args = process.argv.slice(2);

function getFlag(name, fallback = null) {
  const idx = args.indexOf(`--${name}`);
  if (idx === -1) return fallback;
  return args[idx + 1] && !args[idx + 1].startsWith("--") ? args[idx + 1] : true;
}

const query = (getFlag("query", "") || "").toLowerCase();
const category = getFlag("category");
const stackFilter = getFlag("stack");
const assetCat = getFlag("assets");
const licenseFilter = getFlag("license");
const infoId = getFlag("info");
const limit = parseInt(getFlag("limit", "15"), 10) || 15;
const asJson = args.includes("--json");

if (infoId) {
  const templates = JSON.parse(fs.readFileSync(path.join(REGISTRY_DIR, "templates.json"), "utf8"));
  const tpl = templates.find((t) => t.id === infoId || t.name === infoId);
  if (!tpl) {
    console.error(`Template not found: ${infoId}`);
    process.exit(1);
  }
  const assets = JSON.parse(fs.readFileSync(path.join(REGISTRY_DIR, "assets.json"), "utf8"))
    .filter((a) => a.templateId === tpl.id);
  console.log(JSON.stringify({ ...tpl, assets: assets.slice(0, 25), totalAssetsLinked: assets.length }, null, 2));
  process.exit(0);
}

if (assetCat) {
  const assets = JSON.parse(fs.readFileSync(path.join(REGISTRY_DIR, "assets.json"), "utf8"));
  const matches = assets.filter((a) => {
    if (assetCat !== true && a.category !== assetCat) return false;
    if (query && !`${a.name} ${a.path} ${a.templateId}`.toLowerCase().includes(query)) return false;
    if (licenseFilter && a.licenseStatus !== licenseFilter && a.license.toLowerCase() !== licenseFilter.toLowerCase()) return false;
    return true;
  });
  const out = matches.slice(0, limit);
  if (asJson) {
    console.log(JSON.stringify({ total: matches.length, shown: out.length, results: out }, null, 2));
  } else {
    console.log(`Found ${matches.length} asset(s) (showing ${out.length}):\n`);
    for (const a of out) {
      console.log(`- [${a.category}] ${a.name} (${(a.sizeBytes / 1024).toFixed(1)} KB) | lic: ${a.license} | ${a.path}`);
    }
  }
  process.exit(0);
}

const templates = JSON.parse(fs.readFileSync(path.join(REGISTRY_DIR, "templates.json"), "utf8"));
const requiredStacks = stackFilter
  ? stackFilter.toLowerCase().split(",").map((s) => s.trim()).filter(Boolean)
  : [];

const matches = templates.filter((t) => {
  if (category && t.category !== category && !t.secondaryCategories.includes(category)) return false;
  if (licenseFilter && t.licenseStatus !== licenseFilter && t.license.toLowerCase() !== licenseFilter.toLowerCase()) return false;
  if (requiredStacks.length > 0) {
    const stackLower = t.stack.map((s) => s.toLowerCase());
    if (!requiredStacks.every((rs) => stackLower.some((s) => s.includes(rs)))) return false;
  }
  if (query) {
    const hay = `${t.id} ${t.name} ${t.description} ${t.stack.join(" ")} ${t.category}`.toLowerCase();
    if (!hay.includes(query)) return false;
  }
  return true;
});

const out = matches.slice(0, limit).map((t) => ({
  id: t.id,
  category: t.category,
  stack: t.stack,
  assets3d: t.assetCounts["models-3d"] + t.assetCounts["hdr-environments"],
  license: t.license,
  path: t.path,
  entryFiles: t.entryFiles,
  description: t.description,
}));

if (asJson) {
  console.log(JSON.stringify({ total: matches.length, shown: out.length, results: out }, null, 2));
} else {
  console.log(`Found ${matches.length} template(s) (showing ${out.length}):\n`);
  for (const t of out) {
    console.log(`- ${t.id} [${t.category}] (${t.stack.join(", ") || "HTML"}) | 3D:${t.assets3d} | lic:${t.license}`);
    console.log(`  path: ${t.path}`);
    console.log(`  desc: ${t.description}`);
  }
}
