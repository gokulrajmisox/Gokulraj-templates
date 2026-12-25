#!/usr/bin/env node
/**
 * Gokulraj Templates — Collection Scanner & Registry Generator
 *
 * Recursively audits the preserved source directories, detects templates,
 * stacks, licenses, 3D/media/shader assets, SHA-256 duplicates, and writes
 * token-efficient JSON registries + category index manifests.
 *
 * Zero external dependencies — runs on Node.js >= 18.
 */

import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const ROOT = path.resolve(process.cwd());
const REGISTRY_DIR = path.join(ROOT, "registry");
const TEMPLATES_DIR = path.join(ROOT, "templates");
const ASSETS_DIR = path.join(ROOT, "assets");

const SOURCE_GROUPS = [
  "01-awwwards-clones",
  "02-apple-product",
  "03-fashion-agency",
  "04-gaming",
  "05-hidden-gems",
  "06-saas-modern",
  "07-new-batch",
];

const IGNORED_DIRS = new Set([
  "node_modules",
  ".next",
  "dist",
  "build",
  ".git",
  ".cache",
  ".turbo",
  ".vercel",
  ".parcel-cache",
  "coverage",
  ".svelte-kit",
  ".astro",
]);

const ASSET_EXT_MAP = {
  // 3D models
  ".glb": "models-3d",
  ".gltf": "models-3d",
  ".fbx": "models-3d",
  ".obj": "models-3d",
  ".bin": "models-3d",
  ".blend": "models-3d",
  // HDR environments
  ".hdr": "hdr-environments",
  ".exr": "hdr-environments",
  // Textures
  ".tif": "textures",
  ".tiff": "textures",
  ".ktx2": "textures",
  ".dds": "textures",
  // Shaders (tracked as reusable assets inside templates)
  ".glsl": "shaders",
  ".vert": "shaders",
  ".frag": "shaders",
  ".wgsl": "shaders",
  // Images
  ".png": "images",
  ".jpg": "images",
  ".jpeg": "images",
  ".webp": "images",
  ".avif": "images",
  ".ico": "images",
  // GIFs
  ".gif": "gifs",
  // Videos
  ".mp4": "videos",
  ".webm": "videos",
  ".mov": "videos",
  // Fonts
  ".woff": "fonts",
  ".woff2": "fonts",
  ".ttf": "fonts",
  ".otf": "fonts",
  // SVGs & Icons
  ".svg": "svgs-icons",
};

const CODE_EXTS = new Set([
  ".html",
  ".htm",
  ".css",
  ".scss",
  ".sass",
  ".less",
  ".js",
  ".mjs",
  ".cjs",
  ".jsx",
  ".ts",
  ".tsx",
  ".vue",
  ".svelte",
  ".astro",
  ".pug",
  ".mdx",
]);

const TEMPLATE_CATEGORIES = [
  "landing-pages",
  "portfolios",
  "saas-websites",
  "dashboards",
  "e-commerce",
  "editorial-websites",
  "experimental-websites",
  "3d-experiences",
  "interactive-storytelling",
];

const ASSET_CATEGORIES = [
  "images",
  "gifs",
  "videos",
  "models-3d",
  "textures",
  "hdr-environments",
  "fonts",
  "svgs-icons",
  "shaders",
];

function toPosix(p) {
  return p.split(path.sep).join("/");
}

function sha256Short(filePath) {
  const hash = crypto.createHash("sha256");
  const buf = fs.readFileSync(filePath);
  hash.update(buf);
  return hash.digest("hex");
}

function walkDir(dir, onFile) {
  let entries;
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    return;
  }
  for (const entry of entries) {
    if (entry.isDirectory()) {
      if (IGNORED_DIRS.has(entry.name)) continue;
      walkDir(path.join(dir, entry.name), onFile);
    } else if (entry.isFile()) {
      onFile(path.join(dir, entry.name), entry.name);
    }
  }
}

