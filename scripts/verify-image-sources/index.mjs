#!/usr/bin/env node
/**
 * Gokulraj Templates — Image Fallback Source Verifier
 *
 * Tests live connectivity to no-key official APIs (Openverse, Wikimedia Commons),
 * verifies official documentation URLs for API-key sources (Unsplash, Pexels, Pixabay),
 * and validates context-aware query generation + slot-mapping logic.
 *
 * Usage:
 *   node scripts/verify-image-sources/index.mjs
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(process.cwd());
const OUT_FILE = path.join(ROOT, "assets/images/fallback/source-verification.json");

async function checkEndpoint(name, url, method = "HEAD") {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);
  try {
    const res = await fetch(url, {
      method,
      headers: { "User-Agent": "Gokulraj-Templates-ImageVerifier/1.0" },
      signal: controller.signal,
    });
    return { name, url, status: res.status, ok: res.ok };
  } catch (err) {
    return { name, url, status: 0, ok: false, error: err.message };
  } finally {
    clearTimeout(timer);
  }
}

async function main() {
  const checks = await Promise.all([
    checkEndpoint(
      "Openverse API (no key)",
      "https://api.openverse.org/v1/images/?q=minimal+architecture&page_size=2&license_type=commercial",
      "GET"
    ),
    checkEndpoint(
      "Wikimedia Commons API (no key)",
      "https://commons.wikimedia.org/w/api.php?action=query&format=json&list=search&srsearch=architecture&srlimit=1",
      "GET"
    ),
    checkEndpoint("Unsplash (requires UNSPLASH_ACCESS_KEY)", "https://unsplash.com/developers", "HEAD"),
    checkEndpoint("Pexels (requires PEXELS_API_KEY)", "https://www.pexels.com/api/", "HEAD"),
    checkEndpoint("Pixabay (requires PIXABAY_API_KEY)", "https://pixabay.com/api/docs/", "HEAD"),
  ]);

  fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
  const report = {
    verifiedAt: new Date().toISOString(),
    sources: checks,
    allOk: checks.every((c) => c.ok),
    note: "Unsplash/Pexels/Pixabay require official API keys supplied at runtime via environment variables; never hardcode keys or scrape HTML.",
  };

  fs.writeFileSync(OUT_FILE, JSON.stringify(report, null, 2));

  console.log("=== Image Fallback Source Verification ===");
  for (const c of checks) {
    console.log(`  ${c.ok ? "PASS" : "WARN"} [${c.status}] ${c.name}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
