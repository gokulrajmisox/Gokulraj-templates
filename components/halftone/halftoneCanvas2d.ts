/**
 * Gokulraj Templates — Canvas 2D Pixel-Level Halftone Fallback
 * Real software image-processing fallback when WebGL is unavailable or lost.
 * Uses source pixel ImageData luminance sampling, ordered/stochastic stippling,
 * rotated screen grids, and ink/paper grain — NEVER CSS radial-gradient dots.
 *
 * Zero runtime dependencies.
 */

import type { ResolvedHalftoneOptions } from "./types";

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "").trim();
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean.padEnd(6, "0").slice(0, 6);
  const n = Number.parseInt(full, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

function hash21(x: number, y: number): number {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

function applyContrast(v: number, c: number): number {
  return clamp((v - 0.5) * c + 0.5, 0, 1);
}

// 4x4 Bayer matrix for ordered dithering in fallback FM/threshold modes
const BAYER_4 = [
  0 / 16, 8 / 16, 2 / 16, 10 / 16,
  12 / 16, 4 / 16, 14 / 16, 6 / 16,
  3 / 16, 11 / 16, 1 / 16, 9 / 16,
  15 / 16, 7 / 16, 13 / 16, 5 / 16,
];

function transitionFactor(
  x: number,
  y: number,
  w: number,
  h: number,
  opt: ResolvedHalftoneOptions,
): number {
  const u = x / Math.max(1, w);
  const v = y / Math.max(1, h);
  let t = v;
  if (opt.transitionDirection === "bottom-to-top") t = 1 - v;
  else if (opt.transitionDirection === "left-to-right") t = u;
  else if (opt.transitionDirection === "right-to-left") t = 1 - u;
  else if (opt.transitionDirection === "radial") {
    const dx = u - 0.5;
    const dy = (v - 0.5) * (h / Math.max(1, w));
    t = Math.hypot(dx, dy) * 1.45;
  } else if (opt.transitionDirection.startsWith("corner-")) {
    const ax = opt.transitionDirection.endsWith("r") ? 0.86 : 0.14;
    const ay = opt.transitionDirection.includes("-b") ? 0.84 : 0.16;
    t = Math.hypot(u - ax, (v - ay) * (h / Math.max(1, w))) * 1.18;
  }
  const span = Math.max(0.02, opt.transitionEnd - opt.transitionStart);
  return clamp((t - opt.transitionStart) / span, 0, 1);
}

export function renderHalftoneCanvas2D(
  canvas: HTMLCanvasElement,
  source: HTMLImageElement | ImageBitmap | HTMLCanvasElement,
  opt: ResolvedHalftoneOptions,
): void {
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return;

  const w = canvas.width;
  const h = canvas.height;
  if (w === 0 || h === 0) return;

  // Read original image pixels at target canvas resolution
  const srcCanvas = document.createElement("canvas");
  srcCanvas.width = w;
  srcCanvas.height = h;
  const sctx = srcCanvas.getContext("2d", { willReadFrequently: true });
  if (!sctx) return;
  sctx.drawImage(source, 0, 0, w, h);
  const srcImg = sctx.getImageData(0, 0, w, h);
  const srcData = srcImg.data;

  const [ir, ig, ib] = hexToRgb(opt.inkColor);
  const [sr, sg, sb] = hexToRgb(opt.secondaryInk);
  const [pr, pg, pb] = hexToRgb(opt.paperColor);

  const cellPx = Math.max(3, Math.min(w, h) / Math.max(18, opt.frequency));
  const outImg = ctx.createImageData(w, h);
  const out = outImg.data;

  // Fill pixel buffer directly for pixel-level FM / Threshold / Gradient
  if (opt.style === "fm" || opt.style === "threshold" || opt.style === "gradient") {
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const idx = (y * w + x) * 4;
        const r = srcData[idx] / 255;
        const g = srcData[idx + 1] / 255;
        const b = srcData[idx + 2] / 255;
        const a = srcData[idx + 3];

        const lum = applyContrast(0.299 * r + 0.587 * g + 0.114 * b, opt.contrast);
        const dark = 1 - lum;
        const bayer = BAYER_4[(y & 3) * 4 + (x & 3)];
        const jitter = hash21(x, y);
        const grain = (jitter - 0.5) * opt.grain * 26;

        let rr = pr;
        let gg = pg;
        let bb = pb;

        if (opt.style === "threshold") {
          const split = dark + (jitter - 0.5) * (0.18 + opt.grain * 0.25);
          if (split > 0.58) {
            rr = ir; gg = ig; bb = ib;
          } else if (split > 0.34) {
            rr = sr; gg = sg; bb = sb;
          }
        } else {
          const thr = bayer * 0.52 + jitter * 0.48;
          const isInk = dark * (0.88 + 0.24 * opt.dotSize) > thr;
          if (isInk) {
            rr = ir; gg = ig; bb = ib;
          }
        }

        const mixT =
          opt.style === "gradient"
            ? transitionFactor(x, y, w, h, opt) * opt.intensity
            : opt.intensity;

        out[idx] = clamp(srcData[idx] * (1 - mixT) + (rr + grain) * mixT, 0, 255);
        out[idx + 1] = clamp(srcData[idx + 1] * (1 - mixT) + (gg + grain) * mixT, 0, 255);
        out[idx + 2] = clamp(srcData[idx + 2] * (1 - mixT) + (bb + grain) * mixT, 0, 255);
        out[idx + 3] = opt.preserveAlpha ? a : 255;
      }
    }
    ctx.putImageData(outImg, 0, 0);
    return;
  }

  // Vector dot rasterization for AM / Monochrome / Duotone / CMYK fallback
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = `rgb(${pr}, ${pg}, ${pb})`;
  ctx.fillRect(0, 0, w, h);

  const drawPlate = (
    angleDeg: number,
    color: string,
    getDarkness: (sx: number, sy: number) => number,
    offsetX = 0,
    offsetY = 0,
    composite: GlobalCompositeOperation = "source-over",
    alpha = 1,
  ) => {
    ctx.save();
    ctx.globalCompositeOperation = composite;
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    const rad = (angleDeg * Math.PI) / 180;
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);
    const diag = Math.hypot(w, h);
    const cx = w / 2;
    const cy = h / 2;

    for (let gy = -diag / 2; gy < diag / 2; gy += cellPx) {
      for (let gx = -diag / 2; gx < diag / 2; gx += cellPx) {
        const px = cx + gx * cos - gy * sin + offsetX;
        const py = cy + gx * sin + gy * cos + offsetY;
        if (px < -cellPx || px > w + cellPx || py < -cellPx || py > h + cellPx) continue;
        const sx = clamp(Math.round(px), 0, w - 1);
        const sy = clamp(Math.round(py), 0, h - 1);
        const dark = clamp(getDarkness(sx, sy), 0, 1);
        const radius = Math.sqrt(dark) * cellPx * 0.56 * opt.dotSize;
        if (radius > 0.35) {
          ctx.beginPath();
          ctx.arc(px, py, radius + opt.bleed * 0.35, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
    ctx.restore();
  };

  const sampleRgb = (sx: number, sy: number) => {
    const idx = (sy * w + sx) * 4;
    return [srcData[idx] / 255, srcData[idx + 1] / 255, srcData[idx + 2] / 255];
  };

  if (opt.style === "monochrome" || opt.style === "am") {
    drawPlate(opt.angle, `rgb(${ir}, ${ig}, ${ib})`, (sx, sy) => {
      const [r, g, b] = sampleRgb(sx, sy);
      return 1 - applyContrast(0.299 * r + 0.587 * g + 0.114 * b, opt.contrast);
    });
  } else if (opt.style === "duotone") {
    drawPlate(
      opt.angle + 30,
      `rgb(${sr}, ${sg}, ${sb})`,
      (sx, sy) => {
        const [r, g, b] = sampleRgb(sx, sy);
        return (1 - applyContrast(0.299 * r + 0.587 * g + 0.114 * b, opt.contrast)) * 1.1;
      },
      opt.registrationOffset * 0.6,
      -opt.registrationOffset * 0.4,
      "source-over",
      0.92,
    );
    drawPlate(
      opt.angle - 15,
      `rgb(${ir}, ${ig}, ${ib})`,
      (sx, sy) => {
        const [r, g, b] = sampleRgb(sx, sy);
        const d = 1 - applyContrast(0.299 * r + 0.587 * g + 0.114 * b, opt.contrast);
        return d < 0.32 ? 0 : (d - 0.32) / 0.68;
      },
      0,
      0,
      "multiply",
      0.94,
    );
  } else if (opt.style === "cmyk") {
    const ro = opt.registrationOffset;
    const toCmyk = (sx: number, sy: number) => {
      const [r, g, b] = sampleRgb(sx, sy);
      const k = 1 - Math.max(r, g, b);
      const denom = Math.max(0.001, 1 - k);
      return {
        c: applyContrast((1 - r - k) / denom, opt.contrast),
        m: applyContrast((1 - g - k) / denom, opt.contrast),
        y: applyContrast((1 - b - k) / denom, opt.contrast),
        k: applyContrast(k, opt.contrast * 1.05),
      };
    };
    drawPlate(15, "#148fb8", (x, y) => toCmyk(x, y).c, -ro, ro * 0.5, "multiply", 0.9);
    drawPlate(75, "#cc245c", (x, y) => toCmyk(x, y).m, ro * 0.85, -ro * 0.5, "multiply", 0.9);
    drawPlate(0, "#ebc224", (x, y) => toCmyk(x, y).y, -ro * 0.3, -ro * 0.85, "multiply", 0.86);
    drawPlate(45, "#1c1917", (x, y) => toCmyk(x, y).k * 0.9, ro * 0.3, ro * 0.3, "multiply", 0.95);
  }

  // Blend back original photo according to intensity & preserve transparent PNG alpha
  if (opt.intensity < 1 || opt.preserveAlpha) {
    const finalImg = ctx.getImageData(0, 0, w, h);
    const fd = finalImg.data;
    for (let i = 0; i < fd.length; i += 4) {
      const t = opt.intensity;
      fd[i] = clamp(srcData[i] * (1 - t) + fd[i] * t, 0, 255);
      fd[i + 1] = clamp(srcData[i + 1] * (1 - t) + fd[i + 1] * t, 0, 255);
      fd[i + 2] = clamp(srcData[i + 2] * (1 - t) + fd[i + 2] * t, 0, 255);
      fd[i + 3] = opt.preserveAlpha ? srcData[i + 3] : 255;
    }
    ctx.putImageData(finalImg, 0, 0);
  }
}
