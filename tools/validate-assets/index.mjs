#!/usr/bin/env node
/**
 * Gokulraj Templates — Real GLB Validator & Geometry Duplicate Detector
 *
 * Uses official `gltf-validator` (validateBytes) + binary GLB inspection to verify:
 *   - Valid glTF 2.0 binary structure & chunk alignment
 *   - Exact triangle count, vertex count, mesh/material/texture/animation/skin counts
 *   - Missing or broken texture/buffer references
 *   - Exact SHA-256 duplicate detection + geometry signature duplicate detection
 *   - Mobile suitability rating (mobile-ready | desktop-recommended | heavy-review)
 *
 * Usage:
 *   node tools/validate-assets/index.mjs
 */

import fs from "node:fs";
import path from "node:path";
import { validateBytes } from "gltf-validator";

const ROOT = path.resolve(process.cwd());
const META_DIR = path.join(ROOT, "assets/3d/metadata");
const MANIFEST_IN = path.join(META_DIR, "download-manifest.json");
const VALIDATED_OUT = path.join(META_DIR, "validated-manifest.json");
const REPORT_OUT = path.join(META_DIR, "validation-report.json");

function parseGlbJsonChunk(buf) {
  if (buf.length < 20) return null;
  if (buf.toString("ascii", 0, 4) !== "glTF") return null;
  const jsonLength = buf.readUInt32LE(12);
  const chunkType = buf.readUInt32LE(16);
  if (chunkType !== 0x4e4f534a) return null; // "JSON"
  const jsonSlice = buf.subarray(20, 20 + jsonLength).toString("utf8");
  return JSON.parse(jsonSlice);
}

function inspectGlbStats(gltf) {
  const accessors = gltf.accessors || [];
  let triangles = 0;
  let vertices = 0;
  let hasMorphTargets = false;
  let hasSkin = Boolean(gltf.skins && gltf.skins.length > 0);
  const meshes = gltf.meshes || [];
  for (const mesh of meshes) {
    for (const prim of mesh.primitives || []) {
      if (prim.targets && prim.targets.length > 0) hasMorphTargets = true;
      const posIdx = prim.attributes?.POSITION;
      const posAcc = posIdx !== undefined ? accessors[posIdx] : null;
      if (posAcc?.count) vertices += posAcc.count;
      if (prim.indices !== undefined && accessors[prim.indices]?.count) {
        const mode = prim.mode ?? 4; // TRIANGLES
        if (mode === 4) triangles += Math.floor(accessors[prim.indices].count / 3);
      } else if (posAcc?.count && (prim.mode ?? 4) === 4) {
        triangles += Math.floor(posAcc.count / 3);
      }
    }
  }
  const textures = (gltf.textures || []).length;
  const materials = (gltf.materials || []).length;
  const images = gltf.images || [];
  const brokenExternalImages = images.filter((img) => img.uri && !img.uri.startsWith("data:") && img.bufferView === undefined).length;
  const animations = (gltf.animations || []).map((a, i) => a.name || `clip_${i}`);
  const extensionsUsed = gltf.extensionsUsed || [];
  return {
    meshes: meshes.length,
    materials,
    textures,
    imageCount: images.length,
    brokenExternalImages,
    vertices,
    triangles,
    hasAnimations: animations.length > 0,
    animations,
    hasSkin,
    hasMorphTargets,
    extensionsUsed,
    nodeCount: (gltf.nodes || []).length,
  };
}

function mobileRating(sizeBytes, triangles) {
  if (sizeBytes <= 1_500_000 && triangles <= 50_000) return "mobile-ready";
  if (sizeBytes <= 4_000_000 && triangles <= 150_000) return "desktop-recommended";
  return "heavy-review";
}

