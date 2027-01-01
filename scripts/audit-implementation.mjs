#!/usr/bin/env node
/**
 * Gokulraj Templates — Evidence-Based Pre-Delivery Implementation Audit
 * Enforces frontend-craft-director Sections 34 & 35 and Rule #0D.
 *
 * Usage:
 *   node scripts/audit-implementation.mjs <file-or-directory> [--json]
 *
 * A checkbox is NOT proof: inspects real files, imports, catalog matches,
 * transition cues, button/nav semantics, image tool provenance, accessibility,
 * zero technical leakage, and duplicate dependency risks.
 */

import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const asJson = args.includes("--json");
const modeIdx = args.indexOf("--mode");
const explicitMode = modeIdx >= 0 ? args[modeIdx + 1] : null;
const targetArg = args.find((a, i) => !a.startsWith("--") && (modeIdx < 0 || i !== modeIdx + 1));

if (!targetArg) {
  console.error("Usage: node scripts/audit-implementation.mjs <file-or-directory> [--mode page|module] [--json]");
  process.exit(2);
}

const repoRoot = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const targetPath = path.resolve(process.cwd(), targetArg);

if (!fs.existsSync(targetPath)) {
  console.error(`Target not found: ${targetPath}`);
  process.exit(2);
}

const CODE_EXTS = new Set([".html", ".htm", ".tsx", ".ts", ".jsx", ".js", ".mjs", ".css"]);
const IGNORE_DIRS = new Set(["node_modules", ".git", "dist", "build", ".next", "out"]);

function collectFiles(entry) {
  const stat = fs.statSync(entry);
  if (stat.isFile()) return [entry];
  const out = [];
  for (const name of fs.readdirSync(entry)) {
    if (IGNORE_DIRS.has(name)) continue;
    const full = path.join(entry, name);
    const st = fs.statSync(full);
    if (st.isDirectory()) out.push(...collectFiles(full));
    else if (CODE_EXTS.has(path.extname(name).toLowerCase()) || name === "package.json" || path.extname(name) === ".py") {
      out.push(full);
    }
  }
  return out;
}

const files = collectFiles(targetPath);
const readText = (f) => {
  try { return fs.readFileSync(f, "utf8"); } catch { return ""; }
};

