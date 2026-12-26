"use client";

import React, { useEffect, useRef, useState } from "react";
import { renderHalftone } from "./halftoneEngine";
import type { HalftoneImageProps, HalftoneRenderHandle } from "./types";
import "./halftone.css";

/**
 * HalftoneImage — renders an authentic WebGL GLSL (or Canvas 2D fallback) halftone print
 * directly from the source photograph pixels. Supports transparent PNGs, lazy initialization,
 * DPR capping, resize adaptation, and explicit GPU cleanup on unmount.
 */
export function HalftoneImage({
  src,
  alt,
  aspectRatio,
  crossOrigin = "anonymous",
  className = "",
  onRender,
  style = "fm",
  frequency = 96,
  angle = 45,
  contrast = 1.25,
  intensity = 1,
  inkColor = "#1e1a16",
  secondaryInk = "#9e2420",
  paperColor = "#f3ece0",
  grain = 0.28,
  bleed = 0.22,
  registrationOffset = 1.6,
  transitionDirection = "top-to-bottom",
  transitionStart = 0.18,
  transitionEnd = 0.78,
  dotSize = 1.15,
  preserveAlpha = true,
  forceEngine,
  dprCap = 1.5,
}: HalftoneImageProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const handleRef = useRef<HalftoneRenderHandle | null>(null);
  const [inView, setInView] = useState(false);
  const [failed, setFailed] = useState(false);
  const [ratio, setRatio] = useState<string | undefined>(aspectRatio);

  // Lazy-init when near viewport
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin: "200px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Load image source and initialize engine once
  useEffect(() => {
    if (!inView || !src) return;
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;

    let cancelled = false;
    setFailed(false);

    const img = new Image();
    if (!src.startsWith("data:") && !src.startsWith("blob:")) {
      img.crossOrigin = crossOrigin;
    }

    img.onload = () => {
      if (cancelled) return;
      const natW = img.naturalWidth || 800;
      const natH = img.naturalHeight || 600;
      if (!aspectRatio) setRatio(`${natW} / ${natH}`);

      const dpr = Math.min(window.devicePixelRatio || 1, dprCap);
      const rect = wrap.getBoundingClientRect();
      const targetW = Math.max(1, Math.round((rect.width || natW) * dpr));
      const targetH = Math.max(1, Math.round(targetW * (natH / natW)));

      canvas.width = Math.min(targetW, 1800);
      canvas.height = Math.min(targetH, 1800);

      handleRef.current?.dispose();
      const handle = renderHalftone(canvas, img, {
        style,
        frequency,
        angle,
        contrast,
        intensity,
        inkColor,
        secondaryInk,
        paperColor,
        grain,
        bleed,
        registrationOffset,
        transitionDirection,
        transitionStart,
        transitionEnd,
        dotSize,
        preserveAlpha,
        forceEngine,
        dprCap,
      });
      handleRef.current = handle;
      onRender?.({ engine: handle.engine, width: handle.width, height: handle.height });
    };

    img.onerror = () => {
      if (!cancelled) setFailed(true);
    };
    img.src = src;

    return () => {
      cancelled = true;
      handleRef.current?.dispose();
      handleRef.current = null;
    };
    // Re-init only when source, forced engine, or lazy visibility changes
  }, [inView, src, crossOrigin, forceEngine, dprCap, aspectRatio]);

  // Fast uniform update without re-decoding image or recreating WebGL program
  useEffect(() => {
    const h = handleRef.current;
    if (!h) return;
    h.update({
      style,
      frequency,
      angle,
      contrast,
      intensity,
      inkColor,
      secondaryInk,
      paperColor,
      grain,
      bleed,
      registrationOffset,
      transitionDirection,
      transitionStart,
      transitionEnd,
      dotSize,
      preserveAlpha,
    });
  }, [
    style,
    frequency,
    angle,
    contrast,
    intensity,
    inkColor,
    secondaryInk,
    paperColor,
    grain,
    bleed,
    registrationOffset,
    transitionDirection,
    transitionStart,
    transitionEnd,
    dotSize,
    preserveAlpha,
  ]);

  return (
    <div
      ref={wrapRef}
      className={`gk-ht-frame ${className}`}
      style={ratio ? { aspectRatio: ratio } : undefined}
    >
      {failed ? (
        <img src={src} alt={alt} className="gk-ht-fallback" />
      ) : (
        <canvas
          ref={canvasRef}
          className="gk-ht-canvas"
          role="img"
          aria-label={alt}
        />
      )}
    </div>
  );
}
