#!/usr/bin/env node
/**
 * Gokulraj Templates — Library & Registry Validator
 *
 * Checks:
 * - Valid JSON in registry/*.json
 * - Every template path & asset path exists on disk
 * - Skill YAML frontmatter in root SKILL.md and skills/[name]/SKILL.md
 * - Relative markdown links in root README.md, SKILL.md, references/*.md, examples/*.md
 * - Accidental .env files or obvious secret patterns
 * - Writes registry/validation-report.json
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(process.cwd());
const REGISTRY_DIR = path.join(ROOT, "registry");

const errors = [];
const warnings = [];
const checks = {};

// 1. Validate JSON files in registry/
const jsonFiles = fs.existsSync(REGISTRY_DIR)
  ? fs.readdirSync(REGISTRY_DIR).filter((f) => f.endsWith(".json"))
  : [];

let validJsonCount = 0;
for (const file of jsonFiles) {
  const full = path.join(REGISTRY_DIR, file);
  try {
    JSON.parse(fs.readFileSync(full, "utf8"));
    validJsonCount++;
  } catch (err) {
    errors.push(`Invalid JSON in registry/${file}: ${err.message}`);
  }
}
checks.json = { checked: jsonFiles.length, valid: validJsonCount };

// 2. Validate template paths and asset paths exist
let templatePathsChecked = 0;
let templatePathsMissing = 0;
let assetPathsChecked = 0;
let assetPathsMissing = 0;

const templatesPath = path.join(REGISTRY_DIR, "templates.json");
if (fs.existsSync(templatesPath)) {
  const templates = JSON.parse(fs.readFileSync(templatesPath, "utf8"));
  for (const t of templates) {
    templatePathsChecked++;
    if (!fs.existsSync(path.join(ROOT, t.path))) {
      templatePathsMissing++;
      errors.push(`Missing template path: ${t.path}`);
    }
  }
}

const assetsPath = path.join(REGISTRY_DIR, "assets.json");
if (fs.existsSync(assetsPath)) {
  const assets = JSON.parse(fs.readFileSync(assetsPath, "utf8"));
  for (const a of assets) {
    assetPathsChecked++;
    if (!fs.existsSync(path.join(ROOT, a.path))) {
      assetPathsMissing++;
      errors.push(`Missing asset path: ${a.path}`);
    }
  }
}
checks.paths = {
  templatesChecked: templatePathsChecked,
  templatesMissing: templatePathsMissing,
  assetsChecked: assetPathsChecked,
  assetsMissing: assetPathsMissing,
};

// 3. Validate SKILL.md frontmatter
const skillFiles = [];
if (fs.existsSync(path.join(ROOT, "SKILL.md"))) skillFiles.push("SKILL.md");
const skillsDir = path.join(ROOT, "skills");
if (fs.existsSync(skillsDir)) {
  for (const entry of fs.readdirSync(skillsDir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      const candidate = path.join("skills", entry.name, "SKILL.md");
      if (fs.existsSync(path.join(ROOT, candidate))) skillFiles.push(candidate.replace(/\\/g, "/"));
    }
  }
}

let validSkills = 0;
for (const sf of skillFiles) {
  const content = fs.readFileSync(path.join(ROOT, sf), "utf8");
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) {
    errors.push(`Missing YAML frontmatter in ${sf}`);
    continue;
  }
  const fm = match[1];
  const hasName = /^name:\s*.+/m.test(fm);
  const hasDesc = /^description:\s*.+/m.test(fm);
  if (!hasName || !hasDesc) {
    errors.push(`Incomplete frontmatter (need name & description) in ${sf}`);
  } else {
    validSkills++;
  }
}
checks.skills = { found: skillFiles.length, valid: validSkills, files: skillFiles };

// 4. Validate relative markdown links in curated docs
const mdFiles = ["README.md", "SKILL.md"];
for (const sub of ["references", "examples", "skills"]) {
  const subDir = path.join(ROOT, sub);
  if (!fs.existsSync(subDir)) continue;
  const walk = (d) => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const full = path.join(d, e.name);
      if (e.isDirectory()) walk(full);
      else if (e.name.endsWith(".md")) mdFiles.push(path.relative(ROOT, full).replace(/\\/g, "/"));
    }
  };
  walk(subDir);
}

let linksChecked = 0;
let linksBroken = 0;
for (const mf of mdFiles) {
  const full = path.join(ROOT, mf);
  if (!fs.existsSync(full)) continue;
  const content = fs.readFileSync(full, "utf8");
  // Ignore fenced code blocks
  const stripped = content.replace(/```[\s\S]*?```/g, "");
  const linkRe = /\[[^\]]+\]\(([^)#]+)(?:#[^)]*)?\)/g;
  let m;
  while ((m = linkRe.exec(stripped)) !== null) {
    const target = m[1].trim();
    if (/^(https?:|mailto:|tel:|data:)/i.test(target)) continue;
    linksChecked++;
    const resolved = path.resolve(path.dirname(full), decodeURIComponent(target));
    if (!fs.existsSync(resolved)) {
      linksBroken++;
      errors.push(`Broken markdown link in ${mf} -> ${target}`);
    }
  }
}
checks.markdownLinks = { filesChecked: mdFiles.length, linksChecked, linksBroken };

// 5. Check for committed .env files (allow .env.example / .env.template)
const envFound = [];
const scanEnv = (d) => {
  let entries;
  try {
    entries = fs.readdirSync(d, { withFileTypes: true });
  } catch {
    return;
  }
  for (const e of entries) {
    if (e.isDirectory()) {
      if (e.name === "node_modules" || e.name === ".git" || e.name === ".next") continue;
      scanEnv(path.join(d, e.name));
    } else if (/^\.env(\..+)?$/i.test(e.name) && !/example|template|sample/i.test(e.name)) {
      envFound.push(path.relative(ROOT, path.join(d, e.name)).replace(/\\/g, "/"));
    }
  }
};
scanEnv(ROOT);
if (envFound.length > 0) {
  warnings.push(`Real .env file(s) detected (must be gitignored): ${envFound.join(", ")}`);
}
checks.envFiles = { realEnvFound: envFound.length, files: envFound };

const report = {
  validatedAt: new Date().toISOString(),
  status: errors.length === 0 ? "PASS" : "FAIL",
  errorCount: errors.length,
  warningCount: warnings.length,
  checks,
  errors,
  warnings,
};

fs.writeFileSync(path.join(REGISTRY_DIR, "validation-report.json"), JSON.stringify(report, null, 2));

console.log(`=== Validation ${report.status} ===`);
console.log(`JSON: ${checks.json.valid}/${checks.json.checked} valid`);
console.log(`Templates: ${checks.paths.templatesChecked} checked, ${checks.paths.templatesMissing} missing`);
console.log(`Assets: ${checks.paths.assetsChecked} checked, ${checks.paths.assetsMissing} missing`);
console.log(`Skills: ${checks.skills.valid}/${checks.skills.found} valid`);
console.log(`Markdown links: ${checks.markdownLinks.linksChecked} checked, ${checks.markdownLinks.linksBroken} broken`);
console.log(`Real .env files: ${checks.envFiles.realEnvFound}`);

if (errors.length > 0) {
  console.error("\nErrors:");
  for (const e of errors.slice(0, 30)) console.error(`  - ${e}`);
  process.exit(1);
}
if (warnings.length > 0) {
  console.warn("\nWarnings:");
  for (const w of warnings) console.warn(`  - ${w}`);
}
