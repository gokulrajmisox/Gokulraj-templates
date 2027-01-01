"use client";

/**
 * ParticleLogoFooter — Cursor-reactive dot/particle wordmark rendered on
 * Canvas 2D on fine pointers, with automatic crisp static wordmark fallback
 * on touch devices and prefers-reduced-motion: reduce.
 */

import React, { useEffect, useRef, useState } from "react";
import type { ParticleLogoFooterProps } from "./types";
import { FooterLegalBar } from "./FooterLegalBar";
import "./footers.css";

interface Dot {
  ox: number;
  oy: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
}

export function ParticleLogoFooter({
  brand,
  wordmark,
  links,
  legalLinks,
  contactEmail,
  copyright,
  className = "",
  style,
}: ParticleLogoFooterProps) {
  const label = (wordmark ?? brand).toUpperCase();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [staticFallback, setStaticFallback] = useState(true);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (reduced || !fine) {
      setStaticFallback(true);
      return;
    }
    setStaticFallback(false);

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(320, Math.round(rect.width));
    const h = Math.max(140, Math.round(rect.height));
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.scale(dpr, dpr);

    // Sample pixels from offscreen text
    const off = document.createElement("canvas");
    off.width = w;
    off.height = h;
    const octx = off.getContext("2d");
    if (!octx) return;
    const fontSize = Math.min(h * 0.68, w / Math.max(label.length * 0.72, 3));
    octx.fillStyle = "#ffffff";
    octx.textAlign = "center";
    octx.textBaseline = "middle";
    octx.font = `800 ${Math.round(fontSize)}px ui-sans-serif, system-ui, sans-serif`;
    octx.fillText(label, w / 2, h / 2);

    const img = octx.getImageData(0, 0, w, h).data;
    const dots: Dot[] = [];
    const step = w > 720 ? 7 : 6;
    for (let y = 0; y < h; y += step) {
      for (let x = 0; x < w; x += step) {
        if (img[(y * w + x) * 4 + 3] > 140) {
          dots.push({ ox: x, oy: y, x, y, vx: 0, vy: 0 });
        }
      }
    }

    const pointer = { x: -9999, y: -9999 };
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
    };
    const onLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);

    let raf = 0;
    const render = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#f4f4f1";
      for (const d of dots) {
        const dx = d.x - pointer.x;
        const dy = d.y - pointer.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 76 && dist > 0.01) {
          const force = (76 - dist) / 76;
          d.vx += (dx / dist) * force * 4.2;
          d.vy += (dy / dist) * force * 4.2;
        }
        d.vx = (d.vx + (d.ox - d.x) * 0.14) * 0.78;
        d.vy = (d.vy + (d.oy - d.y) * 0.14) * 0.78;
        d.x += d.vx;
        d.y += d.vy;
        ctx.beginPath();
        ctx.arc(d.x, d.y, 1.9, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = window.requestAnimationFrame(render);
    };
    raf = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(raf);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, [label]);

  return (
    <footer className={`gk-ft-scope gk-ft-particle ${className}`} style={style}>
      <div className="gk-ft-particle-inner">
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

        <div className="gk-ft-particle-canvas-wrap" aria-label={label}>
          {staticFallback ? (
            <p className="gk-ft-particle-fallback">{label}</p>
          ) : (
            <canvas ref={canvasRef} className="gk-ft-particle-canvas" />
          )}
        </div>

        <FooterLegalBar
          brand={brand}
          legalLinks={legalLinks}
          contactEmail={contactEmail}
          copyright={copyright}
        />
      </div>
    </footer>
  );
}