async function main() {
  if (!fs.existsSync(MANIFEST_IN)) {
    console.error("Missing download-manifest.json. Run tools/download-assets/index.mjs first.");
    process.exit(1);
  }

  const manifest = JSON.parse(fs.readFileSync(MANIFEST_IN, "utf8"));
  const assets = manifest.assets || [];
  console.log(`Validating ${assets.length} downloaded GLB assets with gltf-validator...`);

  const seenSha = new Map();
  const seenGeoSig = new Map();
  const validAssets = [];
  const duplicates = [];
  const failed = [];
  const awaitingReview = [];

  const started = Date.now();
  for (let i = 0; i < assets.length; i++) {
    const a = assets[i];
    const abs = path.join(ROOT, a.localPath);
    if (!fs.existsSync(abs)) {
      failed.push({ id: a.id, reason: "file-missing" });
      continue;
    }

    const buf = fs.readFileSync(abs);
    let gltf;
    try {
      gltf = parseGlbJsonChunk(buf);
      if (!gltf) throw new Error("Missing JSON chunk");
    } catch (err) {
      failed.push({ id: a.id, reason: `parse-error: ${err.message}` });
      continue;
    }

    const stats = inspectGlbStats(gltf);

    // Exact SHA-256 duplicate check
    if (seenSha.has(a.sha256)) {
      duplicates.push({ id: a.id, duplicateOf: seenSha.get(a.sha256), reason: "sha256" });
      continue;
    }
    seenSha.set(a.sha256, a.id);

    // Geometry fingerprint duplicate check
    const geoSig = `${stats.meshes}|${stats.vertices}|${stats.triangles}|${stats.materials}|${stats.textures}`;
    if (stats.vertices > 0 && seenGeoSig.has(geoSig)) {
      duplicates.push({ id: a.id, duplicateOf: seenGeoSig.get(geoSig), reason: "geometry-signature" });
      continue;
    }
    if (stats.vertices > 0) seenGeoSig.set(geoSig, a.id);

    // Official gltf-validator check
    let valResult;
    try {
      valResult = await validateBytes(new Uint8Array(buf), {
        maxIssues: 20,
        ignoredIssues: ["ACCESSOR_NON_UNIT"],
      });
    } catch (err) {
      failed.push({ id: a.id, reason: `validator-exception: ${err.message}` });
      continue;
    }

    const errCount = valResult.issues?.numErrors || 0;
    const warnCount = valResult.issues?.numWarnings || 0;
    const rating = mobileRating(buf.length, stats.triangles);

    const record = {
      ...a,
      stats,
      validatorErrors: errCount,
      validatorWarnings: warnCount,
      validationStatus: errCount === 0 && stats.brokenExternalImages === 0 ? "validated" : "awaiting-review",
      mobileSuitability: rating,
    };

    if (record.validationStatus !== "validated") {
      awaitingReview.push({
        id: a.id,
        errors: errCount,
        warnings: warnCount,
        brokenExternalImages: stats.brokenExternalImages,
      });
    }

    validAssets.push(record);
    if ((i + 1) % 200 === 0) {
      console.log(`  [${i + 1}/${assets.length}] validated (${((Date.now() - started) / 1000).toFixed(1)}s)...`);
    }
  }

  const summary = {
    generatedAt: new Date().toISOString(),
    inputCount: assets.length,
    uniqueValidOrReview: validAssets.length,
    validatedClean: validAssets.filter((x) => x.validationStatus === "validated").length,
    awaitingReviewCount: awaitingReview.length,
    duplicateCount: duplicates.length,
    failedCount: failed.length,
    mobileSuitabilityBreakdown: validAssets.reduce((acc, x) => {
      acc[x.mobileSuitability] = (acc[x.mobileSuitability] || 0) + 1;
      return acc;
    }, {}),
    animatedCount: validAssets.filter((x) => x.stats.hasAnimations).length,
    skinnedCount: validAssets.filter((x) => x.stats.hasSkin).length,
    morphTargetCount: validAssets.filter((x) => x.stats.hasMorphTargets).length,
    duplicates: duplicates.slice(0, 100),
    awaitingReview: awaitingReview.slice(0, 100),
    failed: failed.slice(0, 100),
  };

  fs.writeFileSync(VALIDATED_OUT, JSON.stringify({ generatedAt: summary.generatedAt, count: validAssets.length, assets: validAssets }, null, 2));
  fs.writeFileSync(REPORT_OUT, JSON.stringify(summary, null, 2));

  console.log(`\nValidation complete in ${((Date.now() - started) / 1000).toFixed(1)}s`);
  console.log(`  Clean validated: ${summary.validatedClean} | Awaiting review: ${summary.awaitingReviewCount} | Duplicates removed: ${summary.duplicateCount} | Failed: ${summary.failedCount}`);
  console.log("  Mobile suitability:", summary.mobileSuitabilityBreakdown);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
