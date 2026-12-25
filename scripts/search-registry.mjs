#!/usr/bin/env node
/**
 * Gokulraj Templates — Token-Efficient Unified Search CLI
 *
 * Searches:
 *   1. Templates registry (default)
 *   2. Local template assets (--assets <category>)
 *   3. Interactive UI Component Arsenal (--arsenal)
 *   4. 3,007+ 3D Asset Vault (--vault)
 *
 * Usage:
 *   node scripts/search-registry.mjs --query "iphone"
 *   node scripts/search-registry.mjs --arsenal --category cursors
 *   node scripts/search-registry.mjs --arsenal --query "magnetic"
 *   node scripts/search-registry.mjs --vault --category automotive --license CC0-1.0 --limit 10
 *   node scripts/search-registry.mjs --vault --animated --limit 10
 *   node scripts/search-registry.mjs --info iphone-15-jsm
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(process.cwd());
const REGISTRY_DIR = path.join(ROOT, "registry");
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
const animatedOnly = args.includes("--animated");
const searchVault = args.includes("--vault");
const searchArsenal = args.includes("--arsenal");
const limit = parseInt(getFlag("limit", "15"), 10) || 15;
const asJson = args.includes("--json");

if (searchArsenal) {
  const catalogPath = path.join(ROOT, "components/catalog.json");
  const data = JSON.parse(fs.readFileSync(catalogPath, "utf8"));
  let results = data.components || [];
  if (category) results = results.filter((c) => c.category === category);
  if (licenseFilter) results = results.filter((c) => c.license.toLowerCase().includes(String(licenseFilter).toLowerCase()));
  if (query) {
    results = results.filter((c) =>
      `${c.id} ${c.name} ${c.category} ${c.sourceLibrary} ${c.accessibility}`.toLowerCase().includes(query)
    );
  }
  const sliced = results.slice(0, limit);
  if (asJson) {
    console.log(JSON.stringify({ total: results.length, shown: sliced.length, results: sliced }, null, 2));
  } else {
    console.log(`Found ${results.length} UI Arsenal component(s) (showing ${sliced.length}):\n`);
    for (const c of sliced) {
      console.log(`- ${c.name} (${c.category}) [${c.license} / ${c.origin}]`);
      console.log(`  code: ${c.codePath} | source: ${c.sourceLibrary}`);
    }
  }
  process.exit(0);
}

if (searchVault) {
  const indexPath = path.join(ROOT, "assets/3d/catalog/index.json");
  const models = JSON.parse(fs.readFileSync(indexPath, "utf8"));
  let results = models;
  if (category) results = results.filter((m) => m.c === category);
  if (licenseFilter) results = results.filter((m) => m.l.toLowerCase().includes(String(licenseFilter).toLowerCase()) || m.ls === licenseFilter);
  if (animatedOnly) results = results.filter((m) => m.a === 1);
  if (query) {
    results = results.filter((m) =>
      `${m.id} ${m.n} ${m.c} ${m.s} ${m.cr} ${(m.tg || []).join(" ")}`.toLowerCase().includes(query)
    );
  }
  const sliced = results.slice(0, limit);
  if (asJson) {
    console.log(JSON.stringify({ total: results.length, shown: sliced.length, results: sliced }, null, 2));
  } else {
    console.log(`Found ${results.length} 3D Asset Vault model(s) (showing ${sliced.length}):\n`);
    for (const m of sliced) {
      const sz = m.sz ? `${(m.sz / 1048576).toFixed(2)} MB` : "—";
      console.log(`- ${m.n} [${m.id}] (${m.c} | ${m.f} | ${m.l} | ${sz})`);
      console.log(`  creator: ${m.cr} | url: ${m.u || m.lp}`);
    }
  }
  process.exit(0);
}

if (infoId) {
  const templates = JSON.parse(fs.readFileSync(path.join(REGISTRY_DIR, "templates.json"), "utf8"));
  const tpl = templates.find((t) => t.id === infoId || t.name === infoId);
  if (!tpl) {
    console.error(`Template not found: ${infoId}`);
    process.exit(1);
  }
  const assets = JSON.parse(fs.readFileSync(path.join(REGISTRY_DIR, "assets.json"), "utf8"));
  const linkedAssets = assets.filter((a) => a.templateId === tpl.id);
  const out = { ...tpl, linkedAssets: linkedAssets.map((a) => ({ category: a.category, path: a.path, sizeBytes: a.sizeBytes })) };
  console.log(JSON.stringify(out, null, 2));
  process.exit(0);
}

if (assetCat) {
  const assets = JSON.parse(fs.readFileSync(path.join(REGISTRY_DIR, "assets.json"), "utf8"));
  let results = assets.filter((a) => assetCat === true || a.category === assetCat);
  if (query) {
    results = results.filter(
      (a) => a.name.toLowerCase().includes(query) || a.path.toLowerCase().includes(query) || a.templateId.toLowerCase().includes(query)
    );
  }
  if (licenseFilter) results = results.filter((a) => a.licenseStatus === licenseFilter || a.license === licenseFilter);
  const sliced = results.slice(0, limit);
  if (asJson) {
    console.log(JSON.stringify({ total: results.length, shown: sliced.length, results: sliced }, null, 2));
  } else {
    console.log(`Found ${results.length} asset(s) (showing ${sliced.length}):\n`);
    for (const a of sliced) {
      const kb = (a.sizeBytes / 1024).toFixed(1);
      console.log(`- [${a.category}] ${a.path} (${kb} KB, ${a.licenseStatus})`);
    }
  }
  process.exit(0);
}

const templates = JSON.parse(fs.readFileSync(path.join(REGISTRY_DIR, "templates-index.json"), "utf8"));
let results = templates;

if (category) {
  results = results.filter((t) => {
    const primary = t.cat || t.category;
    const sec = t.sec || t.secondaryCategories || [];
    return primary === category || sec.includes(category);
  });
}
if (licenseFilter) {
  const lf = String(licenseFilter).toLowerCase();
  results = results.filter((t) => {
    const ls = (t.licStatus || t.licenseStatus || "").toLowerCase();
    const l = (t.lic || t.license || "").toLowerCase();
    return ls === lf || l === lf;
  });
}
if (stackFilter) {
  const tokens = String(stackFilter).toLowerCase().split(",").map((s) => s.trim()).filter(Boolean);
  results = results.filter((t) => {
    const hay = [...(t.stack || []), ...(t.animationLibs || []), ...(t.threeDLibs || [])].join(" ").toLowerCase();
    return tokens.every((tok) => hay.includes(tok));
  });
}
if (query) {
  results = results.filter((t) => {
    const cat = t.cat || t.category || "";
    const sec = (t.sec || t.secondaryCategories || []).join(" ");
    const desc = t.desc || t.description || "";
    const hay = `${t.id} ${t.name || ""} ${cat} ${sec} ${desc} ${(t.stack || []).join(" ")}`.toLowerCase();
    return hay.includes(query);
  });
}

const sliced = results.slice(0, limit);
if (asJson) {
  console.log(JSON.stringify({ total: results.length, shown: sliced.length, results: sliced }, null, 2));
} else {
  console.log(`Found ${results.length} template(s) (showing ${sliced.length}):\n`);
  for (const t of sliced) {
    const cat = t.cat || t.category || "uncategorized";
    const lic = t.licStatus || t.licenseStatus || t.lic || t.license || "unknown";
    const desc = t.desc || t.description || "";
    const libs = [...(t.stack || [])].slice(0, 4).join(", ");
    const flags = [t.has3D ? "3D" : null, (t.hasAnim || t.hasAnimation) ? "Anim" : null].filter(Boolean).join("+");
    console.log(`- ${t.id} [${cat}] (${libs})${flags ? " {" + flags + "}" : ""} — ${lic}`);
    console.log(`  ${t.path}${desc ? ` | ${desc}` : ""}`);
  }
}
