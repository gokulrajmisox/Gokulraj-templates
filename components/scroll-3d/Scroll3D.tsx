"use client";

/**
 * Gokulraj Templates — Scroll-Driven 3D (`components/scroll-3d/`)
 *
 * 1. ScrollCameraScene — continuous scroll-linked camera move (ease: "none", reversible),
 *                        HTML paints LCP first, pauses off-screen & tab hidden, 4 fallback tiers
 * 2. StationsScene     — numbered stations-as-pages microsite IA w/ station index, skip link,
 *                        deep-linkable DOM sections, keyboard/SR jump without scrolling camera
 * 3. VelocityGrid      — WebGL fragment shader driving scroll-velocity distortion over an
 *                        infinite fract()-looped grid; flat CSS grid under reduced-motion/no-WebGL
 * 4. RefractiveHero    — one-material iridescent/dispersive WebGL hero (exports verified Three.js
 *                        MeshPhysicalMaterial presets; transmission cut first in Reduced tier)
 */

import React, { useEffect, useRef, useState } from "react";
import {
  detectInitialQualityTier,
  REFRACTIVE_PHYSICAL_PRESET,
  REFRACTIVE_REDUCED_PRESET,
  type QualityTier,
} from "./types";
import "./scroll-3d.css";

function useLiveWebGLShader(
  canvasRef: React.RefObject<HTMLCanvasElement | null>,
  hostRef: React.RefObject<HTMLElement | null>,
  tier: QualityTier,
  fragSrc: string,
  uniformRef: React.MutableRefObject<{ progress: number; velocity: number; reduced: number }>
) {
  useEffect(() => {
    if (tier !== "full" && tier !== "reduced") return;
    const canvas = canvasRef.current;
    const host = hostRef.current;
    if (!canvas || !host) return;

    const gl = canvas.getContext("webgl", { alpha: true, antialias: false, powerPreference: "low-power" });
    if (!gl) return;

    const vsSrc = `
      attribute vec2 a_pos;
      varying vec2 v_uv;
      void main() {
        v_uv = a_pos * 0.5 + 0.5;
        gl_Position = vec4(a_pos, 0.0, 1.0);
      }
    `;

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return gl.getShaderParameter(sh, gl.COMPILE_STATUS) ? sh : null;
    };

    const vs = compile(gl.VERTEX_SHADER, vsSrc);
    const fs = compile(gl.FRAGMENT_SHADER, fragSrc);
    if (!vs || !fs) return;

    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    const posLoc = gl.getAttribLocation(prog, "a_pos");
    const resLoc = gl.getUniformLocation(prog, "u_res");
    const timeLoc = gl.getUniformLocation(prog, "u_time");
    const progLoc = gl.getUniformLocation(prog, "u_progress");
    const velLoc = gl.getUniformLocation(prog, "u_velocity");
    const redLoc = gl.getUniformLocation(prog, "u_reduced");

    const maxDpr = tier === "full" ? 2 : 1.25;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      const r = host.getBoundingClientRect();
      canvas.width = Math.max(1, Math.round(r.width * dpr));
      canvas.height = Math.max(1, Math.round(r.height * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();

    let inView = true;
    let raf = 0;
    const start = performance.now();

    const draw = (now: number) => {
      raf = 0;
      if (!inView || document.visibilityState === "hidden") return;
      gl.useProgram(prog);
      gl.enableVertexAttribArray(posLoc);
      gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);
      gl.uniform2f(resLoc, canvas.width, canvas.height);
      gl.uniform1f(timeLoc, (now - start) * 0.001);
      gl.uniform1f(progLoc, uniformRef.current.progress);
      gl.uniform1f(velLoc, uniformRef.current.velocity);
      gl.uniform1f(redLoc, uniformRef.current.reduced);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      raf = window.requestAnimationFrame(draw);
    };

    const startLoop = () => {
      if (!raf && inView && document.visibilityState === "visible") {
        raf = window.requestAnimationFrame(draw);
      }
    };

    const io = typeof IntersectionObserver !== "undefined"
      ? new IntersectionObserver((entries) => {
          inView = entries.some((e) => e.isIntersecting);
          if (inView) startLoop();
        })
      : null;
    io?.observe(host);

    const onVis = () => {
      if (document.visibilityState === "visible") startLoop();
    };
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("resize", resize);
    startLoop();

    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      io?.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("resize", resize);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [tier, fragSrc, canvasRef, hostRef, uniformRef]);
}

const CAMERA_FRAG = `
  precision mediump float;
  varying vec2 v_uv;
  uniform vec2 u_res;
  uniform float u_progress;
  uniform float u_reduced;
  void main() {
    vec2 p = (v_uv - 0.5) * vec2(u_res.x / max(1.0, u_res.y), 1.0);
    float camZ = u_progress * 4.5;
    float r = length(p);
    float ring = smoothstep(0.06, 0.01, abs(fract(1.2 / max(0.14, r) - camZ) - 0.5));
    vec3 col = mix(vec3(0.06, 0.07, 0.10), vec3(0.24, 0.48, 0.95), ring * (1.0 - r * 0.7));
    col += vec3(0.12, 0.18, 0.30) * exp(-r * 2.4) * (1.0 - u_reduced * 0.4);
    gl_FragColor = vec4(col, 1.0);
  }
`;

/** 1. ScrollCameraScene (one continuous camera move, ease: "none", reversible) */
export function ScrollCameraScene({
  headline,
  summary,
  ctaLabel,
  ctaHref,
  forcedTier,
}: {
  headline: string;
  summary: string;
  ctaLabel: string;
  ctaHref: string;
  forcedTier?: QualityTier;
}) {
  const hostRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [tier, setTier] = useState<QualityTier>("plain-html");
  const uniformRef = useRef({ progress: 0, velocity: 0, reduced: 0 });

  useEffect(() => {
    const resolved = detectInitialQualityTier(forcedTier);
    setTier(resolved);
    uniformRef.current.reduced = resolved === "reduced" ? 1 : 0;
  }, [forcedTier]);

  useEffect(() => {
    if (tier !== "full" && tier !== "reduced") return;
    const onScroll = () => {
      const el = hostRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const span = Math.max(1, window.innerHeight + r.height);
      // ease: "none" — linear scroll position drives camera progress
      uniformRef.current.progress = Math.max(0, Math.min(1, (window.innerHeight - r.top) / span));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [tier]);

  useLiveWebGLShader(canvasRef, hostRef, tier, CAMERA_FRAG, uniformRef);

  return (
    <section ref={hostRef} className="gk-s3d-scope" data-tier={tier} aria-label={headline}>
      <div className="gk-s3d-stage">
        <div className="gk-s3d-poster" aria-hidden="true" />
        {tier === "full" || tier === "reduced" ? (
          <canvas ref={canvasRef} className="gk-s3d-canvas" aria-hidden="true" />
        ) : null}
        <div className="gk-s3d-overlay">
          <h2 className="gk-s3d-title">{headline}</h2>
          <p style={{ margin: 0, color: "var(--s3d-muted)", lineHeight: 1.55 }}>{summary}</p>
          <a href={ctaHref} className="gk-s3d-btn gk-s3d-btn--primary">
            {ctaLabel}
          </a>
        </div>
      </div>
    </section>
  );
}

/** 2. StationsScene (campaign/portfolio microsite IA — keyboard/SR & deep-linkable DOM fallback) */
export interface StationStop {
  id: string;
  title: string;
  summary: string;
  cameraProgress: number;
}

export function StationsScene({
  title,
  stations,
  skipHref = "#after-stations",
  forcedTier,
}: {
  title: string;
  stations: StationStop[];
  skipHref?: string;
  forcedTier?: QualityTier;
}) {
  const hostRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [tier, setTier] = useState<QualityTier>("plain-html");
  const [activeIdx, setActiveIdx] = useState(0);
  const uniformRef = useRef({ progress: 0, velocity: 0, reduced: 0 });

  useEffect(() => {
    const resolved = detectInitialQualityTier(forcedTier);
    setTier(resolved);
    uniformRef.current.reduced = resolved === "reduced" ? 1 : 0;
  }, [forcedTier]);

  useEffect(() => {
    uniformRef.current.progress = stations[activeIdx]?.cameraProgress ?? 0;
  }, [activeIdx, stations]);

  useLiveWebGLShader(canvasRef, hostRef, tier, CAMERA_FRAG, uniformRef);

  const current = stations[activeIdx] ?? stations[0];

  return (
    <section ref={hostRef} className="gk-s3d-scope" data-tier={tier} aria-label={title}>
      <div className="gk-s3d-stage" style={{ minHeight: "520px" }}>
        <div className="gk-s3d-poster" aria-hidden="true" />
        {tier === "full" || tier === "reduced" ? (
          <canvas ref={canvasRef} className="gk-s3d-canvas" aria-hidden="true" />
        ) : null}
        <div className="gk-s3d-overlay" style={{ maxWidth: 880 }}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 12, alignItems: "center" }}>
            <nav className="gk-s3d-stations-nav" aria-label="Scene stations">
              {stations.map((st, idx) => (
                <button
                  key={st.id}
                  type="button"
                  className="gk-s3d-station-pill"
                  aria-current={idx === activeIdx ? "step" : undefined}
                  onClick={() => setActiveIdx(idx)}
                >
                  {idx + 1}. {st.title}
                </button>
              ))}
            </nav>
            <a href={skipHref} className="gk-s3d-btn">
              Skip scene
            </a>
          </div>

          {current ? (
            <div style={{ display: "grid", gap: 10 }}>
              <h2 className="gk-s3d-title">{current.title}</h2>
              <p style={{ margin: 0, color: "var(--s3d-muted)", maxWidth: "56ch" }}>{current.summary}</p>
            </div>
          ) : null}
        </div>
      </div>

      {/* Deep-linkable DOM stations for SEO, screen readers & plain-HTML tier */}
      <div className="gk-s3d-stations-dom">
        {stations.map((st) => (
          <article key={st.id} id={`station-${st.id}`} className="gk-s3d-station-card">
            <h3 style={{ margin: "0 0 4px" }}>{st.title}</h3>
            <p style={{ margin: 0, color: "var(--s3d-muted)", fontSize: "0.92rem" }}>{st.summary}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

const VELOCITY_FRAG = `
  precision mediump float;
  varying vec2 v_uv;
  uniform float u_progress;
  uniform float u_velocity;
  void main() {
    vec2 uv = v_uv;
    float bulge = sin(uv.x * 3.14159) * clamp(u_velocity, -0.35, 0.35);
    vec2 gridUv = vec2(uv.x * 4.0, uv.y * 3.0 + u_progress * 2.0 + bulge);
    vec2 cell = fract(gridUv);
    float frame = step(0.06, cell.x) * step(cell.x, 0.94) * step(0.08, cell.y) * step(cell.y, 0.92);
    vec3 tile = mix(vec3(0.09, 0.10, 0.13), vec3(0.18, 0.22, 0.30), frame);
    tile += vec3(0.18, 0.34, 0.65) * abs(bulge) * frame;
    gl_FragColor = vec4(tile, 1.0);
  }
`;

/** 3. VelocityGrid (scroll velocity shader uniform over infinite fract()-looped grid; flat under reduced-motion) */
export function VelocityGrid({
  items,
  forcedTier,
}: {
  items: { id: string; title: string; image: string; alt: string }[];
  forcedTier?: QualityTier;
}) {
  const hostRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [tier, setTier] = useState<QualityTier>("plain-html");
  const uniformRef = useRef({ progress: 0, velocity: 0, reduced: 0 });

  useEffect(() => {
    setTier(detectInitialQualityTier(forcedTier));
  }, [forcedTier]);

  useEffect(() => {
    if (tier !== "full" && tier !== "reduced") return;
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      uniformRef.current.velocity = Math.max(-0.35, Math.min(0.35, (y - lastY) * 0.008));
      uniformRef.current.progress = y * 0.0015;
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [tier]);

  useLiveWebGLShader(canvasRef, hostRef, tier, VELOCITY_FRAG, uniformRef);

  return (
    <section ref={hostRef} className="gk-s3d-scope" data-tier={tier} aria-label="Gallery index">
      {tier === "full" || tier === "reduced" ? (
        <div style={{ position: "relative", minHeight: 240 }}>
          <canvas ref={canvasRef} className="gk-s3d-canvas" aria-hidden="true" />
        </div>
      ) : null}
      <div className="gk-s3d-vgrid-flat">
        {items.map((item) => (
          <figure key={item.id} className="gk-s3d-vgrid-tile">
            <img src={item.image} alt={item.alt} width={480} height={360} loading="lazy" />
          </figure>
        ))}
      </div>
    </section>
  );
}

const REFRACTIVE_FRAG = `
  precision mediump float;
  varying vec2 v_uv;
  uniform vec2 u_res;
  uniform float u_time;
  uniform float u_reduced;
  void main() {
    vec2 p = (v_uv - 0.5) * vec2(u_res.x / max(1.0, u_res.y), 1.0);
    float d = length(p - vec2(0.22, 0.0));
    float sphere = smoothstep(0.38, 0.36, d);
    float rim = smoothstep(0.20, 0.37, d) * sphere;
    // Full tier renders chromatic dispersion + iridescence; Reduced tier cuts dispersion/transmission first
    float shift = (1.0 - u_reduced) * 0.045;
    float rC = smoothstep(0.38, 0.14, length(p - vec2(0.22 + shift, 0.0)));
    float gC = smoothstep(0.38, 0.14, d);
    float bC = smoothstep(0.38, 0.14, length(p - vec2(0.22 - shift, 0.0)));
    vec3 prism = vec3(rC, gC, bC) * (0.55 + 0.45 * sin(d * 10.0 - u_time * 0.8));
    vec3 bg = mix(vec3(0.06, 0.07, 0.10), vec3(0.11, 0.14, 0.22), v_uv.y);
    vec3 col = mix(bg, prism + vec3(0.45, 0.72, 1.0) * rim, sphere);
    gl_FragColor = vec4(col, 1.0);
  }
`;

/** 4. RefractiveHero (verified Three.js MeshPhysicalMaterial config + WebGL fallback + HTML LCP first) */
export function RefractiveHero({
  headline,
  subtitle,
  ctaLabel,
  ctaHref,
  forcedTier,
}: {
  headline: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  forcedTier?: QualityTier;
}) {
  const hostRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [tier, setTier] = useState<QualityTier>("plain-html");
  const uniformRef = useRef({ progress: 0, velocity: 0, reduced: 0 });

  useEffect(() => {
    const resolved = detectInitialQualityTier(forcedTier);
    setTier(resolved);
    uniformRef.current.reduced = resolved === "reduced" ? 1 : 0;
  }, [forcedTier]);

  useLiveWebGLShader(canvasRef, hostRef, tier, REFRACTIVE_FRAG, uniformRef);

  const activePreset = tier === "full" ? REFRACTIVE_PHYSICAL_PRESET : REFRACTIVE_REDUCED_PRESET;

  return (
    <section
      ref={hostRef}
      className="gk-s3d-scope"
      data-tier={tier}
      data-transmission={activePreset.transmission}
      aria-label={headline}
    >
      <div className="gk-s3d-stage">
        <div className="gk-s3d-poster" aria-hidden="true" />
        {tier === "full" || tier === "reduced" ? (
          <canvas ref={canvasRef} className="gk-s3d-canvas" aria-hidden="true" />
        ) : null}
        <div className="gk-s3d-overlay">
          <h1 className="gk-s3d-title">{headline}</h1>
          <p style={{ margin: 0, color: "var(--s3d-muted)", lineHeight: 1.55 }}>{subtitle}</p>
          <a href={ctaHref} className="gk-s3d-btn gk-s3d-btn--primary">
            {ctaLabel}
          </a>
        </div>
      </div>
    </section>
  );
}
