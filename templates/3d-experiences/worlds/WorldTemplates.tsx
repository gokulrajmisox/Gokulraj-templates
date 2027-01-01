"use client";

/**
 * Gokulraj Templates — Bounded 3D World Website Templates (`templates/3d-experiences/worlds/`)
 *
 *   1. WorldShell       — HTML-inside-shell engine with ENTER WORLD gate (never blocks LCP),
 *                         persistent 2D nav chrome, POI navigation primary (guided path default),
 *                         avatar-as-host greeter, discrete mood cycle (noon|dusk|midnight),
 *                         10 droppable rendering layers, opt-in budgeted audio, 4 fallback tiers
 *   2. IslandPortfolio  — bounded island-planet portfolio archetype
 *   3. CitySitemap      — bounded city-as-sitemap archetype
 *   4. MuseumHall       — bounded museum interior exhibition archetype
 *   5. LandscapeDiorama — bounded procedural landscape diorama archetype
 */

import React, { useEffect, useRef, useState } from "react";
import {
  detectInitialQualityTier,
  type QualityTier,
} from "../../../components/scroll-3d/types";
import {
  ACTIVE_LAYERS_BY_TIER,
  type WorldMood,
  type WorldPoi,
  type WorldShellProps,
} from "./types";
import "./worlds.css";

const MOODS: WorldMood[] = ["noon", "dusk", "midnight"];

const WORLD_FRAG = `
  precision mediump float;
  varying vec2 v_uv;
  uniform vec2 u_res;
  uniform float u_time;
  uniform float u_mood;
  uniform vec2 u_focus;
  uniform float u_reduced;
  void main() {
    vec2 p = (v_uv - 0.5) * vec2(u_res.x / max(1.0, u_res.y), 1.0);
    vec3 skyNoon = vec3(0.11, 0.20, 0.34);
    vec3 skyDusk = vec3(0.24, 0.13, 0.24);
    vec3 skyNight = vec3(0.04, 0.06, 0.11);
    vec3 sky = u_mood < 0.5 ? skyNoon : (u_mood < 1.5 ? skyDusk : skyNight);
    float horizon = smoothstep(-0.08, 0.22, p.y);
    float hill = smoothstep(0.02, -0.02, p.y + 0.18 - 0.07 * sin(p.x * 4.5 + u_focus.x * 3.0));
    vec3 ground = u_mood > 1.5 ? vec3(0.07, 0.09, 0.14) : vec3(0.13, 0.18, 0.22);
    float beacon = exp(-distance(v_uv, u_focus) * 8.0) * (u_mood > 1.5 ? 0.95 : 0.45);
    vec3 beaconCol = u_mood > 1.5 ? vec3(0.45, 0.72, 1.0) : vec3(0.96, 0.72, 0.32);
    vec3 col = mix(ground, sky, 1.0 - hill * 0.85) * (0.75 + 0.25 * horizon);
    col += beaconCol * beacon * (1.0 - u_reduced * 0.3);
    gl_FragColor = vec4(col, 1.0);
  }
`;

