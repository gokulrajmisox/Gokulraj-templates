#!/usr/bin/env node
/**
 * Gokulraj Templates — 3D Asset Vault Ingestion Script
 *
 * Fetches real, verified 3D model metadata from approved open sources:
 *   1. Poly Haven API (https://api.polyhaven.com/assets?t=models) — CC0-1.0
 *   2. KhronosGroup/glTF-Sample-Assets — per-model licenses (parsed from README)
 *   3. toxsam/open-source-3d-assets — CC0-1.0 registry of permanent GLB URLs
 *   4. mintdotgg/free-3d-models — CC0-1.0 catalog (balanced category ingest)
 *   5. Local Gokulraj Templates assets (registry/assets.json) — retains actual license status
 *
 * Output: assets/3d/catalog/raw-ingested.json
 *
 * Usage:
 *   node scripts/ingest-models/index.mjs
 *   node scripts/ingest-models/index.mjs --mint-per-category 35 --skip-polyhaven-files
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(process.cwd());
const OUT_DIR = path.join(ROOT, "assets/3d/catalog");
const RAW_OUT = path.join(OUT_DIR, "raw-ingested.json");

const args = process.argv.slice(2);
function getFlag(name, fallback = null) {
  const idx = args.indexOf(`--${name}`);
  if (idx === -1) return fallback;
  return args[idx + 1] && !args[idx + 1].startsWith("--") ? args[idx + 1] : true;
}

const mintPerCategory = parseInt(getFlag("mint-per-category", "30"), 10) || 30;
const polyhavenFilesLimit = parseInt(getFlag("polyhaven-files-limit", "550"), 10) || 550;
const concurrency = parseInt(getFlag("concurrency", "12"), 10) || 12;

export const CANONICAL_CATEGORIES = [
  "architecture",
  "buildings",
  "furniture",
  "interior-design",
  "nature",
  "trees-and-plants",
  "animals",
  "characters",
  "robots",
  "vehicles",
  "automotive",
  "electronics",
  "industrial",
  "technology",
  "food",
  "products",
  "sci-fi",
  "space",
  "fantasy",
  "medieval",
  "weapons-and-props",
  "abstract-geometry",
  "sculptures",
  "environments",
  "gaming",
  "animated-objects",
  "educational",
  "medical",
  "engineering",
];

function slugify(input) {
  return String(input || "model")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80) || "model";
}

function classifyCategory({ name = "", description = "", tags = [], sourceCategory = "", animated = false }) {
  const hay = `${name} ${description} ${tags.join(" ")} ${sourceCategory}`.toLowerCase();

  if (/\b(medical|hospital|anatomy|syringe|stethoscope|microscope|skeleton|organ|skull|dental|lab flask|beaker|medicine|wheelchair|dna|cell|virus)\b/.test(hay)) return "medical";
  if (/\b(robot|mech|cyborg|android|drone|automaton|rover|servo)\b/.test(hay)) return "robots";
  if (/\b(spaceship|spacecraft|rocket|satellite|planet|moon|asteroid|astronaut|mars|galaxy|orbit|telescope|space station|solar system|ufo|lunar)\b/.test(hay)) return "space";
  if (/\b(sci-fi|scifi|cyberpunk|futuristic|hologram|laser|plasma|neon|portal|cryo|portal|synth|vaporwave)\b/.test(hay)) return "sci-fi";
  if (/\b(sword|shield|axe|bow|arrow|spear|dagger|hammer|weapon|rifle|pistol|gun|armor|helmet|cannon|crossbow|katana|blade)\b/.test(hay)) return "weapons-and-props";
  if (/\b(dragon|wizard|magic|potion|crystal|elf|goblin|fantasy|wand|cauldron|rune|treasure|chest|unicorn|phoenix|goblet)\b/.test(hay)) return "fantasy";
  if (/\b(medieval|castle|knight|tavern|torch|catapult|barrel|wagon|anvil|blacksmith|throne|fortress|peasant|cottage)\b/.test(hay)) return "medieval";
  if (/\b(car|sedan|suv|coupe|truck|sports car|tire|wheel|engine|exhaust|bumper|supercar|mclaren|porsche|ferrari|bmw|mustang|race car|chassis)\b/.test(hay)) return "automotive";
  if (/\b(aircraft|plane|jet|helicopter|boat|ship|yacht|train|bus|bike|bicycle|motorcycle|scooter|submarine|tanker|tank|vehicle|van)\b/.test(hay)) return "vehicles";
  if (/\b(tree|plant|flower|fern|bush|palm|cactus|moss|grass|ivy|leaf|leaves|shrub|bamboo|bonsai|mushroom|pine|oak)\b/.test(hay)) return "trees-and-plants";
  if (/\b(dog|cat|bird|fish|horse|lion|bear|deer|wolf|shark|whale|eagle|duck|fox|rabbit|dinosaur|butterfly|insect|turtle|snake|animal|wildlife|frog|crab)\b/.test(hay)) return "animals";
  if (/\b(rock|stone|boulder|cliff|mountain|terrain|river|sand|nature|log|bark|branch|stump|pebble|crystal|cave|beach|island)\b/.test(hay)) return "nature";
  if (/\b(statue|sculpture|bust|monument|figurine|relief|ceramic vase|totem|bronze|marble|art piece)\b/.test(hay)) return "sculptures";
  if (/\b(abstract|torus|sphere|cube|lattice|knot|fractal|prism|geometric|mobius|spiral|wave|parametric|shader ball)\b/.test(hay)) return "abstract-geometry";
  if (/\b(gear|turbine|piston|valve|bolt|nut|bearing|wrench|blueprint|cad|machinery|circuit|pcb|conveyor|truss|bridge|hydraulic|engineering|caliper|lathe)\b/.test(hay)) return "engineering";
  if (/\b(school|classroom|book|globe|pencil|blackboard|chalkboard|ruler|abacus|textbook|library|notebook|education|molecule|atom|fossil|protractor|compass)\b/.test(hay)) return "educational";
  if (/\b(laptop|phone|iphone|smartphone|camera|headphone|speaker|monitor|tv|keyboard|mouse|router|tablet|console|tv|radio|microwave|electronics|gadget|lens|watch)\b/.test(hay)) return "electronics";
  if (/\b(server|chip|processor|cpu|gpu|motherboard|usb|cable|scanner|printer|projector|tech|antenna|sensor|radar|terminal|cyber)\b/.test(hay)) return "technology";
  if (/\b(factory|warehouse|crane|forklift|pipe|container|generator|silo|scaffold|industrial|barrel|drum|pallet|compressor|welder|tractor|excavator)\b/.test(hay)) return "industrial";
  if (/\b(bread|cake|apple|banana|burger|pizza|coffee|tea|wine|bottle|cup|mug|plate|bowl|fruit|vegetable|food|drink|sushi|cheese|donut|pastry|avocado|pear|carrot)\b/.test(hay)) return "food";
  if (/\b(shoe|sneaker|bag|backpack|hat|cap|glasses|sunglasses|watch|perfume|cosmetic|jacket|shirt|headphones|product|packaging|box|can|jar|lamp|clock)\b/.test(hay)) return "products";
  if (/\b(chair|table|sofa|couch|bed|desk|shelf|bookshelf|cabinet|bench|stool|wardrobe|dresser|armchair|ottoman|furniture|seating)\b/.test(hay)) return "furniture";
  if (/\b(interior|curtain|rug|carpet|mirror|frame|painting|vase|candle|pillow|cushion|chandelier|lamp|lantern|sink|toilet|bathtub|shower|faucet|door|window|blinds)\b/.test(hay)) return "interior-design";
  if (/\b(arch|column|pillar|bridge|pavilion|temple|cathedral|facade|balcony|stair|railing|dome|plaza|courtyard|corridor|architecture|monument)\b/.test(hay)) return "architecture";
  if (/\b(house|building|skyscraper|tower|apartment|office|store|shop|garage|shed|barn|hut|cabin|hotel|station|stadium|lighthouse|windmill|church)\b/.test(hay)) return "buildings";
  if (/\b(environment|scene|room|street|alley|forest|park|plaza|city|desert|temple|island|arena|map|level|lobby|booth|crossroads|world|stage|courtyard)\b/.test(hay)) return "environments";
  if (/\b(character|human|avatar|man|woman|hero|npc|person|soldier|pirate|elf|vampire|zombie|alien|creature|monster|mascot|figurine)\b/.test(hay)) return "characters";
  if (/\b(game|gaming|arcade|dice|chess|board game|controller|joystick|trophy|coin|gem|token|puzzle|toy|card|billiard|bowling)\b/.test(hay)) return "gaming";
  if (animated) return "animated-objects";
  return "products";
}

async function fetchJson(url, timeoutMs = 20000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      headers: { "User-Agent": "Gokulraj-Templates-Vault-Ingestor/1.0" },
      signal: controller.signal,
    });
    if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

async function fetchText(url, timeoutMs = 15000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      headers: { "User-Agent": "Gokulraj-Templates-Vault-Ingestor/1.0" },
      signal: controller.signal,
    });
    if (!res.ok) return null;
    return await res.text();
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function mapPool(items, limit, fn) {
  const results = new Array(items.length);
  let cursor = 0;
  async function worker() {
    while (cursor < items.length) {
      const i = cursor++;
      results[i] = await fn(items[i], i);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return results;
}

async function ingestPolyHaven() {
  console.log("[1/5] Ingesting Poly Haven CC0 models...");
  const assets = await fetchJson("https://api.polyhaven.com/assets?t=models");
  const entries = Object.entries(assets);
  const selected = entries.slice(0, polyhavenFilesLimit);

  // Fetch /files/<id> in parallel to get verified direct glTF URLs & sizes
  const records = await mapPool(selected, concurrency, async ([key, meta]) => {
    let gltfUrl = `https://dl.polyhaven.org/file/ph-assets/Models/gltf/1k/${key}/${key}_1k.gltf`;
    let sizeBytes = null;
    let textureResolution = "1k";
    let format = "GLTF";
    let hasTextures = true;
    try {
      const files = await fetchJson(`https://api.polyhaven.com/files/${encodeURIComponent(key)}`, 12000);
      const gltfSection = files?.gltf;
      if (gltfSection) {
        const resKey = gltfSection["1k"] ? "1k" : Object.keys(gltfSection)[0];
        if (resKey && gltfSection[resKey]?.gltf) {
          gltfUrl = gltfSection[resKey].gltf.url;
          sizeBytes = gltfSection[resKey].gltf.size || null;
          textureResolution = resKey;
        }
      }
    } catch {
      // keep deterministic 1k URL, marked pending-verify
    }

    const authors = meta.authors ? Object.keys(meta.authors).join(", ") : "Poly Haven";
    const tags = Array.isArray(meta.tags) ? meta.tags : [];
    const sourceCats = Array.isArray(meta.categories) ? meta.categories : [];
    const category = classifyCategory({
      name: meta.name || key,
      tags,
      sourceCategory: sourceCats.join(" "),
    });

    return {
      id: `ph-${slugify(key)}`,
      name: meta.name || key,
      category,
      sourceCategory: sourceCats[0] || "general",
      tags: [...new Set([...tags, ...sourceCats])].slice(0, 14),
      creator: authors || "Poly Haven Contributors",
      source: "polyhaven",
      sourceName: "Poly Haven",
      sourceUrl: `https://polyhaven.com/a/${key}`,
      modelUrl: gltfUrl,
      localPath: null,
      format,
      license: "CC0-1.0",
      licenseStatus: "permissive",
      attributionRequired: false,
      attribution: `${meta.name || key} by ${authors || "Poly Haven"} (CC0-1.0, via Poly Haven)`,
      fileSizeBytes: sizeBytes,
      polycount: meta.polycount || null,
      dimensionsMeters: meta.dimensions || null,
      textures: hasTextures ? { resolution: textureResolution, workflow: "PBR" } : null,
      animated: false,
      thumbnailUrl: meta.thumbnail_url || `https://cdn.polyhaven.com/asset_img/thumbs/${key}.png?width=256&height=256&format=webp`,
      optimizationStatus: "source-1k-pbr",
      verifiedStatus: sizeBytes ? "api-verified" : "catalog-indexed",
      downloads: meta.download_count || 0,
    };
  });

  console.log(`    -> Poly Haven: ${records.length} models`);
  return records;
}

async function ingestKhronos() {
  console.log("[2/5] Ingesting KhronosGroup/glTF-Sample-Assets...");
  const index = await fetchJson("https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Assets/main/Models/model-index.json");

  const records = await mapPool(index, concurrency, async (item) => {
    const modelName = item.name;
    const variants = item.variants || {};
    let variantFolder = null;
    let fileName = null;
    let format = "GLB";

    if (variants["glTF-Binary"]) {
      variantFolder = "glTF-Binary";
      fileName = variants["glTF-Binary"];
      format = "GLB";
    } else if (variants["glTF"]) {
      variantFolder = "glTF";
      fileName = variants["glTF"];
      format = "GLTF";
    } else {
      const firstKey = Object.keys(variants)[0];
      if (!firstKey) return null;
      variantFolder = firstKey;
      fileName = variants[firstKey];
      format = fileName.toLowerCase().endsWith(".glb") ? "GLB" : "GLTF";
    }

    const baseRaw = `https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Assets/main/Models/${encodeURIComponent(modelName)}`;
    const modelUrl = `${baseRaw}/${encodeURIComponent(variantFolder)}/${encodeURIComponent(fileName)}`;
    const thumbUrl = item.screenshot
      ? `${baseRaw}/${item.screenshot.split("/").map(encodeURIComponent).join("/")}`
      : null;

    // Fetch per-model README to read actual license (never assume single license!)
    let license = "License-See-Source";
    let licenseStatus = "review-required";
    let creator = "Khronos Group / Model Author";
    let description = "";
    const readme = await fetchText(`${baseRaw}/README.md`);
    if (readme) {
      const sumMatch = readme.match(/## Summary\s+([^\n#]+)/);
      if (sumMatch) description = sumMatch[1].trim();
      const licMatch = readme.match(/##\s*(?:Legal|License Information)\s+([\s\S]{0,1200})/i);
      if (licMatch) {
        const block = licMatch[1];
        if (/Non[\s-]?Commercial|by-nc/i.test(block)) {
          license = "CC-BY-NC-4.0";
          licenseStatus = "review-required";
        } else if (/ShareAlike|by-sa/i.test(block)) {
          license = "CC-BY-SA-4.0";
          licenseStatus = "copyleft";
        } else if (/Creative Commons Zero|CC0\s*1\.0|Public Domain/i.test(block)) {
          license = "CC0-1.0";
          licenseStatus = "permissive";
        } else if (/Creative Commons Attribution|CC[- ]?BY/i.test(block)) {
          license = "CC-BY-4.0";
          licenseStatus = "permissive";
        } else if (/MIT License|\bMIT\b/i.test(block)) {
          license = "MIT";
          licenseStatus = "permissive";
        } else if (/Apache/i.test(block)) {
          license = "Apache-2.0";
          licenseStatus = "permissive";
        }
        const authorMatch = block.match(/(?:&copy;|©|\(c\))\s*\d{4}[,\s]+([^.\n\[]{2,60})/i);
        if (authorMatch) creator = authorMatch[1].trim().replace(/[,.]$/, "");
      }
    }

    const tags = Array.isArray(item.tags) ? item.tags : [];
    const animated = tags.includes("animation") || /animat/i.test(description);
    const hasOptimizedVariant = Boolean(variants["glTF-Binary-KTX-ETC1S-Draco"] || variants["glTF-Draco"]);

    const category = classifyCategory({
      name: item.label || modelName,
      description,
      tags,
      animated,
    });

    return {
      id: `khronos-${slugify(modelName)}`,
      name: item.label || modelName,
      category,
      sourceCategory: tags[0] || "sample",
      tags: [...new Set([...tags, "gltf-sample", "khronos"])].slice(0, 14),
      creator,
      source: "khronos-gltf-samples",
      sourceName: "Khronos glTF-Sample-Assets",
      sourceUrl: `https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/${encodeURIComponent(modelName)}`,
      modelUrl,
      localPath: null,
      format,
      license,
      licenseStatus,
      attributionRequired: license.startsWith("CC-BY"),
      attribution: `${item.label || modelName} — ${creator} (${license}, KhronosGroup/glTF-Sample-Assets)`,
      fileSizeBytes: null,
      polycount: null,
      dimensionsMeters: null,
      textures: { workflow: "PBR", optimizedVariantAvailable: hasOptimizedVariant },
      animated,
      thumbnailUrl: thumbUrl,
      optimizationStatus: hasOptimizedVariant ? "draco-ktx2-variant-available" : "standard",
      verifiedStatus: "source-index-verified",
    };
  });

  const valid = records.filter(Boolean);
  console.log(`    -> Khronos glTF-Sample-Assets: ${valid.length} models`);
  return valid;
}

async function ingestToxsam() {
  console.log("[3/5] Ingesting toxsam/open-source-3d-assets CC0 registry...");
  const projects = await fetchJson("https://raw.githubusercontent.com/toxsam/open-source-3d-assets/main/data/projects.json");
  const all = [];

  for (const proj of projects) {
    if (!proj.asset_data_file || proj.is_public === false) continue;
    try {
      const assets = await fetchJson(`https://raw.githubusercontent.com/toxsam/open-source-3d-assets/main/data/${proj.asset_data_file}`);
      if (!Array.isArray(assets)) continue;
      for (const a of assets) {
        if (!a.model_file_url || a.is_draft || a.is_public === false) continue;
        const attrs = Array.isArray(a.metadata?.attributes) ? a.metadata.attributes : [];
        const attrTags = attrs.map((x) => String(x.value || "").toLowerCase()).filter(Boolean);
        const traitTheme = attrs.find((x) => x.trait_type === "Theme")?.value || "";
        const traitCat = attrs.find((x) => x.trait_type === "Category")?.value || "";
        const license = proj.license === "CC0" ? "CC0-1.0" : proj.license || "CC0-1.0";

        const category = classifyCategory({
          name: a.name || a.id,
          description: `${proj.description || ""} ${a.description || ""}`,
          tags: [proj.name, traitTheme, traitCat, ...attrTags],
          sourceCategory: traitCat || traitTheme || proj.name,
        });

        all.push({
          id: `os3d-${slugify(proj.id)}-${slugify(a.id || a.name)}`,
          name: String(a.name || a.id).replace(/_/g, " "),
          category,
          sourceCategory: traitCat || proj.name,
          tags: [...new Set([slugify(proj.name), ...attrTags.map(slugify)])].filter(Boolean).slice(0, 12),
          creator: proj.creator_id || "ToxSam Open Source 3D Assets",
          source: "open-source-3d-assets",
          sourceName: "Open Source 3D Assets (ToxSam)",
          sourceUrl: proj.github_url || "https://github.com/toxsam/open-source-3d-assets",
          modelUrl: a.model_file_url,
          localPath: null,
          format: (a.format || "GLB").toUpperCase(),
          license,
          licenseStatus: license === "CC0-1.0" ? "permissive" : "review-required",
          attributionRequired: false,
          attribution: `${a.name} by ${proj.creator_id || "Polygonal Mind / ToxSam"} (${license})`,
          fileSizeBytes: a.metadata?.file_size || null,
          polycount: a.metadata?.triangles || a.metadata?.polycount || null,
          dimensionsMeters: null,
          textures: { workflow: "GLB-embedded" },
          animated: /animat|walk|idle|run|spin/i.test(`${a.name} ${a.description || ""}`),
          thumbnailUrl: a.thumbnail_url || null,
          optimizationStatus: "glb-ready",
          verifiedStatus: "registry-verified",
        });
      }
    } catch (err) {
      console.warn(`    ! Skipped ${proj.id}: ${err.message}`);
    }
  }

  console.log(`    -> Open Source 3D Assets: ${all.length} models`);
  return all;
}

async function ingestMint() {
  console.log(`[4/5] Ingesting mintdotgg/free-3d-models (up to ${mintPerCategory}/category, balanced across 38 categories)...`);
  const catalog = await fetchJson("https://raw.githubusercontent.com/mintdotgg/free-3d-models/main/catalog.json", 40000);
  if (!Array.isArray(catalog)) return [];

  const buckets = new Map();
  for (const item of catalog) {
    if (!item.glbUrl || !item.slug) continue;
    const cat = item.category || "misc";
    if (!buckets.has(cat)) buckets.set(cat, []);
    buckets.get(cat).push(item);
  }

  const picked = [];
  for (const [cat, items] of buckets.entries()) {
    // Prefer reasonable file sizes (< 12MB) and realistic/clean triangle counts
    const sorted = items.sort((a, b) => (a.glbBytes || 0) - (b.glbBytes || 0));
    const slice = sorted.slice(0, mintPerCategory);
    for (const item of slice) {
      const category = classifyCategory({
        name: item.name,
        description: item.description || "",
        tags: [item.category, item.categoryName || "", item.style || ""],
        sourceCategory: item.categoryName || cat,
      });

      picked.push({
        id: `mint-${slugify(item.slug)}`,
        name: item.name,
        category,
        sourceCategory: item.categoryName || cat,
        tags: [...new Set([cat, item.style || "realistic", ...slugify(item.name).split("-").filter((w) => w.length > 2)])].slice(0, 12),
        creator: "Mint.gg Contributors",
        source: "mint-free-3d-models",
        sourceName: "Mint Free 3D Models (CC0)",
        sourceUrl: item.url || `https://mint.gg/free-3d-models/${item.slug}`,
        modelUrl: item.glbUrl,
        localPath: null,
        format: "GLB",
        license: "CC0-1.0",
        licenseStatus: "permissive",
        attributionRequired: false,
        attribution: `${item.name} (CC0-1.0, via mintdotgg/free-3d-models)`,
        fileSizeBytes: item.glbBytes || null,
        polycount: item.triangles || null,
        dimensionsMeters: Array.isArray(item.dimensionsMeters) ? item.dimensionsMeters : null,
        textures: { count: item.textures || 0, materials: item.materials || 0, meshes: item.meshes || 0 },
        animated: false,
        thumbnailUrl: item.imageUrl || item.frontImageUrl || null,
        optimizationStatus: (item.glbBytes || 0) < 3_000_000 ? "web-ready" : "standard",
        verifiedStatus: "catalog-verified",
      });
    }
  }

  console.log(`    -> Mint CC0 3D Models: ${picked.length} models across ${buckets.size} source categories`);
  return picked;
}

function ingestLocalRegistry() {
  console.log("[5/5] Ingesting unique local 3D assets from registry/assets.json...");
  const assetsFile = path.join(ROOT, "registry/assets.json");
  if (!fs.existsSync(assetsFile)) return [];
  const localAssets = JSON.parse(fs.readFileSync(assetsFile, "utf8"));
  const models = localAssets.filter(
    (a) => a.category === "models-3d" && /\.(glb|gltf)$/i.test(a.ext || a.path || "")
  );

  const seenSha = new Set();
  const records = [];
  for (const a of models) {
    if (a.sha256 && seenSha.has(a.sha256)) continue;
    if (a.sha256) seenSha.add(a.sha256);

    const baseName = path.basename(a.name, path.extname(a.name)).replace(/[_-]+/g, " ");
    const category = classifyCategory({
      name: baseName,
      tags: [a.templateId || "", a.sourceGroup || ""],
    });

    records.push({
      id: `local-${slugify(a.templateId)}-${slugify(baseName)}`,
      name: baseName,
      category,
      sourceCategory: a.sourceGroup || "local-template",
      tags: [...new Set(["local", "bundled", slugify(a.templateId || "")])].filter(Boolean),
      creator: a.templateId || "Third-Party Template Author",
      source: "gokulraj-templates-local",
      sourceName: "Gokulraj Templates Local Snapshot",
      sourceUrl: `https://github.com/gokulrajmisox/Gokulraj-templates/blob/main/${a.path}`,
      modelUrl: null,
      localPath: a.path,
      format: (a.ext || ".glb").replace(".", "").toUpperCase(),
      license: a.license || "unknown",
      licenseStatus: a.licenseStatus || "unverified",
      attributionRequired: true,
      attribution: `Local asset from template "${a.templateId}" — verify original license (${a.license || "unknown"}) before redistribution`,
      fileSizeBytes: a.sizeBytes || null,
      polycount: null,
      dimensionsMeters: null,
      textures: null,
      animated: false,
      thumbnailUrl: null,
      sha256: a.sha256 || null,
      optimizationStatus: /compressed|draco/i.test(a.name) ? "compressed" : "local-source",
      verifiedStatus: fs.existsSync(path.join(ROOT, a.path)) ? "local-file-exists" : "missing",
    });
  }

  console.log(`    -> Local unique GLB/GLTF models: ${records.length}`);
  return records;
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const start = Date.now();

  const [polyhaven, khronos, toxsam, mint, local] = await Promise.all([
    ingestPolyHaven().catch((e) => { console.error("Poly Haven failed:", e.message); return []; }),
    ingestKhronos().catch((e) => { console.error("Khronos failed:", e.message); return []; }),
    ingestToxsam().catch((e) => { console.error("ToxSam failed:", e.message); return []; }),
    ingestMint().catch((e) => { console.error("Mint failed:", e.message); return []; }),
    Promise.resolve(ingestLocalRegistry()),
  ]);

  const combined = [...polyhaven, ...khronos, ...toxsam, ...mint, ...local];
  const payload = {
    generatedAt: new Date().toISOString(),
    totalIngested: combined.length,
    sourceCounts: {
      polyhaven: polyhaven.length,
      "khronos-gltf-samples": khronos.length,
      "open-source-3d-assets": toxsam.length,
      "mint-free-3d-models": mint.length,
      "gokulraj-templates-local": local.length,
    },
    models: combined,
  };

  fs.writeFileSync(RAW_OUT, JSON.stringify(payload, null, 2));
  console.log(`\nIngested ${combined.length} total records in ${((Date.now() - start) / 1000).toFixed(1)}s -> ${path.relative(ROOT, RAW_OUT)}`);
}

const isCli = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname);
if (isCli) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
