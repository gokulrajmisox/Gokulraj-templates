/**
 * Gokulraj Templates — Global Halftone Rendering Engine
 * Renders authentic pixel-level halftone printing onto any <canvas> from a live image source.
 * Prefers WebGL GLSL fragment shaders and falls back cleanly to Canvas 2D pixel processing.
 * Zero idle animation loops — renders strictly on demand and exposes dispose() for cleanup.
 *
 * Original MIT implementation. Zero runtime dependencies.
 */

import { HALFTONE_FRAGMENT_SHADER, HALFTONE_VERTEX_SHADER } from "./halftoneShaders";
import { renderHalftoneCanvas2D } from "./halftoneCanvas2d";
import type {
  HalftoneOptions,
  HalftoneRenderHandle,
  HalftoneStyle,
  HalftoneTransitionDirection,
  ResolvedHalftoneOptions,
} from "./types";

const MODE_MAP: Record<HalftoneStyle, number> = {
  am: 0,
  fm: 1,
  cmyk: 2,
  duotone: 3,
  monochrome: 4,
  gradient: 5,
  threshold: 6,
};

const DIR_MAP: Record<HalftoneTransitionDirection, number> = {
  "top-to-bottom": 0,
  "bottom-to-top": 1,
  "left-to-right": 2,
  "right-to-left": 3,
  radial: 4,
  "corner-br": 5,
  "corner-bl": 6,
  "corner-tr": 7,
  "corner-tl": 8,
};

export const DEFAULT_HALFTONE_OPTIONS: ResolvedHalftoneOptions = {
  style: "fm",
  frequency: 96,
  angle: 45,
  contrast: 1.25,
  intensity: 1,
  inkColor: "#1e1a16",
  secondaryInk: "#9e2420",
  paperColor: "#f3ece0",
  grain: 0.28,
  bleed: 0.22,
  registrationOffset: 1.6,
  transitionDirection: "top-to-bottom",
  transitionStart: 0.18,
  transitionEnd: 0.78,
  dotSize: 1.15,
  preserveAlpha: true,
  dprCap: 1.5,
};

function resolveOptions(opt?: HalftoneOptions): ResolvedHalftoneOptions {
  return { ...DEFAULT_HALFTONE_OPTIONS, ...(opt ?? {}) };
}