export function WorldShell({
  archetype,
  brand,
  headline,
  introCopy,
  navLinks,
  pois,
  hostGreeting = "Welcome — select any landmark to jump directly to its chapter.",
  ambientAudioSrc,
  ambientAudioKb,
  forcedTier,
}: WorldShellProps) {
  const hostRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [tier, setTier] = useState<QualityTier>("plain-html");
  const [entered, setEntered] = useState(false);
  const [loadingWorld, setLoadingWorld] = useState(false);
  const [mood, setMood] = useState<WorldMood>("dusk");
  const [freeOrbit, setFreeOrbit] = useState(false);
  const [audioOn, setAudioOn] = useState(false);
  const [activePoiId, setActivePoiId] = useState<string>(pois[0]?.id ?? "");

  const focusRef = useRef({ x: 0.5, y: 0.5, moodIdx: 1 });

  useEffect(() => {
    setTier(detectInitialQualityTier(forcedTier));
  }, [forcedTier]);

  const activePoi = pois.find((p) => p.id === activePoiId) ?? pois[0] ?? null;

  useEffect(() => {
    if (activePoi) {
      focusRef.current.x = activePoi.xPercent / 100;
      focusRef.current.y = 1 - activePoi.yPercent / 100;
    }
    focusRef.current.moodIdx = MOODS.indexOf(mood);
  }, [activePoi, mood]);

  // Lazy-load WebGL world ONLY after ENTER WORLD is triggered (never blocks LCP)
  useEffect(() => {
    if (!entered || (tier !== "full" && tier !== "reduced")) return;
    const canvas = canvasRef.current;
    const host = hostRef.current;
    if (!canvas || !host) return;
    const gl = canvas.getContext("webgl", { alpha: true, antialias: false, powerPreference: "low-power" });
    if (!gl) return;

    const vsSrc = `attribute vec2 a_pos; varying vec2 v_uv; void main(){ v_uv=a_pos*0.5+0.5; gl_Position=vec4(a_pos,0.0,1.0); }`;
    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return gl.getShaderParameter(sh, gl.COMPILE_STATUS) ? sh : null;
    };
    const vs = compile(gl.VERTEX_SHADER, vsSrc);
    const fs = compile(gl.FRAGMENT_SHADER, WORLD_FRAG);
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
    const moodLoc = gl.getUniformLocation(prog, "u_mood");
    const focusLoc = gl.getUniformLocation(prog, "u_focus");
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
    const render = (now: number) => {
      raf = 0;
      if (!inView || document.visibilityState === "hidden") return;
      gl.useProgram(prog);
      gl.enableVertexAttribArray(posLoc);
      gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);
      gl.uniform2f(resLoc, canvas.width, canvas.height);
      gl.uniform1f(timeLoc, (now - start) * 0.001);
      gl.uniform1f(moodLoc, focusRef.current.moodIdx);
      gl.uniform2f(focusLoc, focusRef.current.x, focusRef.current.y);
      gl.uniform1f(redLoc, tier === "reduced" ? 1 : 0);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      raf = window.requestAnimationFrame(render);
    };
    const kick = () => {
      if (!raf && inView && document.visibilityState === "visible") raf = window.requestAnimationFrame(render);
    };
    const io = typeof IntersectionObserver !== "undefined"
      ? new IntersectionObserver((entries) => {
          inView = entries.some((e) => e.isIntersecting);
          if (inView) kick();
        })
      : null;
    io?.observe(host);
    const onVis = () => { if (document.visibilityState === "visible") kick(); };
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("resize", resize);
    kick();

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
  }, [entered, tier]);

  const enterWorld = () => {
    setLoadingWorld(true);
    window.setTimeout(() => {
      setLoadingWorld(false);
      setEntered(true);
    }, 240);
  };

  const cycleMood = () => {
    const next = MOODS[(MOODS.indexOf(mood) + 1) % MOODS.length];
    setMood(next);
  };

  const toggleAudio = () => {
    if (!ambientAudioSrc) return;
    const next = !audioOn;
    setAudioOn(next);
    if (!audioRef.current) {
      audioRef.current = new Audio(ambientAudioSrc);
      audioRef.current.loop = true;
    }
    if (next) void audioRef.current.play().catch(() => {});
    else audioRef.current.pause();
  };

  const activeLayers = ACTIVE_LAYERS_BY_TIER[tier];

  return (
    <section
      ref={hostRef}
      className="gk-wld-shell"
      data-archetype={archetype}
      data-tier={tier}
      data-mood={mood}
      data-active-layers={activeLayers.length}
      aria-label={`${brand} interactive world`}
    >
      {/* Persistent 2D navigation chrome — NEVER replaced by canvas */}
      <header className="gk-wld-chrome">
        <strong>{brand}</strong>
        <nav aria-label="World navigation">
          <ul className="gk-wld-nav" role="list">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          <button type="button" className="gk-wld-btn" onClick={cycleMood}>
            Lighting: {mood}
          </button>
          {entered && (tier === "full" || tier === "reduced") ? (
            <button type="button" className="gk-wld-btn" aria-pressed={freeOrbit} onClick={() => setFreeOrbit((v) => !v)}>
              {freeOrbit ? "Guided tour" : "Free orbit"}
            </button>
          ) : null}
          {ambientAudioSrc ? (
            <button type="button" className="gk-wld-btn" aria-pressed={audioOn} onClick={toggleAudio}>
              {audioOn ? "Sound on" : "Sound off"}
              {ambientAudioKb ? ` (${ambientAudioKb} KB)` : ""}
            </button>
          ) : null}
        </div>
      </header>

      <div className="gk-wld-viewport">
        <div className="gk-wld-backdrop" aria-hidden="true" />
        {entered && (tier === "full" || tier === "reduced") ? (
          <canvas ref={canvasRef} className="gk-wld-canvas" aria-hidden="true" />
        ) : null}

        {/* Landing HTML paints immediately for LCP; ENTER WORLD gate lazy-loads 3D */}
        <div className="gk-wld-gate">
          <h1 style={{ margin: 0, fontSize: "clamp(2rem, 5vw, 3.6rem)", lineHeight: 1.02, letterSpacing: "-0.03em" }}>
            {headline}
          </h1>
          <p style={{ margin: 0, color: "var(--wld-muted)", lineHeight: 1.55 }}>{introCopy}</p>
          {!entered && (tier === "full" || tier === "reduced") ? (
            <button
              type="button"
              className="gk-wld-btn gk-wld-btn--primary"
              style={{ width: "fit-content" }}
              disabled={loadingWorld}
              aria-busy={loadingWorld}
              onClick={enterWorld}
            >
              {loadingWorld ? "Preparing scene…" : "Enter world"}
            </button>
          ) : null}
        </div>

        {/* Avatar-as-Host greeter */}
        <div className="gk-wld-host" role="status" aria-live="polite">
          <span aria-hidden="true">●</span>
          <span>{hostGreeting}</span>
        </div>

        {/* Primary POI navigation */}
        <nav className="gk-wld-poi-layer" aria-label="Points of interest">
          {pois.map((poi) => (
            <button
              key={poi.id}
              type="button"
              className="gk-wld-poi-pin"
              aria-current={poi.id === activePoi?.id ? "location" : undefined}
              onClick={() => setActivePoiId(poi.id)}
            >
              {poi.label}
            </button>
          ))}
        </nav>

        {/* Active POI HTML Interior Panel */}
        {activePoi ? (
          <article className="gk-wld-panel" aria-live="polite">
            <strong style={{ fontSize: "1.15rem" }}>{activePoi.label}</strong>
            <p style={{ margin: 0, color: "var(--wld-muted)", fontSize: "0.92rem" }}>{activePoi.detail}</p>
            <a href={activePoi.href} className="gk-wld-btn" style={{ width: "fit-content", marginTop: 4 }}>
              Open full chapter
            </a>
          </article>
        ) : null}
      </div>

      {/* HTML-inside-shell complete DOM parity directory (SEO + SR + Plain-HTML tier) */}
      <div className="gk-wld-dom-directory" aria-label="Complete directory">
        {pois.map((poi) => (
          <article key={poi.id} id={`poi-${poi.id}`} className="gk-wld-dom-card">
            <a href={poi.href} style={{ color: "var(--wld-ink)", fontWeight: 700, textDecoration: "none" }}>
              {poi.label}
            </a>
            <p style={{ margin: 0, fontSize: "0.86rem", color: "var(--wld-muted)" }}>{poi.summary}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

/** 2. IslandPortfolio (bounded island-planet portfolio) */
export function IslandPortfolio(props: Omit<WorldShellProps, "archetype">) {
  return <WorldShell archetype="island-portfolio" {...props} />;
}

/** 3. CitySitemap (bounded city-as-sitemap world) */
export function CitySitemap(props: Omit<WorldShellProps, "archetype">) {
  return <WorldShell archetype="city-sitemap" {...props} />;
}

/** 4. MuseumHall (bounded museum exhibition interior) */
export function MuseumHall(props: Omit<WorldShellProps, "archetype">) {
  return <WorldShell archetype="museum-hall" {...props} />;
}

/** 5. LandscapeDiorama (bounded procedural landscape diorama) */
export function LandscapeDiorama(props: Omit<WorldShellProps, "archetype">) {
  return <WorldShell archetype="landscape-diorama" {...props} />;
}