function detectLicense(templateDir, pkgJson) {
  const candidates = ["LICENSE", "LICENSE.md", "LICENSE.txt", "license", "license.md", "LICENCE", "COPYING"];
  let licenseFile = null;
  let license = "unknown";

  for (const name of candidates) {
    const full = path.join(templateDir, name);
    if (fs.existsSync(full) && fs.statSync(full).isFile()) {
      licenseFile = toPosix(path.relative(ROOT, full));
      try {
        const text = fs.readFileSync(full, "utf8").slice(0, 2000);
        if (/MIT License|Permission is hereby granted, free of charge/i.test(text)) {
          license = "MIT";
        } else if (/Apache License[\s\S]{0,40}2\.0/i.test(text)) {
          license = "Apache-2.0";
        } else if (/GNU GENERAL PUBLIC LICENSE[\s\S]{0,40}Version 3/i.test(text)) {
          license = "GPL-3.0";
        } else if (/GNU GENERAL PUBLIC LICENSE[\s\S]{0,40}Version 2/i.test(text)) {
          license = "GPL-2.0";
        } else if (/BSD 3-Clause|Redistribution and use in source and binary forms/i.test(text)) {
          license = "BSD";
        } else if (/ISC License/i.test(text)) {
          license = "ISC";
        } else if (/CC0 1\.0|Creative Commons Zero/i.test(text)) {
          license = "CC0-1.0";
        } else if (/Creative Commons/i.test(text)) {
          license = "CC-unspecified";
        } else if (/Unlicense/i.test(text)) {
          license = "Unlicense";
        } else {
          license = "custom-see-file";
        }
      } catch {
        license = "custom-see-file";
      }
      break;
    }
  }

  if (license === "unknown" && pkgJson && typeof pkgJson.license === "string" && pkgJson.license.trim()) {
    license = pkgJson.license.trim();
  }

  return { license, licenseFile };
}

function classifyLicenseStatus(license) {
  const permissive = new Set(["MIT", "Apache-2.0", "BSD", "BSD-2-Clause", "BSD-3-Clause", "ISC", "Unlicense", "CC0-1.0"]);
  if (permissive.has(license)) return "permissive";
  if (license === "GPL-3.0" || license === "GPL-2.0") return "copyleft";
  if (license === "unknown") return "unverified";
  return "review-required";
}

function detectStack(pkgJson, exts, hasShaders, has3DModels) {
  const deps = {
    ...(pkgJson?.dependencies || {}),
    ...(pkgJson?.devDependencies || {}),
  };
  const depKeys = Object.keys(deps);
  const hasDep = (re) => depKeys.some((k) => re.test(k));

  const stack = new Set();
  const animationLibs = new Set();
  const threeDLibs = new Set();

  if (hasDep(/^next$/)) stack.add("Next.js");
  if (hasDep(/^react$/)) stack.add("React");
  if (hasDep(/^vite$/)) stack.add("Vite");
  if (hasDep(/^astro$/) || exts.has(".astro")) stack.add("Astro");
  if (hasDep(/^vue$/) || exts.has(".vue")) stack.add("Vue");
  if (hasDep(/^svelte$/) || exts.has(".svelte")) stack.add("Svelte");
  if (hasDep(/^solid-js$/)) stack.add("SolidJS");
  if (hasDep(/^gatsby$/)) stack.add("Gatsby");
  if (hasDep(/^tailwindcss$/)) stack.add("Tailwind CSS");
  if (hasDep(/^typescript$/) || exts.has(".ts") || exts.has(".tsx")) stack.add("TypeScript");
  if (exts.has(".scss") || exts.has(".sass")) stack.add("SCSS");
  if (hasDep(/^@prismicio/)) stack.add("Prismic");

  if (hasDep(/^three$/)) {
    stack.add("Three.js");
    threeDLibs.add("three");
  }
  if (hasDep(/^@react-three\/fiber$/)) {
    stack.add("R3F");
    threeDLibs.add("@react-three/fiber");
  }
  if (hasDep(/^@react-three\/drei$/)) {
    stack.add("Drei");
    threeDLibs.add("@react-three/drei");
  }
  if (hasDep(/^@react-three\/postprocessing$|^postprocessing$/)) {
    threeDLibs.add("postprocessing");
  }
  if (hasDep(/^ogl$/)) {
    stack.add("OGL");
    threeDLibs.add("ogl");
  }
  if (hasDep(/^curtainsjs$|^gpu-curtains$/)) {
    stack.add("CurtainsJS");
    threeDLibs.add("curtainsjs");
  }
  if (hasDep(/^webgi$/)) {
    stack.add("WebGI");
    threeDLibs.add("webgi");
  }
  if (hasDep(/^@splinetool/)) {
    stack.add("Spline");
    threeDLibs.add("spline");
  }
  if (hasDep(/^cannon|^@react-three\/rapier|^@dimforge\/rapier|^matter-js$/)) {
    threeDLibs.add("physics");
  }
  if (hasShaders) {
    stack.add("GLSL");
    threeDLibs.add("glsl");
  }
  if (has3DModels) {
    threeDLibs.add("3d-assets");
  }

  if (hasDep(/^gsap$/)) {
    stack.add("GSAP");
    animationLibs.add("gsap");
  }
  if (hasDep(/^framer-motion$|^motion$/)) {
    stack.add("Framer Motion");
    animationLibs.add("framer-motion");
  }
  if (hasDep(/^lenis$|^@studio-freight\/lenis$/)) {
    stack.add("Lenis");
    animationLibs.add("lenis");
  }
  if (hasDep(/^locomotive-scroll$/)) {
    stack.add("Locomotive Scroll");
    animationLibs.add("locomotive-scroll");
  }
  if (hasDep(/^@barba\/core$/)) {
    stack.add("Barba.js");
    animationLibs.add("barba.js");
  }
  if (hasDep(/^swiper$/)) {
    animationLibs.add("swiper");
  }
  if (hasDep(/^scrollmagic$/)) {
    animationLibs.add("scrollmagic");
  }

  if (stack.size === 0 && exts.has(".html")) stack.add("HTML/CSS/JS");

  return {
    stack: [...stack],
    animationLibs: [...animationLibs],
    threeDLibs: [...threeDLibs],
  };
}