function hexToVec3(hex: string): [number, number, number] {
  const clean = hex.replace("#", "").trim();
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean.padEnd(6, "0").slice(0, 6);
  const n = Number.parseInt(full, 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

function compileShader(gl: WebGLRenderingContext, type: number, src: string): WebGLShader | null {
  const sh = gl.createShader(type);
  if (!sh) return null;
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    gl.deleteShader(sh);
    return null;
  }
  return sh;
}

function createWebGLRunner(
  canvas: HTMLCanvasElement,
  source: HTMLImageElement | ImageBitmap | HTMLCanvasElement,
  initial: ResolvedHalftoneOptions,
): HalftoneRenderHandle | null {
  const gl = canvas.getContext("webgl", {
    alpha: true,
    premultipliedAlpha: false,
    preserveDrawingBuffer: true,
  });
  if (!gl) return null;

  const vs = compileShader(gl, gl.VERTEX_SHADER, HALFTONE_VERTEX_SHADER);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, HALFTONE_FRAGMENT_SHADER);
  if (!vs || !fs) {
    if (vs) gl.deleteShader(vs);
    if (fs) gl.deleteShader(fs);
    return null;
  }

  const prog = gl.createProgram();
  if (!prog) return null;
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    gl.deleteProgram(prog);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    return null;
  }

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
    gl.STATIC_DRAW,
  );

  const posLoc = gl.getAttribLocation(prog, "a_pos");
  gl.enableVertexAttribArray(posLoc);
  gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  try {
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
  } catch {
    gl.deleteTexture(tex);
    gl.deleteBuffer(buf);
    gl.deleteProgram(prog);
    return null;
  }

  const uniforms = {
    image: gl.getUniformLocation(prog, "u_image"),
    resolution: gl.getUniformLocation(prog, "u_resolution"),
    mode: gl.getUniformLocation(prog, "u_mode"),
    frequency: gl.getUniformLocation(prog, "u_frequency"),
    angle: gl.getUniformLocation(prog, "u_angle"),
    contrast: gl.getUniformLocation(prog, "u_contrast"),
    intensity: gl.getUniformLocation(prog, "u_intensity"),
    grain: gl.getUniformLocation(prog, "u_grain"),
    bleed: gl.getUniformLocation(prog, "u_bleed"),
    regOffset: gl.getUniformLocation(prog, "u_regOffset"),
    dotSize: gl.getUniformLocation(prog, "u_dotSize"),
    transDir: gl.getUniformLocation(prog, "u_transDir"),
    transStart: gl.getUniformLocation(prog, "u_transStart"),
    transEnd: gl.getUniformLocation(prog, "u_transEnd"),
    preserveAlpha: gl.getUniformLocation(prog, "u_preserveAlpha"),
    ink: gl.getUniformLocation(prog, "u_ink"),
    secondaryInk: gl.getUniformLocation(prog, "u_secondaryInk"),
    paper: gl.getUniformLocation(prog, "u_paper"),
  };

  let current = initial;
  const draw = () => {
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.useProgram(prog);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.uniform1i(uniforms.image, 0);
    gl.uniform2f(uniforms.resolution, canvas.width, canvas.height);
    gl.uniform1i(uniforms.mode, MODE_MAP[current.style] ?? 1);
    gl.uniform1f(uniforms.frequency, current.frequency);
    gl.uniform1f(uniforms.angle, current.angle);
    gl.uniform1f(uniforms.contrast, current.contrast);
    gl.uniform1f(uniforms.intensity, current.intensity);
    gl.uniform1f(uniforms.grain, current.grain);
    gl.uniform1f(uniforms.bleed, current.bleed);
    gl.uniform1f(uniforms.regOffset, current.registrationOffset);
    gl.uniform1f(uniforms.dotSize, current.dotSize);
    gl.uniform1i(uniforms.transDir, DIR_MAP[current.transitionDirection] ?? 0);
    gl.uniform1f(uniforms.transStart, current.transitionStart);
    gl.uniform1f(uniforms.transEnd, current.transitionEnd);
    gl.uniform1i(uniforms.preserveAlpha, current.preserveAlpha ? 1 : 0);

    const ink = hexToVec3(current.inkColor);
    const sec = hexToVec3(current.secondaryInk);
    const pap = hexToVec3(current.paperColor);
    gl.uniform3f(uniforms.ink, ink[0], ink[1], ink[2]);
    gl.uniform3f(uniforms.secondaryInk, sec[0], sec[1], sec[2]);
    gl.uniform3f(uniforms.paper, pap[0], pap[1], pap[2]);

    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
  };

  draw();

  return {
    engine: "webgl",
    width: canvas.width,
    height: canvas.height,
    update(next) {
      current = { ...current, ...next };
      draw();
    },
    dispose() {
      gl.deleteTexture(tex);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    },
  };
}

/**
 * Renders an actual halftone print transformation directly from `source` pixels onto `canvas`.
 */
export function renderHalftone(
  canvas: HTMLCanvasElement,
  source: HTMLImageElement | ImageBitmap | HTMLCanvasElement,
  options?: HalftoneOptions,
): HalftoneRenderHandle {
  const opt = resolveOptions(options);
  if (options?.forceEngine !== "canvas2d") {
    const webgl = createWebGLRunner(canvas, source, opt);
    if (webgl) return webgl;
  }

  let current = opt;
  renderHalftoneCanvas2D(canvas, source, current);
  return {
    engine: "canvas2d",
    width: canvas.width,
    height: canvas.height,
    update(next) {
      current = { ...current, ...next };
      renderHalftoneCanvas2D(canvas, source, current);
    },
    dispose() {
      // No GPU resources held by Canvas 2D fallback.
    },
  };
}
