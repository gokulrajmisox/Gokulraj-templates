"use client";
/** Gokulraj Templates — 5. CardCluster3D (rotating cluster swinging with cursor) */
import React, { useEffect, useRef } from "react";
import type { ShowcaseCardItem } from "./FloatingCardGallery";
import "./showcase.css";

export interface CardCluster3DProps {
  items: ShowcaseCardItem[];
  className?: string;
}

export function CardCluster3D({ items, className = "" }: CardCluster3DProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const clusterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const cluster = clusterRef.current;
    if (!wrap || !cluster || typeof window === "undefined") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    let rx = 0, ry = 0, baseRot = 0, raf = 0, visible = false;
    const tick = () => {
      if (!visible) { raf = 0; return; }
      baseRot += 0.18;
      cluster.style.transform = `rotateX(${(-6 + ry * 14).toFixed(2)}deg) rotateY(${(baseRot + rx * 28).toFixed(2)}deg)`;
      raf = window.requestAnimationFrame(tick);
    };
    const onMove = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      rx = ((e.clientX - r.left) / r.width) * 2 - 1;
      ry = ((e.clientY - r.top) / r.height) * 2 - 1;
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !raf) raf = window.requestAnimationFrame(tick);
    });
    io.observe(wrap);
    wrap.addEventListener("pointermove", onMove);
    return () => { io.disconnect(); wrap.removeEventListener("pointermove", onMove); if (raf) window.cancelAnimationFrame(raf); };
  }, []);

  return (
    <div ref={wrapRef} className={`gk-sc-scope gk-sc-cc-wrap ${className}`.trim()}>
      <div ref={clusterRef} className="gk-sc-cc-cluster">
        {items.slice(0, 5).map((it, i) => (
          <div
            key={it.id}
            className="gk-sc-cc-card"
            style={{ transform: `rotateY(${(i / Math.max(1, Math.min(5, items.length))) * 360}deg) translateZ(150px)` }}
          >
            <small style={{ color: "var(--gk-sc-muted)", fontFamily: "ui-monospace, monospace" }}>{String(i + 1).padStart(2, "0")}</small>
            <div>
              <strong style={{ display: "block", fontSize: "1.05rem" }}>{it.title}</strong>
              {it.subtitle ? <span style={{ fontSize: "0.8rem", color: "var(--gk-sc-muted)" }}>{it.subtitle}</span> : null}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