function categorizeTemplate(name, sourceGroup, stack, assetCounts, description) {
  const hay = `${name} ${sourceGroup} ${description}`.toLowerCase();
  const has3D =
    assetCounts["models-3d"] > 0 ||
    stack.includes("R3F") ||
    stack.includes("Three.js") ||
    stack.includes("OGL") ||
    stack.includes("WebGI") ||
    stack.includes("Spline") ||
    /(3d|webgl|webgpu|shader|fluid|raymarch|splat|drone|glb|gltf)/.test(hay);

  let primary = "landing-pages";
  const secondary = new Set();

  if (/(dashboard|admin|analytics|metrics)/.test(hay)) {
    primary = "dashboards";
  } else if (/(ecommerce|e-commerce|shop|store|grocery|vestiaire|beverage|soda|drink|milk|cologne|adidas|fashion|shoe)/.test(hay)) {
    primary = "e-commerce";
  } else if (/(portfolio|folio|personal|resume|bizarro|dennis-snellenberg|cynthia-ugwu|bruno-)/.test(hay)) {
    primary = "portfolios";
  } else if (/(blog|editorial|magazine|casestudy|case-study|paper|miranda|story|narrative|musee|gallery)/.test(hay)) {
    primary = "editorial-websites";
  } else if (/(scrollytelling|scroll-rig|scroll-text|horizontal-scroll|cinematic-scroll|jesko|vision-pro|cyberfiction|magma|barba|transition)/.test(hay)) {
    primary = "interactive-storytelling";
  } else if (sourceGroup === "06-saas-modern" || /(saas|linear|vercel|stripe|brainwave|xora|raft|magicui|motion-primitives|react-bits|animate-ui|cruip|satus)/.test(hay)) {
    primary = "saas-websites";
  } else if (sourceGroup === "05-hidden-gems" || /(fluid|shader|splat|raymarch|glnoise|particle|holographic|morphing|distortion|akella|codrops|laboratory|sketches|game|fps)/.test(hay)) {
    primary = "experimental-websites";
  } else if (sourceGroup === "02-apple-product" || sourceGroup === "04-gaming" || has3D) {
    primary = "3d-experiences";
  } else {
    primary = "landing-pages";
  }

  if (has3D && primary !== "3d-experiences") secondary.add("3d-experiences");
  if (/(gsap|lenis|locomotive|scroll|story)/.test(hay) && primary !== "interactive-storytelling") {
    secondary.add("interactive-storytelling");
  }
  if (/(agency|studio|fashion)/.test(hay) && primary !== "editorial-websites") {
    secondary.add("editorial-websites");
  }
  if (sourceGroup === "04-gaming" && primary !== "experimental-websites") {
    secondary.add("experimental-websites");
  }

  return { primary, secondary: [...secondary] };
}

function detectReusableType(name, stack, pkgJson) {
  const hay = `${name} ${pkgJson?.description || ""}`.toLowerCase();
  if (/(magicui|react-bits|motion-primitives|animate-ui|background-snippets|nextjs-animated-components|glnoise|vanta-3d-backgrounds|liquid-glass-react)/.test(hay)) {
    return "component-library";
  }
  if (/(shader|fluid|raymarch|distortion|hover|transition|particle|noise|morphing|kinetic|mask-scroll|splat)/.test(hay)) {
    return "shader-demo";
  }
  if (stack.includes("R3F") || stack.includes("WebGI") || stack.includes("Three.js")) {
    return "3d-showcase";
  }
  return "template";
}

