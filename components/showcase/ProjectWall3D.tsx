"use client";
/** Gokulraj Templates — 4. ProjectWall3D (dark tilting 3D floor with inertia) */
import React, { useEffect, useRef } from "react";
import type { ShowcaseCardItem } from "./FloatingCardGallery";
import "./showcase.css";

export interface ProjectWall3DProps {
  items: ShowcaseCardItem[];
  className?: string;
}

export function ProjectWall3D({ items, className = "" }: ProjectWall3DProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const planeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const plane = planeRef.current;
    if (!wrap || !plane || typeof window === "undefined") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0, active = true;
    const tick = () => {
      if (!active) { raf = 0; return; }
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      plane.style.transform = `rotateX(${(52 - cy * 12).toFixed(2)}deg) rotateZ(${(cx * -6).toFixed(2)}deg) translate3d(${(cx * -42).toFixed(1)}px, ${(cy * -28).toFixed(1)}px, 0)`;
      if (Math.abs(tx - cx) > 0.002 || Math.abs(ty - cy) > 0.002) {
        raf = window.requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    };
    const onMove = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width) * 2 - 1;
      ty = ((e.clientY - r.top) / r.height) * 2 - 1;
      if (!raf) raf = window.requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([entry]) => {
      active = entry.isIntersecting;
      if (active && !raf) raf = window.requestAnimationFrame(tick);
    });
    io.observe(wrap);
    plane.style.transform = "rotateX(52deg)";
    wrap.addEventListener("pointermove", onMove);
    return () => { io.disconnect(); wrap.removeEventListener("pointermove", onMove); if (raf) window.cancelAnimationFrame(raf); };
  }, []);

  return (
    <div ref={wrapRef} className={`gk-sc-scope gk-sc-pw-wrap ${className}`.trim()}>
      <div ref={planeRef} className="gk-sc-pw-plane">
        {items.map((it) => (
          <a key={it.id} href={it.href ?? "#"} className="gk-sc-pw-tile">
            {it.image ? <img src={it.image} alt={it.title} loading="lazy" /> : null}
            <span>{it.title}</span>
          </a>
        ))}
      </div>
    </div>
  );
}
