"use client";
/**
 * Gokulraj Templates — 2. UnderwaterRepel
 * Lazy-initialized HTML5 Canvas 2D concentric water-ripple displacement overlay
 * (DPR capped at 1.5, paused off-screen, static fallback on reduced-motion).
 * Original MIT implementation. Zero WebGL/runtime dependencies.
 */
import React, { useEffect, useRef } from "react";
import "./showcase.css";

export interface UnderwaterRepelProps {
  children: React.ReactNode;
  className?: string;
}

interface Ripple { x: number; y: number; r: number; a: number; }

export function UnderwaterRepel({ children, className = "" }: UnderwaterRepelProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ripplesRef = useRef<Ripple[]>([]);
  const visibleRef = useRef(false);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas || typeof window === "undefined") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const resize = () => {
      const r = wrap.getBoundingClientRect();
      canvas.width = Math.max(1, Math.round(r.width * dpr));
      canvas.height = Math.max(1, Math.round(r.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const draw = () => {
      rafId = 0;
      const r = wrap.getBoundingClientRect();
      ctx.clearRect(0, 0, r.width, r.height);
      const next: Ripple[] = [];
      for (const rip of ripplesRef.current) {
        rip.r += 2.6;
        rip.a *= 0.94;
        if (rip.a < 0.02) continue;
        ctx.beginPath();
        ctx.arc(rip.x, rip.y, rip.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(20, 20, 19, ${rip.a * 0.22})`;
        ctx.lineWidth = 1.6;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(rip.x, rip.y, Math.max(0, rip.r - 10), 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 255, 255, ${rip.a * 0.45})`;
        ctx.lineWidth = 1.1;
        ctx.stroke();
        next.push(rip);
      }
      ripplesRef.current = next;
      if (visibleRef.current && next.length > 0) rafId = window.requestAnimationFrame(draw);
    };

    const kick = () => { if (!rafId && visibleRef.current) rafId = window.requestAnimationFrame(draw); };
    const onMove = (e: PointerEvent) => {
      const rect = wrap.getBoundingClientRect();
      if (ripplesRef.current.length > 24) ripplesRef.current.shift();
      ripplesRef.current.push({ x: e.clientX - rect.left, y: e.clientY - rect.top, r: 6, a: 0.9 });
      kick();
    };

    const io = new IntersectionObserver(([entry]) => {
      visibleRef.current = entry.isIntersecting;
      if (entry.isIntersecting) kick();
    });
    io.observe(wrap);
    wrap.addEventListener("pointermove", onMove);
    window.addEventListener("resize", resize);
    return () => {
      io.disconnect();
      wrap.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div ref={wrapRef} className={`gk-sc-scope gk-sc-ur-wrap ${className}`.trim()}>
      <div className="gk-sc-ur-content">{children}</div>
      <canvas ref={canvasRef} className="gk-sc-ur-canvas" aria-hidden="true" />
    </div>
  );
}
