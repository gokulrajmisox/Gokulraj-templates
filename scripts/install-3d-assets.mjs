#!/usr/bin/env node
/**
 * Gokulraj Templates — Automatic 3D GLB Asset Vault Installer
 *
 * Downloads and extracts pre-optimized GLB profile archives directly from
 * GitHub Release `3d-assets-v1.0.0` (no cloning of multi-GB binaries in Git!).
 *
 * Usage:
 *   npm run assets:install:lite
 *   npm run assets:install:standard
 *   npm run assets:install:ultra
 *   node scripts/install-3d-assets.mjs --profile standard [--force] [--keep-zip]
 */

import crypto from "node:crypto";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(process.cwd());
const RELEASE_TAG = "3d-assets-v1.0.0";
const REPO = "gokulrajmisox/Gokulraj-templates";
const BASE_URL = `https://github.com/${REPO}/releases/download/${RELEASE_TAG}`;
const TARGET_BASE = path.join(ROOT, "assets/3d/optimized");
const CACHE_DIR = path.join(ROOT, ".cache/3d-releases");
const CHECKSUMS_PATH = path.join(ROOT, "catalog/release-checksums.json");

const PROFILES = {
  lite: { file: "glb-lite-v1.0.0.zip", expectedMinGlbs: 500 },
  standard: { file: "glb-standard-v1.0.0.zip", expectedMinGlbs: 1000 },
  ultra: { file: "glb-ultra-v1.0.0.zip", expectedMinGlbs: 100 },
};

const args = process.argv.slice(2);
function getFlag(name, fallback = null) {
  const idx = args.indexOf(`--${name}`);
  if (idx === -1) return fallback;
  return args[idx + 1] && !args[idx + 1].startsWith("--") ? args[idx + 1] : true;
}

const profile = String(getFlag("profile", args[0] && !args[0].startsWith("--") ? args[0] : "standard")).toLowerCase();
const force = args.includes("--force");
const keepZip = args.includes("--keep-zip");

if (!PROFILES[profile]) {
  console.error(`Unknown profile "${profile}". Choose one of: lite, standard, ultra`);
  process.exit(1);
}

function countGlbsAndBytes(dir) {
  let count = 0;
  let bytes = 0;
  if (!fs.existsSync(dir)) return { count, bytes };
  const walk = (d) => {
    for (const entry of fs.readdirSync(d, { withFileTypes: true })) {
      const full = path.join(d, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.name.toLowerCase().endsWith(".glb")) {
        count++;
        bytes += fs.statSync(full).size;
      }
    }
  };
  walk(dir);
  return { count, bytes };
}

function computeSha256(filePath) {
  return new Promise((resolve, reject) => {
    const hash = crypto.createHash("sha256");
    const stream = fs.createReadStream(filePath);
    stream.on("data", (chunk) => hash.update(chunk));
    stream.on("end", () => resolve(hash.digest("hex")));
    stream.on("error", reject);
  });
}

async function downloadWithResume(url, destPath, retries = 3) {
  fs.mkdirSync(path.dirname(destPath), { recursive: true });
  for (let attempt = 1; attempt <= retries; attempt++) {
    const existingBytes = fs.existsSync(destPath) ? fs.statSync(destPath).size : 0;
    const headers = { "User-Agent": "Gokulraj-Templates-Asset-Installer/1.0" };
    if (existingBytes > 0) headers.Range = `bytes=${existingBytes}-`;

    try {
      const res = await fetch(url, { headers, redirect: "follow" });
      if (res.status === 416 && existingBytes > 0) {
        console.log("  Archive already completely downloaded.");
        return;
      }
      if (!res.ok && res.status !== 206) {
        throw new Error(`HTTP ${res.status} ${res.statusText}`);
      }

      const isAppend = res.status === 206 && existingBytes > 0;
      const contentLen = Number(res.headers.get("content-length") || 0);
      const totalBytes = isAppend ? existingBytes + contentLen : contentLen;
      let received = isAppend ? existingBytes : 0;
      let lastLog = 0;

      const out = fs.createWriteStream(destPath, { flags: isAppend ? "a" : "w" });
      const reader = res.body.getReader();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        out.write(value);
        received += value.length;
        const now = Date.now();
        if (now - lastLog > 1200) {
          lastLog = now;
          const mb = (received / 1048576).toFixed(1);
          const pct = totalBytes > 0 ? ` (${((received / totalBytes) * 100).toFixed(1)}%)` : "";
          process.stdout.write(`\r  Downloading ${path.basename(destPath)}: ${mb} MB${pct}   `);
        }
      }
      await new Promise((resolve, reject) => {
        out.end(() => resolve());
        out.on("error", reject);
      });
      process.stdout.write(`\r  Downloaded ${path.basename(destPath)}: ${(received / 1048576).toFixed(2)} MB          \n`);
      return;
    } catch (err) {
      console.warn(`\n  Attempt ${attempt}/${retries} failed: ${err.message}`);
      if (attempt === retries) throw err;
      await new Promise((r) => setTimeout(r, 1500 * attempt));
    }
  }
}

