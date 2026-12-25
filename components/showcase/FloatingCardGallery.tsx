"use client";
/**
 * Gokulraj Templates — 1. FloatingCardGallery
 * Scattered cards drift into a rotating 3D ring on progress 0->0.55,
 * then settle into a tilted wall on progress 0.55->1.
 * Original MIT implementation. Zero runtime dependencies.
 */
import React, { useEffect, useRef, useState } from "react";
import "./showcase.css";

export interface ShowcaseCardItem {
  id: string;
  title: string;
  subtitle?: string;
  image?: string;
  href?: string;
}

export interface FloatingCardGalleryProps {
  items: ShowcaseCardItem[];
  /** Optional controlled progress [0..1]; if omitted, user can scrub with range slider */
  progress?: number;
  className?: string;
}

export function FloatingCardGallery({ items, progress: ctrl, className = "" }: FloatingCardGalleryProps) {
  const [internal, setInternal] = useState(0);
  const p = Math.max(0, Math.min(1, ctrl ?? internal));
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const reduced = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const n = items.length || 1;
    cardRefs.current.forEach((el, i) => {
      if (!el) return;
      if (reduced) {
        const col = (i % 3) - 1;
        const row = Math.floor(i / 3) - 0.5;
        el.style.transform = `translate3d(${col * 145}px, ${row * 165}px, 0)`;
        return;
      }
      // Phase A: scattered -> ring (0..0.55), Phase B: ring -> tilted wall (0.55..1)
      const seed = i * 2.39996;
      const sx = Math.cos(seed) * 260;
      const sy = Math.sin(seed * 1.3) * 140;
      const sz = -80 + (i % 3) * 40;

      const angle = (i / n) * Math.PI * 2 + p * Math.PI * 1.1;
      const rx = Math.sin(angle) * 220;
      const ry = Math.cos(angle * 2) * 22;
      const rz = Math.cos(angle) * 180;

      const cols = Math.min(3, n);
      const col = (i % cols) - (cols - 1) / 2;
      const row = Math.floor(i / cols) - (Math.ceil(n / cols) - 1) / 2;
      const wx = col * 170;
      const wy = row * 190;
      const wz = 0;

      let x: number, y: number, z: number, rotY: number, rotX = 0;
      if (p < 0.55) {
        const t = p / 0.55;
        const e = 1 - Math.pow(1 - t, 3);
        x = sx + (rx - sx) * e;
        y = sy + (ry - sy) * e;
        z = sz + (rz - sz) * e;
        rotY = (angle * 180) / Math.PI * e * 0.65;
      } else {
        const t = (p - 0.55) / 0.45;
        const e = 1 - Math.pow(1 - t, 3);
        x = rx + (wx - rx) * e;
        y = ry + (wy - ry) * e;
        z = rz + (wz - rz) * e;
        rotY = -12 * e;
        rotX = 10 * e;
      }
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${rotY.toFixed(1)}deg) rotateX(${rotX.toFixed(1)}deg)`;
    });
  }, [items, p]);

  return (
    <div className={`gk-sc-scope ${className}`.trim()}>
      <div className="gk-sc-fcg-viewport">
        <div ref={stageRef} className="gk-sc-fcg-stage">
          {items.map((item, idx) => (
            <div key={item.id} ref={(el) => { cardRefs.current[idx] = el; }} className="gk-sc-fcg-card">
              {item.image ? <img src={item.image} alt={item.title} loading="lazy" /> : null}
              <span>{item.title}</span>
            </div>
          ))}
        </div>
      </div>
      {ctrl === undefined ? (
        <label className="gk-sc-fcg-controls">
          <span>Scroll phase</span>
          <input type="range" min={0} max={100} value={Math.round(p * 100)} onChange={(e) => setInternal(Number(e.target.value) / 100)} style={{ flex: 1, minHeight: 44 }} aria-label="Gallery transition phase" />
          <span style={{ fontVariantNumeric: "tabular-nums" }}>{Math.round(p * 100)}%</span>
        </label>
      ) : null}
    </div>
  );
}
