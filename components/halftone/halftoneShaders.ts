/**
 * Gokulraj Templates — Global Halftone WebGL GLSL Shaders
 * Operates directly on actual source image texture pixels (u_image).
 * Supports all 7 authentic screen-print techniques:
 *   0 = AM (angled screen-print dot grid)
 *   1 = FM (stochastic stippled ink breakup / risograph)
 *   2 = CMYK (4-plate rotated subtractive separation with registration offset)
 *   3 = Duotone (two-ink angled screen photographic printing)
 *   4 = Monochrome (single-ink tonal dot screen on paper)
 *   5 = Gradient (smooth transition between untreated photo & halftone print)
 *   6 = Threshold (high-contrast editorial woodcut/screenprint with ink grain)
 *
 * Zero runtime dependencies.
 */

export const HALFTONE_VERTEX_SHADER = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = vec2(a_pos.x * 0.5 + 0.5, 1.0 - (a_pos.y * 0.5 + 0.5));
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

export const HALFTONE_FRAGMENT_SHADER = `
precision highp float;

varying vec2 v_uv;

uniform sampler2D u_image;
uniform vec2 u_resolution;
uniform int u_mode;
uniform float u_frequency;
uniform float u_angle;
uniform float u_contrast;
uniform float u_intensity;
uniform float u_grain;
uniform float u_bleed;
uniform float u_regOffset;
uniform float u_dotSize;
uniform int u_transDir;
uniform float u_transStart;
uniform float u_transEnd;
uniform int u_preserveAlpha;

uniform vec3 u_ink;
uniform vec3 u_secondaryInk;
uniform vec3 u_paper;

float luma(vec3 c) {
  return dot(c, vec3(0.299, 0.587, 0.114));
}

// Fast stable hash for organic paper fibers & ink breakup
float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

// Smooth value noise for paper tooth & slight screen distortion
float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i + vec2(0.0, 0.0)), hash21(i + vec2(1.0, 0.0)), u.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

// Interleaved gradient noise (approximates stochastic FM screen dithering)
float ign(vec2 p) {
  return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
}

float applyContrast(float v, float c) {
  return clamp((v - 0.5) * c + 0.5, 0.0, 1.0);
}

// Rotated AM halftone dot coverage for a given tone darkness (0 = bright paper, 1 = solid ink)
float amDot(vec2 fragPx, float angleDeg, float cellPx, float darkness, float bleedAmt, float noiseVal) {
  float rad = radians(angleDeg);
  float s = sin(rad);
  float c = cos(rad);
  mat2 rot = mat2(c, -s, s, c);

  // Micro paper warp gives authentic screen-printed edge imperfection
  vec2 p = rot * (fragPx + (noiseVal - 0.5) * (0.45 + bleedAmt * 1.4));
  vec2 local = fract(p / cellPx) - 0.5;
  float dist = length(local);

  // Square-root area law: ink dot radius scales cleanly with darkness
  float radius = sqrt(clamp(darkness, 0.0, 1.0)) * 0.62 * u_dotSize;
  float edge = 0.04 + bleedAmt * 0.14;
  return 1.0 - smoothstep(radius - edge, radius + edge, dist);
}

// Organic FM stochastic stipple coverage (reproduces reference screen-print grain breakup)
float fmStipple(vec2 fragPx, float darkness, float bleedAmt, float grainAmt) {
  // Multi-scale stipple noise gives tactile printed clumping rather than TV static
  float cellScale = max(1.0, (140.0 / max(u_frequency, 24.0)) * 1.35);
  vec2 sp = floor(fragPx / cellScale);
  float n1 = ign(sp);
  float n2 = vnoise(fragPx * 0.11);
  float n3 = hash21(sp * 1.73);
  float threshold = mix(n1, n3, 0.42) * 0.8 + n2 * 0.2;

  float d = clamp(darkness * (0.85 + 0.28 * u_dotSize), 0.0, 1.0);
  float soft = 0.06 + bleedAmt * 0.22 + grainAmt * 0.08;
  return smoothstep(threshold - soft, threshold + soft, d);
}

// Paper fiber texture modulation
vec3 applyPaperTexture(vec3 col, vec2 fragPx, float grainAmt) {
  float fine = (hash21(fragPx * 0.87) - 0.5) * 0.12;
  float tooth = (vnoise(fragPx * 0.08) - 0.5) * 0.09;
  float fiber = (vnoise(vec2(fragPx.x * 0.025, fragPx.y * 0.28)) - 0.5) * 0.05;
  float delta = (fine + tooth + fiber) * grainAmt * 1.45;
  return clamp(col + delta, 0.0, 1.0);
}

float transitionMask(vec2 uv) {
  float t = uv.y;
  if (u_transDir == 1) t = 1.0 - uv.y;
  else if (u_transDir == 2) t = uv.x;
  else if (u_transDir == 3) t = 1.0 - uv.x;
  else if (u_transDir == 4) {
    t = length((uv - 0.5) * vec2(1.0, u_resolution.y / max(u_resolution.x, 1.0))) * 1.45;
  } else if (u_transDir >= 5) {
    vec2 anchor = u_transDir == 5 ? vec2(0.86, 0.84)
      : u_transDir == 6 ? vec2(0.14, 0.84)
      : u_transDir == 7 ? vec2(0.86, 0.16)
      : vec2(0.14, 0.16);
    float aspect = u_resolution.y / max(u_resolution.x, 1.0);
    t = length((uv - anchor) * vec2(1.0, aspect)) * 1.18;
  }
  float span = max(0.02, u_transEnd - u_transStart);
  return clamp((t - u_transStart) / span, 0.0, 1.0);
}

void main() {
  vec4 src = texture2D(u_image, v_uv);
  vec2 fragPx = v_uv * u_resolution;
  vec2 pxSize = 1.0 / max(u_resolution, vec2(1.0));
  float aspectCell = max(2.2, min(u_resolution.x, u_resolution.y) / max(u_frequency, 18.0));

  // Sample slight print registration jitter noise
  float warpNoise = vnoise(fragPx * 0.035);
  float baseLum = applyContrast(luma(src.rgb), u_contrast);
  float darkness = 1.0 - baseLum;

  // Paper base slightly textured with tactile fiber grain
  vec3 paperBase = applyPaperTexture(u_paper, fragPx, u_grain);
  vec3 outCol = src.rgb;

  if (u_mode == 0) {
    // AM Halftone: angled screen-print dots modulating ink color onto paper
    float inkCov = amDot(fragPx, u_angle, aspectCell, darkness, u_bleed, warpNoise);
    // Preserve rich color tone variation under the dot screen
    vec3 tintedInk = mix(u_ink, src.rgb * 0.85, 0.35);
    outCol = mix(paperBase, tintedInk, inkCov);
    // Blend slight tonal breakup in deep shadows so ink density feels physical
    outCol = mix(outCol, outCol * (0.9 + 0.14 * warpNoise), u_grain);
  } else if (u_mode == 1) {
    // FM Halftone: organic stochastic stippled screen-print (reference-poster feel)
    float stipple = fmStipple(fragPx, darkness, u_bleed, u_grain);
    vec3 tintedInk = mix(u_ink, src.rgb * 0.72, 0.22);
    // Add subtle shadow edge bleed
    float bleedHalo = fmStipple(fragPx, darkness * 0.85, u_bleed + 0.28, u_grain);
    vec3 col = mix(paperBase, mix(paperBase, tintedInk, 0.32), bleedHalo * u_bleed);
    outCol = mix(col, tintedInk, stipple);
  } else if (u_mode == 2) {
    // CMYK Halftone: 4-plate rotated subtractive inks with authentic misregistration
    vec2 reg = vec2(u_regOffset, u_regOffset * 0.55) * pxSize;
    vec3 sC = texture2D(u_image, clamp(v_uv + reg * vec2(-1.0, 0.6), 0.0, 1.0)).rgb;
    vec3 sM = texture2D(u_image, clamp(v_uv + reg * vec2(0.85, -0.5), 0.0, 1.0)).rgb;
    vec3 sY = texture2D(u_image, clamp(v_uv + reg * vec2(-0.35, -0.9), 0.0, 1.0)).rgb;
    vec3 sK = texture2D(u_image, clamp(v_uv + reg * vec2(0.3, 0.35), 0.0, 1.0)).rgb;

    float kC = 1.0 - max(sC.r, max(sC.g, sC.b));
    float kM = 1.0 - max(sM.r, max(sM.g, sM.b));
    float kY = 1.0 - max(sY.r, max(sY.g, sY.b));
    float kK = 1.0 - max(sK.r, max(sK.g, sK.b));

    float cVal = applyContrast((1.0 - sC.r - kC) / max(1.0 - kC, 0.001), u_contrast);
    float mVal = applyContrast((1.0 - sM.g - kM) / max(1.0 - kM, 0.001), u_contrast);
    float yVal = applyContrast((1.0 - sY.b - kY) / max(1.0 - kY, 0.001), u_contrast);
    float kVal = applyContrast(kK, u_contrast * 1.08);

    float dotC = amDot(fragPx, 15.0 + u_angle * 0.1, aspectCell, cVal, u_bleed, warpNoise);
    float dotM = amDot(fragPx, 75.0 + u_angle * 0.1, aspectCell, mVal, u_bleed, warpNoise);
    float dotY = amDot(fragPx, 0.0 + u_angle * 0.1, aspectCell, yVal, u_bleed, warpNoise);
    float dotK = amDot(fragPx, 45.0 + u_angle * 0.1, aspectCell, kVal * 0.92, u_bleed, warpNoise);

    // Subtractive offset-ink palette (richer & warmer than raw neon RGB)
    vec3 inkC = vec3(0.08, 0.56, 0.72);
    vec3 inkM = vec3(0.80, 0.14, 0.36);
    vec3 inkY = vec3(0.92, 0.76, 0.14);
    vec3 inkK = vec3(0.11, 0.10, 0.09);

    vec3 cmyk = paperBase;
    cmyk *= mix(vec3(1.0), inkC, dotC * 0.92);
    cmyk *= mix(vec3(1.0), inkM, dotM * 0.92);
    cmyk *= mix(vec3(1.0), inkY, dotY * 0.88);
    cmyk *= mix(vec3(1.0), inkK, dotK * 0.95);
    outCol = cmyk;
  } else if (u_mode == 3) {
    // Duotone Halftone: two-ink angled separation (e.g., deep charcoal shadow + crimson midtone)
    vec2 reg = vec2(u_regOffset * 0.6, -u_regOffset * 0.4) * pxSize;
    float lumMid = applyContrast(luma(texture2D(u_image, clamp(v_uv + reg, 0.0, 1.0)).rgb), u_contrast);
    float midDark = clamp((1.0 - lumMid) * 1.15, 0.0, 1.0);
    float deepDark = smoothstep(0.32, 0.95, darkness);

    float plate1 = amDot(fragPx, u_angle + 30.0, aspectCell, midDark, u_bleed, warpNoise);
    float plate2 = amDot(fragPx, u_angle - 15.0, aspectCell * 0.95, deepDark, u_bleed, warpNoise);

    // Combine with organic stipple breakup in midtones
    float grainBreak = mix(1.0, 0.82 + 0.36 * vnoise(fragPx * 0.25), u_grain);
    vec3 col = mix(paperBase, u_secondaryInk, clamp(plate1 * grainBreak, 0.0, 1.0) * 0.92);
    // Multiply shadow ink plate over midtone plate like authentic two-pass screen print
    col = mix(col, col * mix(vec3(1.0), u_ink, 0.92), clamp(plate2, 0.0, 1.0));
    outCol = col;
  } else if (u_mode == 4) {
    // Monochrome Halftone: single ink dot screen on textured paper stock
    float inkCov = amDot(fragPx, u_angle, aspectCell, darkness, u_bleed, warpNoise);
    outCol = mix(paperBase, u_ink, inkCov);
  } else if (u_mode == 5) {
    // Gradient / Photo-to-Paper Halftone:
    // Core subject keeps rich photographic tones -> mid-ring breaks into visible printed dots -> outer rim dissolves into paper stock
    float mask = transitionMask(v_uv);
    float breakup = (vnoise(fragPx * 0.042) * 0.28 - 0.14) + (vnoise(fragPx * 0.12) * 0.12 - 0.06);
    float edgeMask = clamp(mask + breakup * (0.45 + u_grain), 0.0, 1.0);

    float paperFade = u_transDir >= 5 ? (1.0 - smoothstep(0.58, 1.0, edgeMask)) : 1.0;
    float am = amDot(fragPx, u_angle, aspectCell, darkness * paperFade, u_bleed, warpNoise);
    float fm = fmStipple(fragPx, darkness * 1.08 * paperFade, u_bleed, u_grain);
    float screen = mix(fm, am, 0.42);
    vec3 printed = mix(paperBase, mix(u_ink, u_secondaryInk, smoothstep(0.0, 0.72, baseLum)), screen);
    // Keep photo tones inside core, dissolve through dense printed dots into pure paper at outer edge
    vec3 blended = mix(src.rgb, printed, smoothstep(0.08, 0.56, edgeMask));
    outCol = u_transDir >= 5 ? mix(blended, paperBase, smoothstep(0.76, 1.0, edgeMask)) : blended;
  } else {
    // Threshold Halftone (6): high-contrast editorial screenprint / risograph woodcut
    float n = (vnoise(fragPx * 0.18) - 0.5) * (0.24 + u_grain * 0.28);
    float fmEdge = (ign(fragPx * 0.7) - 0.5) * (0.16 + u_bleed * 0.22);
    float split = darkness + n + fmEdge;
    float midMask = smoothstep(0.30, 0.42, split);
    float inkMask = smoothstep(0.56, 0.68, split);
    vec3 col = mix(paperBase, u_secondaryInk, midMask * 0.88);
    outCol = mix(col, u_ink, inkMask);
  }

  // Final ink-on-paper grain integration
  outCol = applyPaperTexture(outCol, fragPx + 17.3, u_grain * 0.55);
  vec3 finalRgb = mix(src.rgb, outCol, clamp(u_intensity, 0.0, 1.0));
  float finalAlpha = u_preserveAlpha == 1 ? src.a : 1.0;

  gl_FragColor = vec4(clamp(finalRgb, 0.0, 1.0), finalAlpha);
}
`;