function extractDescription(templateDir, pkgJson, name) {
  if (pkgJson?.description && typeof pkgJson.description === "string") {
    const cleaned = pkgJson.description.replace(/\s+/g, " ").trim();
    if (cleaned.length > 8) return cleaned.slice(0, 140);
  }
  for (const r of ["README.md", "readme.md", "README.txt"]) {
    const full = path.join(templateDir, r);
    if (!fs.existsSync(full)) continue;
    try {
      const lines = fs.readFileSync(full, "utf8").split(/\r?\n/);
      for (const raw of lines) {
        const line = raw.trim();
        if (!line || line.startsWith("#") || line.startsWith("!") || line.startsWith("[!") || line.startsWith("<") || line.startsWith("```") || line.startsWith("---")) continue;
        const plain = line.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/[*_`]/g, "").trim();
        if (plain.length > 16) return plain.slice(0, 140);
      }
    } catch {
      // ignore
    }
  }
  return `Frontend template: ${name.replace(/[-_]+/g, " ")}`;
}

function findEntryFiles(relFiles) {
  const preferred = [
    /^index\.html$/i,
    /^main\.(tsx|jsx|ts|js)$/i,
    /^style\.css$/i,
    /^src\/App\.(tsx|jsx|ts|js)$/i,
    /^src\/main\.(tsx|jsx|ts|js)$/i,
    /^src\/app\/page\.(tsx|jsx|ts|js)$/i,
    /^app\/page\.(tsx|jsx|ts|js)$/i,
    /^pages\/index\.(tsx|jsx|ts|js)$/i,
    /^src\/pages\/index\.(astro|tsx|jsx|ts|js)$/i,
    /^src\/index\.(js|ts|jsx|tsx)$/i,
  ];
  const found = [];
  for (const re of preferred) {
    const match = relFiles.find((f) => re.test(f));
    if (match && !found.includes(match)) found.push(match);
    if (found.length >= 4) break;
  }
  if (found.length === 0) {
    for (const f of relFiles) {
      if (/\.(html|tsx|jsx|astro|vue|svelte)$/i.test(f)) {
        found.push(f);
        if (found.length >= 3) break;
      }
    }
  }
  return found;
}

function expandMultiWorldRepo(group, name, fullPath) {
  // Detect multi-world showcase repositories like dioramas-main (src/core/worlds.js + examples/<slug>/)
  const worldsFile = path.join(fullPath, "src", "core", "worlds.js");
  const examplesDir = path.join(fullPath, "examples");
  if (!fs.existsSync(worldsFile) || !fs.existsSync(examplesDir)) return null;

  const worldsSrc = fs.readFileSync(worldsFile, "utf8");
  const worldRe = /\{\s*slug:\s*'([^']+)',\s*name:\s*'([^']+)',\s*line:\s*'([^']+)'/g;
  const worldMeta = new Map();
  let m;
  while ((m = worldRe.exec(worldsSrc)) !== null) {
    worldMeta.set(m[1], { name: m[2], line: m[3] });
  }

  const worldCategoryMap = {
    horologie: { primary: "e-commerce", secondary: ["3d-experiences", "interactive-storytelling"] },
    nocturne: { primary: "e-commerce", secondary: ["3d-experiences", "interactive-storytelling"] },
    sucre: { primary: "e-commerce", secondary: ["3d-experiences", "interactive-storytelling"] },
    velocity: { primary: "e-commerce", secondary: ["3d-experiences", "interactive-storytelling"] },
    racer: { primary: "e-commerce", secondary: ["3d-experiences", "interactive-storytelling"] },
    lithos: { primary: "e-commerce", secondary: ["3d-experiences", "interactive-storytelling"] },
    ember: { primary: "e-commerce", secondary: ["3d-experiences", "interactive-storytelling"] },
    terrarium: { primary: "e-commerce", secondary: ["3d-experiences", "interactive-storytelling"] },
    reliquary: { primary: "editorial-websites", secondary: ["3d-experiences", "interactive-storytelling"] },
    florae: { primary: "editorial-websites", secondary: ["3d-experiences", "interactive-storytelling"] },
    gambit: { primary: "editorial-websites", secondary: ["3d-experiences", "interactive-storytelling"] },
    koen: { primary: "editorial-websites", secondary: ["3d-experiences", "interactive-storytelling"] },
    monolith: { primary: "portfolios", secondary: ["3d-experiences", "interactive-storytelling"] },
    abyssal: { primary: "interactive-storytelling", secondary: ["3d-experiences"] },
    artemis: { primary: "interactive-storytelling", secondary: ["3d-experiences"] },
    atlas: { primary: "interactive-storytelling", secondary: ["3d-experiences"] },
    keeper: { primary: "interactive-storytelling", secondary: ["3d-experiences"] },
    koi: { primary: "interactive-storytelling", secondary: ["3d-experiences"] },
    lowfreq: { primary: "interactive-storytelling", secondary: ["3d-experiences"] },
    hangar: { primary: "3d-experiences", secondary: ["experimental-websites", "interactive-storytelling"] },
  };

  const results = [];
  const entries = fs.readdirSync(examplesDir, { withFileTypes: true });
  for (const e of entries) {
    if (!e.isDirectory() || e.name.startsWith("_")) continue;
    const slug = e.name;
    const worldDir = path.join(examplesDir, slug);
    const meta = worldMeta.get(slug) || { name: slug, line: "" };

    // Extract concise brand line from docs/briefs/<slug>.md (avoid repeating world name)
    let briefLine = "";
    const briefPath = path.join(fullPath, "docs", "briefs", `${slug}.md`);
    if (fs.existsSync(briefPath)) {
      const briefText = fs.readFileSync(briefPath, "utf8");
      const brandMatch = briefText.match(/Brand:\s*(.+)/);
      if (brandMatch) {
        briefLine = brandMatch[1]
          .replace(/[*_`]/g, "")
          .replace(new RegExp(`^${meta.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*[—–-]\\s*`, "i"), "")
          .trim();
      }
    }

    const descBase = briefLine
      ? `${meta.name}: ${briefLine} (${meta.line})`
      : `${meta.name} — ${meta.line}`;

    const extraAssetDirs = [];
    const modelDir = path.join(fullPath, "public", "models", slug);
    const imgDir = path.join(fullPath, "public", "img", slug);
    if (fs.existsSync(modelDir)) extraAssetDirs.push(modelDir);
    if (fs.existsSync(imgDir)) extraAssetDirs.push(imgDir);

    const previewAbs = path.join(fullPath, "docs", "media", `${slug}.jpg`);
    const previewRel = fs.existsSync(previewAbs) ? toPosix(path.relative(ROOT, previewAbs)) : null;

    results.push({
      group,
      name: `dioramas-${slug}`,
      displayName: `${meta.name} (Dioramas)`,
      fullPath: worldDir,
      parentRepoPath: fullPath,
      sharedCorePath: toPosix(path.relative(ROOT, path.join(fullPath, "src", "core"))),
      extraAssetDirs,
      extraAssetFiles: previewAbs && fs.existsSync(previewAbs) ? [previewAbs] : [],
      overrideDescription: descBase.slice(0, 155),
      overrideCategory: worldCategoryMap[slug] || { primary: "3d-experiences", secondary: ["interactive-storytelling"] },
      previewPath: previewRel,
    });
  }
  return results.length > 0 ? results : null;
}