// Also pull in local relative <link rel="stylesheet" href="..."> referenced by HTML files
const linkedCss = [];
const seenPaths = new Set(files);
for (const f of files) {
  if (!/\.html?$/i.test(f)) continue;
  const html = readText(f);
  for (const m of html.matchAll(/<link[^>]+rel=["']stylesheet["'][^>]+href=["']([^"']+)["']/gi)) {
    const href = m[1];
    if (/^(https?:|data:|\/\/)/i.test(href)) continue;
    const resolved = path.resolve(path.dirname(f), href.split("?")[0]);
    if (fs.existsSync(resolved) && !seenPaths.has(resolved)) {
      seenPaths.add(resolved);
      linkedCss.push(resolved);
    }
  }
}

const codeFiles = [...files.filter((f) => CODE_EXTS.has(path.extname(f).toLowerCase())), ...linkedCss];
const pyFiles = files.filter((f) => path.extname(f).toLowerCase() === ".py");
const pkgFiles = files.filter((f) => path.basename(f) === "package.json");
const combined = codeFiles.map((f) => ({ path: f, text: readText(f) }));
const allText = combined.map((c) => c.text).join("\n");

const hasHtml = files.some((f) => /\.html?$/i.test(f));
const hasBarrel = files.some((f) => /^index\.tsx?$/.test(path.basename(f)));
const mode = explicitMode || (!hasHtml && hasBarrel ? "module" : "page");

// Load catalog as source of truth
const catalogPath = path.join(repoRoot, "components/catalog.json");
const catalog = fs.existsSync(catalogPath)
  ? JSON.parse(fs.readFileSync(catalogPath, "utf8"))
  : { components: [] };
const catalogNames = catalog.components.map((c) => c.name);
const catalogPaths = catalog.components.map((c) => c.codePath);

const results = [];
const add = (area, status, evidence, note = "") => results.push({ area, status, evidence, note });

// 1. Component discovery & real source integration
const importedRefs = [];
for (const c of combined) {
  const matches = c.text.matchAll(/from\s+["']([^"']*(?:components|gokulraj|\.\.?\/)[^"']*)["']/gi);
  for (const m of matches) {
    if (/components|gokulraj/i.test(m[1]) || (mode === "module" && /^\./.test(m[1]))) {
      importedRefs.push(`${path.basename(c.path)}: ${m[1]}`);
    }
  }
}
const gkClassHits = Array.from(new Set(allText.match(/\bgk-[a-z0-9-]+/g) || []));
const catalogNameHits = catalogNames.filter((n) => n.length >= 6 && new RegExp(`\\b${n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`).test(allText));
const matchingCatalogPaths = catalogPaths.filter((p) => allText.includes(path.basename(p)));

if (importedRefs.length > 0 || matchingCatalogPaths.length > 0) {
  add("Component Source Integration", "PASS", `mode=${mode}, ${importedRefs.length} import(s), ${linkedCss.length} linked CSS, ${catalogNameHits.length} catalog name(s)`, importedRefs.slice(0, 4).join("; "));
} else if (gkClassHits.length > 0 || catalogNameHits.length > 0) {
  add("Component Source Integration", "WARN", `mode=${mode}, ${gkClassHits.length} gk-* class(es), ${linkedCss.length} linked CSS, ${catalogNameHits.length} catalog pattern name(s)`, "No ES module imports found — verify real source adaptation rather than hand-copied styles.");
} else {
  add("Component Source Integration", "FAIL", "0 imports, 0 catalog path refs, 0 gk-* classes", "Inspect components/catalog.json and retrieve actual components via scripts/fetch-resource.mjs.");
}

// 2. Functional buttons & navigation interactions
const hasFocusVisible = /:focus-visible/.test(allText);
const hasActiveState = /:active/.test(allText);
const hasHoverState = /:hover/.test(allText);
const hasDisabledState = /:disabled|disabled=/.test(allText);
const hasNav = /<nav\b|role=["']tablist["']|role=["']navigation["']/i.test(allText);
const hasAriaExpanded = /aria-expanded/.test(allText);
const deadHrefCount = (allText.match(/href=["']#["']/g) || []).length;
const btnSignals = [hasFocusVisible, hasActiveState, hasHoverState, hasDisabledState].filter(Boolean).length;
if (mode === "module") {
  add("Buttons & Navigation", btnSignals >= 3 && deadHrefCount === 0 ? "PASS" : "WARN", `mode=module, stateSignals=${btnSignals}/4 (hover=${hasHoverState}, active=${hasActiveState}, focus-visible=${hasFocusVisible}, disabled=${hasDisabledState}), deadHref=#(${deadHrefCount})`);
} else if (btnSignals >= 3 && hasNav && deadHrefCount === 0) {
  add("Buttons & Navigation", "PASS", `hover=${hasHoverState}, active=${hasActiveState}, focus-visible=${hasFocusVisible}, disabled=${hasDisabledState}, nav=${hasNav}, aria-expanded=${hasAriaExpanded}, deadHref=#(${deadHrefCount})`);
} else if (btnSignals >= 2 && hasNav) {
  add("Buttons & Navigation", "WARN", `hover=${hasHoverState}, active=${hasActiveState}, focus-visible=${hasFocusVisible}, disabled=${hasDisabledState}, nav=${hasNav}, aria-expanded=${hasAriaExpanded}, deadHref=#(${deadHrefCount})`, deadHrefCount > 0 ? "Replace dead href='#' links with real destinations or buttons." : "Complete missing button states.");
} else {
  add("Buttons & Navigation", "FAIL", `stateSignals=${btnSignals}/4, nav=${hasNav}, deadHref=#(${deadHrefCount})`, "Add real button states (:hover, :active, :focus-visible, disabled) and semantic <nav>.");
}

// 3. Section entrance & exit transitions
const sectionCount = (allText.match(/<section\b/gi) || []).length;
const hasReveal = /IntersectionObserver|ScrollTrigger|whileInView|clip-path|classList\.(?:add|toggle)\(["'][^"']*(?:reveal|is-in)|transition:/i.test(allText);
const hasScrollReveal = /IntersectionObserver|ScrollTrigger|whileInView|clip-path|classList\.(?:add|toggle)\(["'][^"']*(?:reveal|is-in)/i.test(allText);
const hasTransitionPlan = /transition plan|section-by-section/i.test(allText);
if (mode === "module") {
  add("Section Transitions", hasReveal ? "PASS" : "WARN", `mode=module, interactive transitions=${hasReveal}`, "Page-level section transitions are audited on the assembled page.");
} else if (sectionCount > 0 && hasScrollReveal) {
  add("Section Transitions", hasTransitionPlan ? "PASS" : "WARN", `${sectionCount} <section>(s), scroll/reveal cues detected`, hasTransitionPlan ? "Inline transition plan comment present." : "Verify an explicit Entrance/Exit/Reversal/Mobile/Reduced-Motion table exists in design docs or PR description.");
} else if (sectionCount === 0) {
  add("Section Transitions", "WARN", "0 <section> tags detected", "Likely a component module rather than a full page.");
} else {
  add("Section Transitions", "FAIL", `${sectionCount} <section>(s), no reveal/scroll-transition cues detected`, "Add intentional entrance and exit/handoff transitions between every section.");
}

// 4. Scroll direction reversal
const hasScrollDir = /ScrollTrigger|scrub\s*:|lastY|prevScroll|scrollY\s*[<>]|window\.scrollY|useScroll/.test(allText);
const hasOneShotLock = /unobserve\(/.test(allText) && !hasScrollDir;
if (mode === "module") {
  add("Scroll Reversal", "PASS", `mode=module (scroll direction verified on host page; local cues=${hasScrollDir})`);
} else if (hasScrollDir) {
  add("Scroll Reversal", "PASS", "Scroll-linked/direction-aware logic detected (scrollY/ScrollTrigger/scrub/useScroll)");
} else if (hasOneShotLock) {
  add("Scroll Reversal", "WARN", "IntersectionObserver unobserve() detected without scroll-direction tracking", "Confirm section transitions reverse cleanly when scrolling backwards.");
} else {
  add("Scroll Reversal", "WARN", "No explicit scroll-linked reversal logic found", "Verify reversible forward/backward scroll behavior in a real browser.");
}

// 5. Image editing tool selection provenance & authentic halftone check
const pyImgScripts = pyFiles.filter((f) => /\b(PIL|cv2|rembg|skimage)\b/.test(readText(f)));
const hasCssMasks = /clip-path|mask-image|mix-blend-mode/.test(allText);
const hasShaders = /ShaderMaterial|glsl|gl_FragColor|WebGL/i.test(allText);
const hasRealHalftone = /renderHalftone|HalftoneImage|fmStipple|amDot|getImageData/.test(allText);
const fakeCssHalftone = /halftone[^{]*\{[^}]*radial-gradient/i.test(allText);
const bareDataImg = (allText.match(/data:image\//g) || []).length;
const placeholderUrls = (allText.match(/via\.placeholder\.com|picsum\.photos|source\.unsplash\.com/gi) || []).length;
if (placeholderUrls > 0) {
  add("Image Tool & Assets", "FAIL", `${placeholderUrls} placeholder/unreliable image URL(s) detected`, "Use real user assets or 5-tier Image Fallback Engine.");
} else if (fakeCssHalftone) {
  add("Image Tool & Assets", "FAIL", "Fake CSS radial-gradient halftone pattern detected", "Replace CSS dots with components/halftone/ (WebGL GLSL + Canvas 2D pixel processing).");
} else if (pyImgScripts.length > 0) {
  add("Image Tool & Assets", "WARN", `${pyImgScripts.length} Python image-processing script(s) found (${pyImgScripts.map((f) => path.basename(f)).join(", ")})`, "Confirm AI image editing (e.g., Nano Banana) was checked first and Python is justified for batch/deterministic work.");
} else {
  add("Image Tool & Assets", "PASS", `0 Python image scripts, fakeCssHalftone=false, realHalftone=${hasRealHalftone}, cssMasks=${hasCssMasks}, shaders=${hasShaders}, embeddedImages=${bareDataImg}`);
}

// 6. Mobile & touch behavior
const hasViewport = /name=["']viewport["']/i.test(allText);
const hasMediaQueries = /@media\s*\([^)]*max-width|@media\s*\([^)]*min-width/.test(allText);
const hasTapTargets = /min-height:\s*(?:4[4-9]|[5-9]\d)px|min-w-\[44px\]|min-h-\[44px\]|inset:\s*-\d+px/.test(allText);
const hasSvhOrClamp = /\d+svh|clamp\(/.test(allText);
const isHtmlTarget = codeFiles.some((f) => /\.html?$/i.test(f));
if ((!isHtmlTarget || hasViewport) && hasMediaQueries && hasTapTargets) {
  add("Mobile & Touch", "PASS", `viewport=${hasViewport}, mediaQueries=${hasMediaQueries}, tapTargets>=44px=${hasTapTargets}, svh/clamp=${hasSvhOrClamp}`);
} else {
  add("Mobile & Touch", "WARN", `viewport=${hasViewport}, mediaQueries=${hasMediaQueries}, tapTargets>=44px=${hasTapTargets}, svh/clamp=${hasSvhOrClamp}`, "Verify 375px layout, zero horizontal overflow, and >=44px tap targets.");
}

// 7. Reduced-motion accessibility
const hasReducedMotion = /prefers-reduced-motion\s*:\s*reduce/.test(allText);
add("Reduced Motion", hasReducedMotion ? "PASS" : "FAIL", `prefers-reduced-motion: reduce present=${hasReducedMotion}`, hasReducedMotion ? "" : "Add @media (prefers-reduced-motion: reduce) fallbacks.");

// 8. Rule #0D Zero Technical Leakage & duplicate dependencies
const visibleHtml = codeFiles
  .filter((f) => /\.html?$/i.test(f))
  .map((f) => readText(f).replace(/<script[\s\S]*?<\/script>/gi, "").replace(/<style[\s\S]*?<\/style>/gi, "").replace(/<[^>]+>/g, " "))
  .join(" ");
const leakageHits = [];
for (const pat of [/\b\w+\.glb\b/i, /\b\w+\.gltf\b/i, /\bdrag to orbit\b/i, /\blorem ipsum\b/i]) {
  const m = visibleHtml.match(pat);
  if (m) leakageHits.push(m[0]);
}

let dupDeps = [];
if (pkgFiles.length > 0) {
  const pkg = JSON.parse(readText(pkgFiles[0]) || "{}");
  const deps = Object.keys({ ...pkg.dependencies, ...pkg.devDependencies });
  const animLibs = ["gsap", "framer-motion", "motion", "animejs", "@react-spring/web"].filter((d) => deps.includes(d));
  const scrollLibs = ["lenis", "@studio-freight/lenis", "locomotive-scroll"].filter((d) => deps.includes(d));
  if (animLibs.length > 1) dupDeps.push(`multiple animation engines: ${animLibs.join(", ")}`);
  if (scrollLibs.length > 1) dupDeps.push(`multiple scroll engines: ${scrollLibs.join(", ")}`);
}

if (leakageHits.length > 0 || dupDeps.length > 0) {
  add("Leakage & Dependencies", "FAIL", `leakage=[${leakageHits.join(", ")}], dupDeps=[${dupDeps.join("; ")}]`, "Remove customer-facing technical labels (Rule #0D) and keep one engine per job.");
} else {
  add("Leakage & Dependencies", "PASS", `0 visible leakage terms, 0 duplicate engines (${pkgFiles.length} package.json checked)`);
}

// 9. Named Design & Motion Rules (FCD Section 36 — non-breaking quality check)
const hasHoverGuard = /@media\s*\(\s*hover\s*:\s*hover\s*\)\s*and\s*\(\s*pointer\s*:\s*fine\s*\)/.test(allText);
const hasPressScale = /scale\(\s*0\.97\s*\)/.test(allText);
const hasOriginOrSoftEnter = /transformOrigin|transform-origin|scale\(\s*0\.95\s*\)/.test(allText);
const nmSignals = [hasHoverGuard, hasPressScale, hasOriginOrSoftEnter].filter(Boolean).length;
add(
  "Named Motion Rules (Sec 36)",
  nmSignals >= 2 ? "PASS" : "WARN",
  `hoverFineGuard=${hasHoverGuard}, activeScale097=${hasPressScale}, originOrScale095=${hasOriginOrSoftEnter}`,
  nmSignals >= 2 ? "" : "Consider adopting Section 36 tokens: @media (hover: hover) and (pointer: fine), :active scale(0.97), scale(0.95) entrances, and trigger-anchored transform-origin."
);

// 10. Anti-Slop Tells Audit (FCD Section 38.7 — 3+ tells = redesign section)
const slopTells = [];
const copyText = isHtmlTarget ? visibleHtml : allText;
if (/\bseamless(?:ly)?\b/i.test(copyText)) slopTells.push('buzzword "seamless"');
if (/\bnow in beta\b/i.test(copyText)) slopTells.push('"Now in beta" pill');
if (/✨/.test(copyText)) slopTells.push("decorative sparkle emoji");
if (/\banimate-pulse\b/.test(allText) && /status|live|online|dot/i.test(allText)) slopTells.push("blinking status dot");
if (/(?:10,000\+|50,000\+|100,000\+)\s*(?:happy\s+)?(?:users|customers)/i.test(copyText)) slopTells.push("generic unverified user-count stat");
if (/border-left\s*:\s*[3-6]px\s+solid/i.test(allText)) slopTells.push("colored left accent border on cards");
if (/\b(?:01|02|03)\b/.test(copyText) && isHtmlTarget && /<section/i.test(allText)) {
  const numHeadings = (visibleHtml.match(/\b0[1-6]\b/g) || []).length;
  if (numHeadings >= 3) slopTells.push("default 01/02/03 section numbering");
}
add(
  "Anti-Slop Tells (Sec 38.7)",
  slopTells.length >= 3 ? "FAIL" : slopTells.length > 0 ? "WARN" : "PASS",
  `${slopTells.length} tell(s) flagged${slopTells.length ? `: ${slopTells.join(", ")}` : ""}`,
  slopTells.length >= 3
    ? "3 or more AI-slop tells detected — redesign affected sections or document deliberate brand justification."
    : slopTells.length > 0
      ? "Verify flagged tell(s) are deliberate, documented brand decisions."
      : ""
);

// 11. Craft-Detail Checklist (FCD Section 38.11)
const hasTitleTag = !isHtmlTarget || /<title>[^<]+<\/title>/i.test(allText);
const hasOgPreview = !isHtmlTarget || /property=["']og:title["']/i.test(allText);
const hasTabularNums = /tabular-nums/.test(allText);
const hasNowrapBtn = /white-space\s*:\s*nowrap/.test(allText);
const stripsFocusOutline = /outline\s*:\s*(?:none|0)\s*;/.test(allText) && !/:focus-visible\s*\{[^}]*(?:outline|box-shadow)/s.test(allText);
const craftIssues = [];
if (!hasTitleTag) craftIssues.push("missing <title>");
if (!hasOgPreview) craftIssues.push("missing og:title social preview");
if (stripsFocusOutline) craftIssues.push("outline: none without :focus-visible ring");
if (!hasNowrapBtn) craftIssues.push("no white-space: nowrap button wrap guard");
add(
  "Craft-Detail Polish (Sec 38.11)",
  stripsFocusOutline ? "FAIL" : craftIssues.length === 0 ? "PASS" : "WARN",
  `title=${hasTitleTag}, ogPreview=${hasOgPreview}, tabularNums=${hasTabularNums}, nowrapButtons=${hasNowrapBtn}, focusSafe=${!stripsFocusOutline}`,
  craftIssues.length > 0 ? `Review: ${craftIssues.join("; ")}.` : ""
);

// 12. Duplicate view-transition-name Lint Check (FCD Section 39.2)
const vtCounts = new Map();
for (const m of allText.matchAll(/view-transition-name\s*:\s*([a-zA-Z0-9_-]+)/g)) {
  const name = m[1].trim();
  if (name === "none" || name === "match-element" || name === "inherit" || name === "initial") continue;
  vtCounts.set(name, (vtCounts.get(name) || 0) + 1);
}
const dupVtNames = Array.from(vtCounts.entries()).filter(([, count]) => count > 1).map(([name, count]) => `${name} (${count}x)`);
add(
  "View Transition Names (Sec 39.2)",
  dupVtNames.length > 0 ? "FAIL" : "PASS",
  dupVtNames.length > 0 ? `Duplicate view-transition-name(s): ${dupVtNames.join(", ")}` : `${vtCounts.size} unique view-transition-name(s), 0 duplicates`,
  dupVtNames.length > 0
    ? "Duplicate view-transition-name silently aborts View Transitions — use view-transition-name: match-element + view-transition-class for repeated cards."
    : ""
);

const summary = {
  target: targetPath,
  filesScanned: files.length,
  pass: results.filter((r) => r.status === "PASS").length,
  warn: results.filter((r) => r.status === "WARN").length,
  fail: results.filter((r) => r.status === "FAIL").length,
  results,
};

if (asJson) {
  console.log(JSON.stringify(summary, null, 2));
} else {
  console.log(`\n=== Gokulraj Implementation Audit: ${targetArg} (${files.length} file(s)) ===`);
  for (const r of results) {
    console.log(`[${r.status.padEnd(4)}] ${r.area}: ${r.evidence}`);
    if (r.note) console.log(`       ↳ ${r.note}`);
  }
  console.log(`\nSummary: ${summary.pass} PASS · ${summary.warn} WARN · ${summary.fail} FAIL\n`);
  console.log("Note: Static evidence alone does not replace rendered browser verification (forward/reverse scroll, 375px mobile, keyboard nav).");
}

process.exit(summary.fail > 0 ? 1 : 0);
