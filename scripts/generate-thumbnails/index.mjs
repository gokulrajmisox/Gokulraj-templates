#!/usr/bin/env node
/**
 * Gokulraj Templates — 3D Thumbnail Audit & Fallback Generator
 *
 * Audits thumbnail coverage across assets/3d/catalog/models.json and writes
 * clean, neutral category poster SVGs into assets/3d/thumbnails/placeholders/
 * so the 3D Asset Browser never shows broken thumbnail images.
 *
 * Usage:
 *   node scripts/generate-thumbnails/index.mjs
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(process.cwd());
const MODELS_FILE = path.join(ROOT, "assets/3d/catalog/models.json");
const PLACEHOLDER_DIR = path.join(ROOT, "assets/3d/thumbnails/placeholders");
const REPORT_FILE = path.join(ROOT, "assets/3d/thumbnails/thumbnail-coverage.json");

function labelFor(cat) {
  return cat
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

function makePlaceholderSvg(category) {
  const title = labelFor(category);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 240" role="img" aria-label="${title} 3D model preview placeholder">
  <rect width="320" height="240" fill="#f3f2ef"/>
  <rect x="16" y="16" width="288" height="208" rx="10" fill="none" stroke="#d4d0c8" stroke-width="1"/>
  <g transform="translate(160 106)" fill="none" stroke="#4f4d47" stroke-width="1.5" stroke-linejoin="round">
    <polygon points="0,-38 34,-18 34,20 0,40 -34,20 -34,-18"/>
    <polyline points="-34,-18 0,2 34,-18"/>
    <line x1="0" y1="2" x2="0" y2="40"/>
  </g>
  <text x="160" y="182" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2c2b27">${title}</text>
  <text x="160" y="200" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10" fill="#6f6c64">GLB / GLTF PREVIEW</text>
</svg>
`;
}

function main() {
  if (!fs.existsSync(MODELS_FILE)) {
    console.error(`Missing ${MODELS_FILE}. Run scripts/build-catalog/index.mjs first.`);
    process.exit(1);
  }
  const data = JSON.parse(fs.readFileSync(MODELS_FILE, "utf8"));
  const models = Array.isArray(data.models) ? data.models : data;

  fs.mkdirSync(PLACEHOLDER_DIR, { recursive: true });

  const categories = [...new Set(models.map((m) => m.category))].sort();
  for (const cat of categories) {
    fs.writeFileSync(path.join(PLACEHOLDER_DIR, `${cat}.svg`), makePlaceholderSvg(cat));
  }

  let withThumb = 0;
  let withoutThumb = 0;
  const bySource = {};

  for (const m of models) {
    if (!bySource[m.source]) bySource[m.source] = { total: 0, withThumbnail: 0 };
    bySource[m.source].total++;
    if (m.thumbnailUrl) {
      withThumb++;
      bySource[m.source].withThumbnail++;
    } else {
      withoutThumb++;
    }
  }

  const report = {
    generatedAt: new Date().toISOString(),
    totalModels: models.length,
    withRemoteThumbnail: withThumb,
    usingCategoryPlaceholderSvg: withoutThumb,
    coveragePercent: Number(((withThumb / Math.max(1, models.length)) * 100).toFixed(1)),
    categoryPlaceholderSvgsGenerated: categories.length,
    bySource,
  };

  fs.writeFileSync(REPORT_FILE, JSON.stringify(report, null, 2));
  console.log(`Thumbnail audit: ${withThumb}/${models.length} (${report.coveragePercent}%) have remote thumbnails; generated ${categories.length} neutral category SVG placeholders.`);
}

main();