function extractArchive(zipPath, targetBase) {
  fs.mkdirSync(targetBase, { recursive: true });
  // Prefer unzip on Unix/macOS, fallback to Python zipfile (cross-platform)
  const testUnzip = spawnSync("unzip", ["-o", "-q", zipPath, "-d", targetBase], { stdio: "inherit" });
  if (testUnzip.status === 0) return;

  console.log("  Falling back to Python zipfile extractor...");
  const py = spawnSync(
    "python3",
    ["-c", "import sys, zipfile; zipfile.ZipFile(sys.argv[1]).extractall(sys.argv[2])", zipPath, targetBase],
    { stdio: "inherit" }
  );
  if (py.status !== 0) {
    throw new Error("Failed to extract archive (neither unzip nor python3 succeeded).");
  }
}

async function main() {
  const cfg = PROFILES[profile];
  const destDir = path.join(TARGET_BASE, profile);
  const existing = countGlbsAndBytes(destDir);

  if (!force && existing.count >= cfg.expectedMinGlbs) {
    console.log(`Profile "${profile}" is already installed: ${existing.count} GLB models (${(existing.bytes / 1048576).toFixed(2)} MB) at ${path.relative(ROOT, destDir)}.`);
    console.log("Pass --force to re-download and overwrite.");
    return;
  }

  let expectedMeta = null;
  if (fs.existsSync(CHECKSUMS_PATH)) {
    const checksums = JSON.parse(fs.readFileSync(CHECKSUMS_PATH, "utf8"));
    expectedMeta = checksums[profile] || null;
  }

  const zipUrl = `${BASE_URL}/${cfg.file}`;
  const zipPath = path.join(CACHE_DIR, cfg.file);

  console.log(`=== Installing Gokulraj 3D Asset Vault (${profile}) ===`);
  console.log(`  Source: ${zipUrl}`);
  console.log(`  Target: ${path.relative(ROOT, destDir)}/`);

  // Skip re-download if cached zip already matches expected SHA-256
  let skipDownload = false;
  if (!force && fs.existsSync(zipPath) && expectedMeta?.sha256) {
    const cachedHash = await computeSha256(zipPath);
    if (cachedHash === expectedMeta.sha256) {
      console.log(`  Cached archive verified (SHA-256 match). Skipping download.`);
      skipDownload = true;
    }
  }

  if (!skipDownload) {
    await downloadWithResume(zipUrl, zipPath, 3);
  }

  // Verify integrity
  if (expectedMeta) {
    const actualSize = fs.statSync(zipPath).size;
    if (expectedMeta.zipBytes && actualSize !== expectedMeta.zipBytes) {
      throw new Error(`Size mismatch for ${cfg.file}: expected ${expectedMeta.zipBytes} bytes, got ${actualSize}`);
    }
    const actualHash = await computeSha256(zipPath);
    if (expectedMeta.sha256 && actualHash !== expectedMeta.sha256) {
      throw new Error(`SHA-256 mismatch for ${cfg.file}: expected ${expectedMeta.sha256}, got ${actualHash}`);
    }
    console.log(`  Integrity verified: size ${actualSize} bytes, SHA-256 ${actualHash.slice(0, 16)}...`);
  }

  console.log("  Extracting archive (preserving category folders)...");
  extractArchive(zipPath, TARGET_BASE);

  if (!keepZip && fs.existsSync(zipPath)) {
    fs.unlinkSync(zipPath);
  }

  const installed = countGlbsAndBytes(destDir);
  console.log(`\nInstalled "${profile}" profile: ${installed.count} GLB models (${(installed.bytes / 1048576).toFixed(2)} MB) in ${path.relative(ROOT, destDir)}/`);
}

main().catch((err) => {
  console.error(`\nInstallation failed: ${err.message}`);
  process.exit(1);
});
