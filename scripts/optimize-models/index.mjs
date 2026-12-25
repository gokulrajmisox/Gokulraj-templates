#!/usr/bin/env node
/**
 * Gokulraj Templates — 3D Model Optimization Pipeline
 *
 * Wraps @gltf-transform/cli (Draco, Meshoptimizer, KTX2/WebP, dedup, prune)
 * without degrading source models destructively. Always writes to a separate output path.
 *
 * Usage:
 *   node scripts/optimize-models/index.mjs --input model.glb --output model.opt.glb --preset web
 *   node scripts/optimize-models/index.mjs --input model.glb --output model.opt.glb --preset mobile
 *   node scripts/optimize-models/index.mjs --check
 */

import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
function getFlag(name, fallback = null) {
  const idx = args.indexOf(`--${name}`);
  if (idx === -1) return fallback;
  return args[idx + 1] && !args[idx + 1].startsWith("--") ? args[idx + 1] : true;
}

const PRESETS = {
  web: {
    description: "Balanced web optimization: dedup + prune + weld + meshopt + WebP 1024px",
    steps: [
      ["dedup"],
      ["prune"],
      ["meshopt", "--level", "medium"],
      ["webp", "--texture-size", "1024"],
    ],
  },
  mobile: {
    description: "Aggressive mobile optimization: dedup + prune + draco + WebP 512px",
    steps: [
      ["dedup"],
      ["prune"],
      ["draco", "--method", "edgebreaker"],
      ["webp", "--texture-size", "512"],
    ],
  },
  lossless: {
    description: "Structure cleanup only (zero geometry/texture loss): dedup + prune",
    steps: [["dedup"], ["prune"]],
  },
};

function hasGltfTransform() {
  const r = spawnSync("npx", ["--no-install", "gltf-transform", "--version"], { encoding: "utf8" });
  return r.status === 0;
}

function main() {
  if (args.includes("--check")) {
    const installed = hasGltfTransform();
    console.log(installed
      ? "gltf-transform CLI is available."
      : "gltf-transform CLI not installed locally. Install with: npm i -D @gltf-transform/cli");
    console.log("\nAvailable presets:");
    for (const [k, v] of Object.entries(PRESETS)) console.log(`  --preset ${k}: ${v.description}`);
    return;
  }

  const input = getFlag("input");
  const output = getFlag("output");
  const presetName = getFlag("preset", "web");
  const preset = PRESETS[presetName];

  if (!input || !output) {
    console.error("Usage: node scripts/optimize-models/index.mjs --input <in.glb> --output <out.glb> [--preset web|mobile|lossless]");
    process.exit(1);
  }
  if (!preset) {
    console.error(`Unknown preset: ${presetName}. Valid: ${Object.keys(PRESETS).join(", ")}`);
    process.exit(1);
  }
  if (!fs.existsSync(input)) {
    console.error(`Input file not found: ${input}`);
    process.exit(1);
  }
  if (path.resolve(input) === path.resolve(output)) {
    console.error("Refusing to overwrite input file in place. Choose a different --output path.");
    process.exit(1);
  }
  if (!hasGltfTransform()) {
    console.error("Required tool @gltf-transform/cli is not installed.");
    console.error("Install via: npm i -D @gltf-transform/cli meshoptimizer draco3dgltf sharp");
    console.error(`Planned pipeline for "${presetName}": ${preset.steps.map((s) => s.join(" ")).join(" | ")}`);
    process.exit(1);
  }

  let current = input;
  const tmpFiles = [];
  fs.mkdirSync(path.dirname(path.resolve(output)), { recursive: true });

  try {
    for (let i = 0; i < preset.steps.length; i++) {
      const isLast = i === preset.steps.length - 1;
      const next = isLast ? output : `${output}.step${i}.glb`;
      if (!isLast) tmpFiles.push(next);
      const stepArgs = ["--no-install", "gltf-transform", preset.steps[i][0], current, next, ...preset.steps[i].slice(1)];
      console.log(`Running: npx ${stepArgs.join(" ")}`);
      const res = spawnSync("npx", stepArgs, { stdio: "inherit" });
      if (res.status !== 0) {
        throw new Error(`gltf-transform step "${preset.steps[i][0]}" failed`);
      }
      current = next;
    }

    const inSize = fs.statSync(input).size;
    const outSize = fs.statSync(output).size;
    const pct = (((inSize - outSize) / Math.max(1, inSize)) * 100).toFixed(1);
    console.log(`\nOptimized: ${(inSize / 1024).toFixed(1)} KB -> ${(outSize / 1024).toFixed(1)} KB (${pct}% saved)`);
  } finally {
    for (const f of tmpFiles) {
      if (fs.existsSync(f)) fs.unlinkSync(f);
    }
  }
}

main();
