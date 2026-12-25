"use client";

/**
 * Gokulraj Templates — Unified Custom Cursor System
 *
 * Implements all 14 cursor interactions on ONE pointer listener set and ONE requestAnimationFrame loop:
 *   1. magnetic              6. hover-expand        11. video-preview
 *   2. smooth-follow         7. distortion          12. drag
 *   3. custom-image          8. click-burst         13. section-state
 *   4. text-follow           9. trailing-particles  14. magnetic-attraction
 *   5. label                10. image-preview
 *
 * Governance rules (frontend-craft-director):
 *   - Disabled automatically on touch devices via (hover: hover) and (pointer: fine)
 *   - Respects prefers-reduced-motion: reduce (pauses trails, bursts, distortion, springs)
 *   - Never blocks clicks/scroll/selection (pointer-events: none)
 *   - Preserves native cursor over inputs, textareas, selects, and contenteditable prose
 *   - Zero external dependencies required (pure React + TypeScript + Canvas 2D)
 *
 * Origin: Original MIT implementation (inspired by frontend-craft-director/examples/cursor-specimen)
 * License: MIT
 */

import React, { useEffect, useRef, useState } from "react";
import type { CursorMode, CursorTargetMeta, GokulrajCursorProps } from "./cursorTypes";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
}

const INPUT_SELECTOR = "input, textarea, select, [contenteditable='true']";
const INTERACTIVE_SELECTOR = "a, button, [role='button'], [data-cursor], [data-magnetic]";

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

function readTargetMeta(el: Element | null): CursorTargetMeta {
  if (!el) return {};
  const host = el.closest("[data-cursor], [data-cursor-label], [data-cursor-image], [data-cursor-video], [data-cursor-section]");
  if (!host) return {};
  return {
    mode: (host.getAttribute("data-cursor") as CursorMode) || undefined,
    label: host.getAttribute("data-cursor-label") || undefined,
    image: host.getAttribute("data-cursor-image") || undefined,
    video: host.getAttribute("data-cursor-video") || undefined,
    text: host.getAttribute("data-cursor-text") || undefined,
    section: host.getAttribute("data-cursor-section") || undefined,
    accent: host.getAttribute("data-cursor-accent") || undefined,
  };
}