function scan() {
  fs.mkdirSync(REGISTRY_DIR, { recursive: true });

  const templates = [];
  const assets = [];
  const seenIds = new Map();
  const folderNameMap = new Map();
  const hashMap = new Map();

  let totalScannedFiles = 0;
  let totalScannedBytes = 0;

  const projectDirs = [];
  for (const group of SOURCE_GROUPS) {
    const groupPath = path.join(ROOT, group);
    if (!fs.existsSync(groupPath)) continue;
    const entries = fs.readdirSync(groupPath, { withFileTypes: true });
    for (const e of entries) {
      if (e.isDirectory()) {
        const full = path.join(groupPath, e.name);
        const expanded = expandMultiWorldRepo(group, e.name, full);
        if (expanded) {
          projectDirs.push(...expanded);
        } else {
          projectDirs.push({ group, name: e.name, fullPath: full });
        }
      }
    }
  }
  const refPath = path.join(ROOT, "awesome-landing-pages-ref");
  if (fs.existsSync(refPath)) {
    projectDirs.push({ group: "awesome-landing-pages-ref", name: "awesome-landing-pages-ref", fullPath: refPath });
  }

  for (const proj of projectDirs) {
    const relTemplatePath = toPosix(path.relative(ROOT, proj.fullPath));
    let baseId = proj.name.toLowerCase().replace(/[^a-z0-9-]+/g, "-");
    const count = (seenIds.get(baseId) || 0) + 1;
    seenIds.set(baseId, count);
    const id = count > 1 ? `${baseId}-${proj.group.slice(0, 2)}` : baseId;

    if (!folderNameMap.has(proj.name)) folderNameMap.set(proj.name, []);
    folderNameMap.get(proj.name).push(relTemplatePath);

    let pkgJson = null;
    const pkgPath = path.join(proj.parentRepoPath || proj.fullPath, "package.json");
    if (fs.existsSync(pkgPath)) {
      try {
        pkgJson = JSON.parse(fs.readFileSync(pkgPath, "utf8"));
      } catch {
        pkgJson = null;
      }
    }

    const exts = new Set();
    const relFiles = [];
    const assetCounts = {};
    for (const cat of ASSET_CATEGORIES) assetCounts[cat] = 0;
    let fileCount = 0;
    let sizeBytes = 0;
    let codeFileCount = 0;
    let usesInlineGlsl = false;
    let usesRapier = false;
    const templateAssetIds = [];

    const indexFile = (fullFile, fileName, baseDirForRel) => {
      let stat;
      try {
        stat = fs.statSync(fullFile);
      } catch {
        return;
      }
      fileCount++;
      sizeBytes += stat.size;
      totalScannedFiles++;
      totalScannedBytes += stat.size;

      const relFromTemplate = toPosix(path.relative(baseDirForRel, fullFile));
      const relFromRoot = toPosix(path.relative(ROOT, fullFile));
      const ext = path.extname(fileName).toLowerCase();
      if (ext) exts.add(ext);
      if (CODE_EXTS.has(ext)) {
        codeFileCount++;
        if (proj.parentRepoPath && ext === ".js") {
          try {
            const src = fs.readFileSync(fullFile, "utf8");
            if (/ShaderMaterial|onBeforeCompile|glsl/i.test(src)) usesInlineGlsl = true;
            if (/rapier/i.test(src)) usesRapier = true;
          } catch {
            // ignore
          }
        }
      }
      if (baseDirForRel === proj.fullPath && relFiles.length < 300) relFiles.push(relFromTemplate);

      const assetCat = ASSET_EXT_MAP[ext];
      if (assetCat) {
        assetCounts[assetCat] = (assetCounts[assetCat] || 0) + 1;
        let hash = null;
        if (stat.size <= 100 * 1024 * 1024) {
          try {
            hash = sha256Short(fullFile);
          } catch {
            hash = null;
          }
        }
        const assetId = `${id}:${toPosix(relFromTemplate)}`;
        templateAssetIds.push(assetId);
        const assetRec = {
          id: assetId,
          name: fileName,
          category: assetCat,
          ext,
          path: relFromRoot,
          sizeBytes: stat.size,
          sha256: hash ? hash.slice(0, 16) : null,
          templateId: id,
          sourceGroup: proj.group,
        };
        assets.push(assetRec);
        if (hash) {
          if (!hashMap.has(hash)) hashMap.set(hash, []);
          hashMap.get(hash).push({ path: relFromRoot, sizeBytes: stat.size, category: assetCat, templateId: id });
        }
      }
    };

    walkDir(proj.fullPath, (fullFile, fileName) => indexFile(fullFile, fileName, proj.fullPath));
    if (proj.extraAssetDirs) {
      for (const extraDir of proj.extraAssetDirs) {
        walkDir(extraDir, (fullFile, fileName) => indexFile(fullFile, fileName, proj.parentRepoPath));
      }
    }
    if (proj.extraAssetFiles) {
      for (const extraFile of proj.extraAssetFiles) {
        indexFile(extraFile, path.basename(extraFile), proj.parentRepoPath);
      }
    }

    const { license, licenseFile } = detectLicense(proj.parentRepoPath || proj.fullPath, pkgJson);
    const licenseStatus = classifyLicenseStatus(license);
    const { stack, animationLibs, threeDLibs } = detectStack(
      pkgJson,
      exts,
      assetCounts["shaders"] > 0 || usesInlineGlsl,
      assetCounts["models-3d"] > 0
    );
    if (proj.parentRepoPath && !usesRapier) {
      const pIdx = threeDLibs.indexOf("physics");
      if (pIdx !== -1) threeDLibs.splice(pIdx, 1);
    }
    const description = proj.overrideDescription || extractDescription(proj.fullPath, pkgJson, proj.name);
    const { primary, secondary } = proj.overrideCategory || categorizeTemplate(proj.name, proj.group, stack, assetCounts, description);
    const reusableType = proj.group === "awesome-landing-pages-ref" ? "reference" : detectReusableType(proj.name, stack, pkgJson);
    const entryFiles = findEntryFiles(relFiles);

    // Attach license status to this template's assets
    for (let i = assets.length - templateAssetIds.length; i < assets.length; i++) {
      assets[i].license = license;
      assets[i].licenseStatus = licenseStatus;
    }

    templates.push({
      id,
      name: proj.displayName || proj.name,
      sourceGroup: proj.group,
      path: relTemplatePath,
      ...(proj.sharedCorePath ? { sharedCorePath: proj.sharedCorePath } : {}),
      category: primary,
      secondaryCategories: secondary,
      reusableType,
      description,
      stack,
      animationLibs,
      threeDLibs,
      hasPackageJson: Boolean(pkgJson),
      entryFiles,
      fileCount,
      codeFileCount,
      sizeBytes,
      assetCounts,
      assetCount: templateAssetIds.length,
      license,
      licenseFile,
      licenseStatus,
      hasPreview: Boolean(proj.previewPath),
      previewPath: proj.previewPath || null,
    });
  }

  // Sort deterministically
  templates.sort((a, b) => a.id.localeCompare(b.id));
  assets.sort((a, b) => a.path.localeCompare(b.path));

  // Build duplicate report
  const duplicateAssets = [];
  let wastedDuplicateBytes = 0;
  for (const [hash, items] of hashMap.entries()) {
    if (items.length > 1) {
      wastedDuplicateBytes += items[0].sizeBytes * (items.length - 1);
      duplicateAssets.push({
        sha256: hash.slice(0, 16),
        count: items.length,
        sizeBytes: items[0].sizeBytes,
        category: items[0].category,
        files: items.map((i) => i.path),
      });
    }
  }
  duplicateAssets.sort((a, b) => b.sizeBytes * (b.count - 1) - a.sizeBytes * (a.count - 1));

  const duplicateTemplateNames = [];
  for (const [name, paths] of folderNameMap.entries()) {
    if (paths.length > 1) {
      duplicateTemplateNames.push({ name, paths });
    }
  }

  // Categories index
  const categories = {};
  for (const cat of TEMPLATE_CATEGORIES) {
    const items = templates.filter((t) => t.category === cat);
    const secItems = templates.filter((t) => t.secondaryCategories.includes(cat));
    categories[cat] = {
      count: items.length,
      secondaryCount: secItems.length,
      templates: items.map((t) => t.id),
    };
  }

  // Reusable components / libraries
  const components = templates
    .filter((t) => t.reusableType === "component-library" || t.reusableType === "shader-demo")
    .map((t) => ({
      id: t.id,
      name: t.name,
      type: t.reusableType,
      path: t.path,
      stack: t.stack,
      description: t.description,
      license: t.license,
      licenseStatus: t.licenseStatus,
    }));

  // Asset breakdown
  const assetBreakdown = {};
  for (const cat of ASSET_CATEGORIES) {
    const items = assets.filter((a) => a.category === cat);
    assetBreakdown[cat] = {
      count: items.length,
      sizeBytes: items.reduce((s, a) => s + a.sizeBytes, 0),
    };
  }

  // License breakdown
  const licenseBreakdown = {};
  for (const t of templates) {
    licenseBreakdown[t.license] = (licenseBreakdown[t.license] || 0) + 1;
  }

  const stats = {
    generatedAt: new Date().toISOString(),
    project: "Gokulraj Templates",
    totalTemplates: templates.length,
    totalAssets: assets.length,
    totalScannedFiles,
    totalScannedBytes,
    totalReusableImplementations: components.length,
    templatesWith3D: templates.filter((t) => t.threeDLibs.length > 0).length,
    templatesWithAnimation: templates.filter((t) => t.animationLibs.length > 0).length,
    templatesMissingPreviews: templates.filter((t) => !t.hasPreview).length,
    duplicateAssetGroups: duplicateAssets.length,
    wastedDuplicateBytes,
    duplicateTemplateNames: duplicateTemplateNames.length,
    assetBreakdown,
    licenseBreakdown,
    licenseStatusBreakdown: {
      permissive: templates.filter((t) => t.licenseStatus === "permissive").length,
      copyleft: templates.filter((t) => t.licenseStatus === "copyleft").length,
      "review-required": templates.filter((t) => t.licenseStatus === "review-required").length,
      unverified: templates.filter((t) => t.licenseStatus === "unverified").length,
    },
  };

  // Ultra-compact index for minimum token usage in AI agent discovery
  const compactIndex = templates.map((t) => ({
    id: t.id,
    name: t.name,
    cat: t.category,
    sec: t.secondaryCategories,
    type: t.reusableType,
    stack: t.stack.slice(0, 6),
    assets3d: t.assetCounts["models-3d"] + t.assetCounts["hdr-environments"],
    has3D: t.threeDLibs.length > 0,
    hasAnim: t.animationLibs.length > 0,
    lic: t.license,
    licStatus: t.licenseStatus,
    path: t.path,
    desc: t.description.slice(0, 125),
  }));

  // Write JSON registries
  fs.writeFileSync(path.join(REGISTRY_DIR, "templates.json"), JSON.stringify(templates, null, 2));
  fs.writeFileSync(path.join(REGISTRY_DIR, "templates-index.json"), JSON.stringify(compactIndex, null, 2));
  fs.writeFileSync(path.join(REGISTRY_DIR, "assets.json"), JSON.stringify(assets, null, 2));
  fs.writeFileSync(path.join(REGISTRY_DIR, "components.json"), JSON.stringify(components, null, 2));
  fs.writeFileSync(path.join(REGISTRY_DIR, "categories.json"), JSON.stringify(categories, null, 2));
  fs.writeFileSync(
    path.join(REGISTRY_DIR, "duplicates.json"),
    JSON.stringify({ duplicateAssets, duplicateTemplateNames }, null, 2)
  );
  fs.writeFileSync(path.join(REGISTRY_DIR, "stats.json"), JSON.stringify(stats, null, 2));

  // Generate category README manifests under templates/ and assets/
  fs.mkdirSync(TEMPLATES_DIR, { recursive: true });
  fs.mkdirSync(ASSETS_DIR, { recursive: true });

  for (const cat of TEMPLATE_CATEGORIES) {
    const dir = path.join(TEMPLATES_DIR, cat);
    fs.mkdirSync(dir, { recursive: true });
    const items = templates.filter((t) => t.category === cat);
    const lines = [
      `# ${cat.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())}`,
      "",
      `> **${items.length} primary templates** indexed here without duplicating source files.`,
      `> Use \`npm run search -- --category ${cat}\` for token-efficient lookup.`,
      "",
      "| ID | Stack | 3D/HDR | License | Source Path | Description |",
      "|---|---|---|---|---|---|",
      ...items.map(
        (t) =>
          `| \`${t.id}\` | ${t.stack.slice(0, 4).join(", ") || "—"} | ${t.assetCounts["models-3d"] + t.assetCounts["hdr-environments"]} | ${t.license} | [\`${t.path}\`](../../${t.path}) | ${t.description.replace(/\|/g, "\\|").slice(0, 80)} |`
      ),
      "",
    ];
    if (items.length === 0) {
      lines.push("_No primary templates currently categorized here. Check `secondaryCategories` in `registry/templates.json`._", "");
    }
    fs.writeFileSync(path.join(dir, "README.md"), lines.join("\n"));
  }

  for (const cat of ASSET_CATEGORIES) {
    const dir = path.join(ASSETS_DIR, cat);
    fs.mkdirSync(dir, { recursive: true });
    const items = assets.filter((a) => a.category === cat);
    const totalMB = (items.reduce((s, a) => s + a.sizeBytes, 0) / (1024 * 1024)).toFixed(2);
    const lines = [
      `# Asset Category: ${cat}`,
      "",
      `> **${items.length} assets** (${totalMB} MB) mapped directly to their owning templates.`,
      `> Use \`npm run search -- --assets ${cat}\` to filter without loading full manifests.`,
      "",
    ];
    if (items.length === 0) {
      lines.push(
        `_0 \`.${cat}\` files are bundled in this repository snapshot._`,
        "",
        "This snapshot focuses on source code, 3D models (`.glb`/`.gltf`/`.fbx`/`.obj`/`.blend`), HDR environments (`.hdr`/`.exr`), textures (`.tif`), and GLSL shaders.",
        "See `ASSETS-MAP.md` for historical asset references from the upstream archive.",
        ""
      );
    } else {
      const sample = items.slice(0, 200);
      lines.push(
        "| Name | Template | Size (KB) | License | Path |",
        "|---|---|---|---|---|",
        ...sample.map(
          (a) =>
            `| \`${a.name}\` | \`${a.templateId}\` | ${(a.sizeBytes / 1024).toFixed(1)} | ${a.license} | [\`${a.path}\`](../../${a.path}) |`
        ),
        ""
      );
      if (items.length > sample.length) {
        lines.push(`_Showing first ${sample.length} of ${items.length}. Query \`registry/assets.json\` or \`npm run search -- --assets ${cat}\` for the full list._`, "");
      }
    }
    fs.writeFileSync(path.join(dir, "README.md"), lines.join("\n"));
  }

  console.log("=== Gokulraj Templates Scan Complete ===");
  console.log(`Templates discovered: ${stats.totalTemplates}`);
  console.log(`Assets discovered:    ${stats.totalAssets}`);
  console.log(`Reusable components/demos: ${stats.totalReusableImplementations}`);
  console.log(`Duplicate asset groups: ${stats.duplicateAssetGroups} (${(wastedDuplicateBytes / (1024 * 1024)).toFixed(2)} MB redundant)`);
  console.log(`Duplicate folder names: ${stats.duplicateTemplateNames}`);
  console.log(`License status: permissive=${stats.licenseStatusBreakdown.permissive}, copyleft=${stats.licenseStatusBreakdown.copyleft}, review=${stats.licenseStatusBreakdown["review-required"]}, unverified=${stats.licenseStatusBreakdown.unverified}`);
}

scan();
