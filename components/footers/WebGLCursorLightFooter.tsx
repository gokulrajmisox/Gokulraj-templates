"use client";

/**
 * WebGLCursorLightFooter — Pure WebGL fragment shader illuminating a sculptural
 * grid of brand tiles near the cursor. Enforces DPR <= 2 cap, full WebGL
 * disposal on unmount, and automatic static radial-lit fallback on mobile,
 * coarse pointers, non-WebGL browsers, and prefers-reduced-motion: reduce.
 */

import React, { useEffect, useRef } from "react";
import type { WebGLCursorLightFooterProps } from "./types";
import { FooterLegalBar } from "./FooterLegalBar";
import "./footers.css";

function hexToRgb01(hex: string): [number, number, number] {
  const clean = hex.replace("#", "").trim();
  if (clean.length !== 6) return [0.9, 0.35, 0.2];
  const n = parseInt(clean, 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

export function WebGLCursorLightFooter({
  brand,
  tagline,
  wordmark,
  links,
  glowColor = "#e55a34",
  legalLinks,
  contactEmail,
  copyright,
  className = "",
  style,
}: WebGLCursorLightFooterProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const isNarrow = window.innerWidth < 768;
    if (reduced || !fine || isNarrow) return;

    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;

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
    const fsSrc = `
      precision mediump float;
      varying vec2 v_uv;
      uniform vec2 u_res;
      uniform vec2 u_mouse;
      uniform vec3 u_glow;
      void main() {
        vec2 px = v_uv * u_res;
        vec2 cell = mod(px, 44.0) - 22.0;
        float box = smoothstep(19.0, 16.5, max(abs(cell.x), abs(cell.y)));
        float dist = distance(px, u_mouse);
        float light = exp(-dist * dist / 38000.0);
        vec3 base = vec3(0.08, 0.085, 0.098);
        vec3 col = base + u_glow * light * (0.35 + 0.65 * box);
        gl_FragColor = vec4(col, 0.92);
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
    const fs = compile(gl.FRAGMENT_SHADER, fsSrc);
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
    const mouseLoc = gl.getUniformLocation(prog, "u_mouse");
    const glowLoc = gl.getUniformLocation(prog, "u_glow");
    const [r, g, b] = hexToRgb01(glowColor);

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      const rect = stage.getBoundingClientRect();
      canvas.width = Math.max(1, Math.round(rect.width * dpr));
      canvas.height = Math.max(1, Math.round(rect.height * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();

    const mouse = { x: canvas.width * 0.5, y: canvas.height * 0.5, tx: canvas.width * 0.5, ty: canvas.height * 0.5 };
    const onMove = (e: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      mouse.tx = (e.clientX - rect.left) * dpr;
      mouse.ty = (rect.height - (e.clientY - rect.top)) * dpr;
    };
    stage.addEventListener("pointermove", onMove);
    window.addEventListener("resize", resize);

    let raf = 0;
    const draw = () => {
      mouse.x += (mouse.tx - mouse.x) * 0.14;
      mouse.y += (mouse.ty - mouse.y) * 0.14;
      gl.useProgram(prog);
      gl.enableVertexAttribArray(posLoc);
      gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);
      gl.uniform2f(resLoc, canvas.width, canvas.height);
      gl.uniform2f(mouseLoc, mouse.x, mouse.y);
      gl.uniform3f(glowLoc, r, g, b);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      raf = window.requestAnimationFrame(draw);
    };
    raf = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(raf);
      stage.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", resize);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [glowColor]);

  return (
    <footer className={`gk-ft-scope gk-ft-webgl ${className}`} style={style}>
      <div ref={stageRef} className="gk-ft-webgl-stage">
        <canvas ref={canvasRef} className="gk-ft-webgl-canvas" aria-hidden="true" />
        <div className="gk-ft-webgl-content">
          <div className="gk-ft-dash-head">
            <div>
              <strong style={{ fontSize: "clamp(1.6rem, 4vw, 2.8rem)", letterSpacing: "-0.03em", display: "block" }}>
                {wordmark ?? brand}
              </strong>
              {tagline ? <span style={{ color: "var(--gk-ft-muted)" }}>{tagline}</span> : null}
            </div>
            <nav aria-label="Footer navigation">
              <ul className="gk-ft-links" role="list">
                {links.map((link) => (
                  <li key={link.href}>
                    <a className="gk-ft-link" href={link.href}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <FooterLegalBar
            brand={brand}
            legalLinks={legalLinks}
            contactEmail={contactEmail}
            copyright={copyright}
          />
        </div>
      </div>
    </footer>
  );
}
