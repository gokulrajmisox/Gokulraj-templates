"use client";

import React, { useRef, useState } from "react";
import type { DragTiltCardProps } from "./types";
import "./microinteractions.css";

/**
 * DragTiltCard — card rotates softly in response to drag velocity and settles
 * naturally back to rest on release. Touch-safe and respects reduced motion.
 */
export function DragTiltCard({
  children,
  maxTiltDeg = 12,
  maxDragPx = 28,
  className = "",
  ariaLabel,
}: DragTiltCardProps) {
  const [dragging, setDragging] = useState(false);
  const [pose, setPose] = useState({ x: 0, y: 0, rx: 0, ry: 0 });
  const dragRef = useRef({ active: false, startX: 0, startY: 0, lastX: 0, lastY: 0, lastT: 0 });

  const reducedMotion = () =>
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      lastY: e.clientY,
      lastT: performance.now(),
    };
    setDragging(true);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const now = performance.now();
    const dt = Math.max(8, now - dragRef.current.lastT);
    const vx = (e.clientX - dragRef.current.lastX) / dt;
    const vy = (e.clientY - dragRef.current.lastY) / dt;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;
    dragRef.current.lastT = now;

    if (reducedMotion()) return;
    const dx = Math.tanh((e.clientX - dragRef.current.startX) / 90) * maxDragPx;
    const dy = Math.tanh((e.clientY - dragRef.current.startY) / 90) * maxDragPx;
    const ry = clamp(vx * 18 + dx * 0.14, -maxTiltDeg, maxTiltDeg);
    const rx = clamp(-vy * 18 - dy * 0.14, -maxTiltDeg, maxTiltDeg);
    setPose({ x: dx, y: dy, rx, ry });
  };

  const endDrag = () => {
    dragRef.current.active = false;
    setDragging(false);
    setPose({ x: 0, y: 0, rx: 0, ry: 0 });
  };

  return (
    <div className={`gk-mi-tilt-stage ${className}`.trim()}>
      <div
        role="group"
        aria-label={ariaLabel}
        tabIndex={0}
        data-dragging={dragging ? "true" : "false"}
        className="gk-mi-tilt gk-mi-focus"
        style={{
          transform: `translate3d(${pose.x.toFixed(1)}px, ${pose.y.toFixed(1)}px, 0) rotateX(${pose.rx.toFixed(2)}deg) rotateY(${pose.ry.toFixed(2)}deg)`,
          willChange: dragging ? "transform" : undefined,
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        {children}
      </div>
    </div>
  );
}
