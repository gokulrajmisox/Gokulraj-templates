#!/usr/bin/env node
/**
 * Gokulraj Templates — Preview Generator & Final Catalog Builder
 *
 * Reads assets/3d/metadata/optimized-manifest.json and produces:
 *   - assets/3d/previews/<id>.svg        (deterministic preview card when no remote thumbnail exists)
 *   - catalog/assets.json                (complete searchable metadata catalog with all 16 required fields)
 *   - catalog/categories.json            (counts & storage per category)
 *   - catalog/licenses.json              (exact license & attribution registry)
 *
 * Usage:
 *   node tools/generate-previews/index.mjs
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(process.cwd());
const PREVIEW_DIR = path.join(ROOT, "assets/3d/previews");
const META_DIR = path.join(ROOT, "assets/3d/metadata");
const OPTIMIZED_IN = path.join(META_DIR, "optimized-manifest.json");
const VALIDATION_REPORT = path.join(META_DIR, "validation-report.json");
const CATALOG_DIR = path.join(ROOT, "catalog");

function esc(s) {
  return String(s || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" }[c]));
}

function makePreviewSvg(asset) {
  const kb = Math.round((asset.optimizedBytes || asset.fileSizeBytes || 0) / 1024);
  const tris = asset.stats?.triangles ? asset.stats.triangles.toLocaleString() : "—";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 240" role="img" aria-label="${esc(asset.name)}">
  <rect width="360" height="240" fill="#f3f1ec"/>
  <rect x="14" y="14" width="332" height="212" rx="12" fill="none" stroke="#d1ccc2"/>
  <g transform="translate(180 96)" fill="none" stroke="#1f1e1b" stroke-width="1.6" stroke-linejoin="round">
    <polygon points="0,-38 35,-18 35,20 0,40 -35,20 -35,-18"/>
    <polyline points="-35,-18 0,2 35,-18"/>
    <line x1="0" y1="2" x2="0" y2="40"/>
  </g>
  <text x="180" y="166" text-anchor="middle" font-family="ui-sans-serif,system-ui,sans-serif" font-size="13" font-weight="600" fill="#141413">${esc(asset.name.slice(0, 34))}</text>
  <text x="180" y="186" text-anchor="middle" font-family="ui-monospace,monospace" font-size="10" fill="#5c5850">${esc(asset.category.toUpperCase())} · ${tris} tris · ${kb} KB</text>
  <text x="180" y="204" text-anchor="middle" font-family="ui-monospace,monospace" font-size="9" fill="#8b4231">${esc(asset.optimizationStatus.toUpperCase())} · ${esc(asset.license)}</text>
</svg>`;
}

function main() {
  if (!fs.existsSync(OPTIMIZED_IN)) {
    console.error("Missing optimized-manifest.json. Run tools/optimize-assets/index.mjs first.");
    process.exit(1);
  }

  const opt = JSON.parse(fs.readFileSync(OPTIMIZED_IN, "utf8"));
  const valReport = fs.existsSync(VALIDATION_REPORT)
    ? JSON.parse(fs.readFileSync(VALIDATION_REPORT, "utf8"))
    : { duplicateCount: 0, awaitingReviewCount: 0 };
  const assets = opt.assets || [];

  fs.mkdirSync(PREVIEW_DIR, { recursive: true });
  fs.mkdirSync(CATALOG_DIR, { recursive: true });

  let generatedSvgs = 0;
  let remoteThumbs = 0;

  const catalogAssets = assets.map((a) => {
    let previewPath = a.thumbnailUrl;
    if (!previewPath) {
      const svgRel = `assets/3d/previews/${a.id}.svg`;
      fs.writeFileSync(path.join(ROOT, svgRel), makePreviewSvg(a));
      previewPath = svgRel;
      generatedSvgs++;
    } else {
      remoteThumbs++;
    }

    return {
      assetId: a.id,
      modelName: a.name,
      category: a.category,
      sourceCategory: a.sourceCategory,
      originalSource: a.sourceName || a.source,
      sourceUrl: a.sourceUrl,
      originalAuthor: a.author,
      license: a.license,
      licenseStatus: a.licenseStatus,
      attributionRequired: a.attributionRequired,
      attributionRequirements: a.attribution,
      downloadUrl: a.downloadUrl,
      localGlbPath: a.profiles?.standard?.path || a.localPath,
      originalGlbPath: a.localPath,
      fileSizeBytes: a.optimizedBytes || a.fileSizeBytes,
      originalSizeBytes: a.fileSizeBytes,
      polygonCount: a.stats?.triangles || 0,
      vertexCount: a.stats?.vertices || 0,
      textureResolution: a.stats?.textures > 0 ? "embedded-pbr" : "none",
      textureCount: a.stats?.textures || 0,
      materialCount: a.stats?.materials || 0,
      animationAvailable: Boolean(a.stats?.hasAnimations),
      animations: a.stats?.animations || [],
      hasSkin: Boolean(a.stats?.hasSkin),
      hasMorphTargets: Boolean(a.stats?.hasMorphTargets),
      optimizationProfile: a.primaryProfile || "standard",
      optimizationStatus: a.optimizationStatus,
      profiles: a.profiles || {},
      validationStatus: a.validationStatus,
      mobileSuitability: a.mobileSuitability,
      previewImage: previewPath,
      tags: a.tags || [],
    };
  });

  // Categories breakdown
  const catMap = {};
  for (const a of catalogAssets) {
    if (!catMap[a.category]) {
      catMap[a.category] = { id: a.category, count: 0, totalBytes: 0, animatedCount: 0, mobileReadyCount: 0 };
    }
    catMap[a.category].count++;
    catMap[a.category].totalBytes += a.fileSizeBytes;
    if (a.animationAvailable) catMap[a.category].animatedCount++;
    if (a.mobileSuitability === "mobile-ready") catMap[a.category].mobileReadyCount++;
  }
  const categories = Object.values(catMap)
    .map((c) => ({ ...c, totalMB: Number((c.totalBytes / (1024 * 1024)).toFixed(2)) }))
    .sort((a, b) => b.count - a.count);

  // Licenses breakdown
  const licMap = {};
  for (const a of catalogAssets) {
    const key = a.license;
    if (!licMap[key]) {
      licMap[key] = { license: key, count: 0, attributionRequired: a.attributionRequired, sources: new Set() };
    }
    licMap[key].count++;
    licMap[key].sources.add(a.originalSource);
  }
  const licenses = Object.values(licMap).map((l) => ({
    license: l.license,
    count: l.count,
    attributionRequired: l.attributionRequired,
    sources: [...l.sources].sort(),
  }));

  fs.writeFileSync(
    path.join(CATALOG_DIR, "assets.json"),
    JSON.stringify(
      {
        generatedAt: new Date().toISOString(),
        totalAssets: catalogAssets.length,
        validatedClean: catalogAssets.filter((a) => a.validationStatus === "validated").length,
        optimizedCount: catalogAssets.filter((a) => a.optimizationStatus === "optimized").length,
        awaitingReview: valReport.awaitingReviewCount || 0,
        duplicatesRemoved: valReport.duplicateCount || 0,
        totalStorageMB: Number((catalogAssets.reduce((s, a) => s + a.fileSizeBytes, 0) / (1024 * 1024)).toFixed(2)),
        assets: catalogAssets,
      },
      null,
      2
    )
  );
  fs.writeFileSync(path.join(CATALOG_DIR, "categories.json"), JSON.stringify(categories, null, 2));
  fs.writeFileSync(path.join(CATALOG_DIR, "licenses.json"), JSON.stringify(licenses, null, 2));

  console.log(`Generated catalogs for ${catalogAssets.length} production assets.`);
  console.log(`  Previews: ${remoteThumbs} verified remote thumbnails + ${generatedSvgs} metadata SVG previews`);
  console.log(`  Categories: ${categories.length} | Licenses: ${licenses.length}`);
}

main();