export function GokulrajCursor({
  mode = "smooth-follow",
  defaultLabel = "View",
  followText = "EXPLORE •",
  customImageUrl,
  accentColor = "#141413",
  hideNativeCursor = false,
  enableClickBurst = true,
  scopeSelector,
  className = "",
}: GokulrajCursorProps) {
  const [eligible, setEligible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [activeMeta, setActiveMeta] = useState<CursorTargetMeta>({});
  const [isInteractive, setIsInteractive] = useState(false);
  const [isInput, setIsInput] = useState(false);
  const [isDown, setIsDown] = useState(false);
  const [visible, setVisible] = useState(false);

  const ringRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLDivElement | null>(null);
  const previewRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const stateRef = useRef({
    x: -100,
    y: -100,
    sx: -100,
    sy: -100,
    vx: 0,
    vy: 0,
    speed: 0,
    angle: 0,
    down: false,
    visible: false,
    lastTime: 0,
    particles: [] as Particle[],
    magneticEl: null as HTMLElement | null,
    magneticRect: null as DOMRect | null,
    mode,
  });

  stateRef.current.mode = activeMeta.mode || mode;

  useEffect(() => {
    if (typeof window === "undefined") return;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () => {
      setEligible(finePointer.matches);
      setReducedMotion(motionQuery.matches);
    };
    update();
    finePointer.addEventListener("change", update);
    motionQuery.addEventListener("change", update);
    return () => {
      finePointer.removeEventListener("change", update);
      motionQuery.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (!eligible) return;

    const prevBodyCursor = document.body.style.cursor;
    if (hideNativeCursor && !scopeSelector && !isInput) {
      document.body.style.cursor = "none";
    }

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d") || null;

    const resize = () => {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const spawnParticles = (x: number, y: number, count: number, speedScale: number) => {
      if (reducedMotion) return;
      const arr = stateRef.current.particles;
      for (let i = 0; i < count; i++) {
        if (arr.length > 90) arr.shift();
        const a = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
        const mag = (0.8 + Math.random() * 1.9) * speedScale;
        arr.push({
          x,
          y,
          vx: Math.cos(a) * mag,
          vy: Math.sin(a) * mag,
          life: 1,
          maxLife: 0.45 + Math.random() * 0.35,
          size: 1.5 + Math.random() * 2.2,
        });
      }
    };

    const resetMagnetic = () => {
      const prev = stateRef.current.magneticEl;
      if (prev) {
        prev.style.transform = "";
        prev.style.transition = "transform 260ms cubic-bezier(0.22, 1, 0.36, 1)";
        stateRef.current.magneticEl = null;
        stateRef.current.magneticRect = null;
      }
    };

    const onMove = (e: PointerEvent) => {
      const st = stateRef.current;
      const target = e.target as Element | null;
      const inScope = scopeSelector ? Boolean(target?.closest(scopeSelector)) : true;
      st.visible = inScope;
      setVisible(inScope);
      if (!inScope) {
        resetMagnetic();
        return;
      }

      st.vx = e.clientX - st.x;
      st.vy = e.clientY - st.y;
      st.speed = Math.hypot(st.vx, st.vy);
      if (st.speed > 0.5) st.angle = Math.atan2(st.vy, st.vx);
      st.x = e.clientX;
      st.y = e.clientY;

      const onInput = Boolean(target?.closest(INPUT_SELECTOR));
      setIsInput(onInput);
      const interactiveEl = target?.closest(INTERACTIVE_SELECTOR) as HTMLElement | null;
      setIsInteractive(Boolean(interactiveEl));
      const meta = readTargetMeta(target);
      setActiveMeta(meta);

      // Mutual magnetic attraction on [data-magnetic] elements (clamped ±10px)
      const magEl = target?.closest("[data-magnetic]") as HTMLElement | null;
      if (magEl && !reducedMotion && (meta.mode === "magnetic" || meta.mode === "magnetic-attraction" || st.mode === "magnetic" || st.mode === "magnetic-attraction" || magEl.hasAttribute("data-magnetic"))) {
        if (stateRef.current.magneticEl !== magEl) resetMagnetic();
        const rect = magEl.getBoundingClientRect();
        stateRef.current.magneticEl = magEl;
        stateRef.current.magneticRect = rect;
        const dx = clamp((e.clientX - (rect.left + rect.width / 2)) * 0.22, -10, 10);
        const dy = clamp((e.clientY - (rect.top + rect.height / 2)) * 0.22, -10, 10);
        magEl.style.transition = "transform 110ms linear";
        magEl.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0)`;
      } else {
        resetMagnetic();
      }

      if ((meta.mode || mode) === "trailing-particles" && st.speed > 1.5) {
        spawnParticles(e.clientX, e.clientY, 1, 0.7);
      }
    };

    const onDown = (e: PointerEvent) => {
      stateRef.current.down = true;
      setIsDown(true);
      if (enableClickBurst || stateRef.current.mode === "click-burst") {
        spawnParticles(e.clientX, e.clientY, 10, 2.2);
      }
    };

    const onUp = () => {
      stateRef.current.down = false;
      setIsDown(false);
    };

    const onLeave = () => {
      stateRef.current.visible = false;
      setVisible(false);
      resetMagnetic();
    };

    let rafId = 0;
    const tick = (now: number) => {
      const st = stateRef.current;
      const dt = Math.min(0.05, st.lastTime ? (now - st.lastTime) / 1000 : 0.016);
      st.lastTime = now;

      const ease = reducedMotion ? 1 : 1 - Math.exp(-14 * dt);
      st.sx += (st.x - st.sx) * ease;
      st.sy += (st.y - st.sy) * ease;

      // Magnetic ring snaps cleanly toward hovered magnetic element center
      let targetX = st.sx;
      let targetY = st.sy;
      if (st.magneticRect && (st.mode === "magnetic" || st.mode === "magnetic-attraction")) {
        targetX = st.magneticRect.left + st.magneticRect.width / 2 + (st.x - (st.magneticRect.left + st.magneticRect.width / 2)) * 0.35;
        targetY = st.magneticRect.top + st.magneticRect.height / 2 + (st.y - (st.magneticRect.top + st.magneticRect.height / 2)) * 0.35;
      }

      // Distortion stretch along velocity vector
      const stretch = !reducedMotion && st.mode === "distortion" ? clamp(st.speed * 0.016, 0, 0.45) : 0;
      const deg = (st.angle * 180) / Math.PI;
      const scaleX = st.down ? 0.82 : 1 + stretch;
      const scaleY = st.down ? 0.82 : 1 - stretch * 0.55;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${targetX.toFixed(1)}px, ${targetY.toFixed(1)}px, 0) translate(-50%, -50%) rotate(${stretch > 0 ? deg.toFixed(1) : 0}deg) scale(${scaleX.toFixed(3)}, ${scaleY.toFixed(3)})`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${st.x.toFixed(1)}px, ${st.y.toFixed(1)}px, 0) translate(-50%, -50%)`;
      }
      if (labelRef.current) {
        const lx = clamp(st.sx + 18, 16, window.innerWidth - 150);
        const ly = clamp(st.sy + 18, 16, window.innerHeight - 48);
        labelRef.current.style.transform = `translate3d(${lx.toFixed(1)}px, ${ly.toFixed(1)}px, 0)`;
      }
      if (previewRef.current) {
        const px = clamp(st.sx + 24, 16, window.innerWidth - 236);
        const py = clamp(st.sy - 84, 16, window.innerHeight - 172);
        previewRef.current.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0)`;
      }

      // Canvas particle layer
      if (ctx && canvas) {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        for (let i = st.particles.length - 1; i >= 0; i--) {
          const p = st.particles[i];
          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 0.94;
          p.vy *= 0.94;
          p.life -= dt / p.maxLife;
          if (p.life <= 0) {
            st.particles.splice(i, 1);
            continue;
          }
          ctx.globalAlpha = clamp(p.life, 0, 1);
          ctx.fillStyle = accentColor;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    window.addEventListener("mouseleave", onLeave);
    window.addEventListener("resize", resize);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      document.body.style.cursor = prevBodyCursor;
      resetMagnetic();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("resize", resize);
      window.cancelAnimationFrame(rafId);
    };
  }, [eligible, reducedMotion, hideNativeCursor, scopeSelector, enableClickBurst, accentColor, mode, isInput]);

  if (!eligible) return null;

  const effectiveMode: CursorMode = activeMeta.mode || mode;
  const effectiveAccent = activeMeta.accent || accentColor;
  const activeLabel =
    effectiveMode === "drag"
      ? activeMeta.label || "Drag"
      : effectiveMode === "section-state"
      ? activeMeta.section || activeMeta.label || defaultLabel
      : effectiveMode === "label"
      ? activeMeta.label || defaultLabel
      : null;
  const showPreview = (effectiveMode === "image-preview" && activeMeta.image) || (effectiveMode === "video-preview" && activeMeta.video);
  const showOverlay = visible && !isInput;
  const ringSize =
    effectiveMode === "hover-expand" || (isInteractive && effectiveMode !== "custom-image")
      ? 52
      : effectiveMode === "drag"
      ? 60
      : 32;

  return (
    <div
      aria-hidden="true"
      className={className}
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 9999,
        opacity: showOverlay ? 1 : 0,
        transition: "opacity 160ms ease",
      }}
    >
      <canvas ref={canvasRef} style={{ position: "fixed", inset: 0, pointerEvents: "none" }} />

      <div
        ref={ringRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: `${ringSize}px`,
          height: `${ringSize}px`,
          borderRadius: "9999px",
          border: effectiveMode === "custom-image" ? "none" : `1.5px solid ${effectiveAccent}`,
          background:
            effectiveMode === "hover-expand" && isInteractive
              ? `${effectiveAccent}18`
              : isDown
              ? `${effectiveAccent}12`
              : "transparent",
          transition: "width 180ms cubic-bezier(0.22,1,0.36,1), height 180ms cubic-bezier(0.22,1,0.36,1), background 160ms ease",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          willChange: "transform",
        }}
      >
        {effectiveMode === "custom-image" && (activeMeta.image || customImageUrl) && (
          <img
            src={activeMeta.image || customImageUrl}
            alt=""
            style={{ width: 40, height: 40, borderRadius: "50%", objectFit: "cover" }}
          />
        )}
      </div>

      {effectiveMode !== "custom-image" && (
        <div
          ref={dotRef}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "5px",
            height: "5px",
            borderRadius: "9999px",
            background: effectiveAccent,
            willChange: "transform",
          }}
        />
      )}

      {(activeLabel || effectiveMode === "text-follow") && (
        <div
          ref={labelRef}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            padding: "4px 10px",
            borderRadius: "9999px",
            background: effectiveAccent,
            color: "#ffffff",
            fontFamily: "ui-monospace, SFMono-Regular, monospace",
            fontSize: "11px",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            whiteSpace: "nowrap",
            willChange: "transform",
          }}
        >
          {effectiveMode === "text-follow" ? activeMeta.text || followText : activeLabel}
        </div>
      )}

      {showPreview && (
        <div
          ref={previewRef}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "212px",
            height: "140px",
            borderRadius: "10px",
            overflow: "hidden",
            border: "1px solid rgba(0,0,0,0.12)",
            boxShadow: "0 16px 40px rgba(0,0,0,0.18)",
            background: "#141413",
            willChange: "transform",
          }}
        >
          {effectiveMode === "image-preview" && activeMeta.image && (
            <img src={activeMeta.image} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          )}
          {effectiveMode === "video-preview" && activeMeta.video && (
            <video
              src={activeMeta.video}
              autoPlay
              muted
              loop
              playsInline
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          )}
        </div>
      )}
    </div>
  );
}

export default GokulrajCursor;
