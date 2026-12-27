"use client";

import React, { useRef, useState } from "react";
import type { ElasticPullProps } from "./types";
import "./microinteractions.css";

/**
 * ElasticPull — overscroll/pull beyond the top edge stretches with progressive
 * resistance and snaps back with controlled elasticity on release.
 */
export function ElasticPull({
  children,
  onRefresh,
  thresholdPx = 56,
  maxPullPx = 104,
  pullLabel = "Pull to refresh",
  releaseLabel = "Release to refresh",
  refreshingLabel = "Refreshing…",
  className = "",
}: ElasticPullProps) {
  const [pull, setPull] = useState(0);
  const [pulling, setPulling] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const startYRef = useRef<number | null>(null);

  const reducedMotion = () =>
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (refreshing || (e.button !== 0 && e.pointerType === "mouse")) return;
    startYRef.current = e.clientY;
    setPulling(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (startYRef.current === null || refreshing) return;
    const raw = Math.max(0, e.clientY - startYRef.current);
    const damped = Math.tanh(raw / (maxPullPx * 1.6)) * maxPullPx;
    setPull(reducedMotion() ? Math.min(raw, thresholdPx) : damped);
  };

  const finishPull = async () => {
    if (startYRef.current === null) return;
    const triggered = pull >= thresholdPx && Boolean(onRefresh);
    startYRef.current = null;
    setPulling(false);

    if (triggered && onRefresh) {
      setRefreshing(true);
      setPull(44);
      try {
        await onRefresh();
      } finally {
        setRefreshing(false);
        setPull(0);
      }
    } else {
      setPull(0);
    }
  };

  const statusText = refreshing
    ? refreshingLabel
    : pull >= thresholdPx
      ? releaseLabel
      : pullLabel;

  return (
    <div
      className={`gk-mi-pull-root ${className}`.trim()}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={finishPull}
      onPointerCancel={finishPull}
    >
      <div
        className="gk-mi-pull-indicator"
        aria-live="polite"
        style={{
          transform: `translateY(${Math.min(0, pull - 44).toFixed(1)}px)`,
          opacity: Math.min(1, pull / 32),
        }}
      >
        {statusText}
      </div>
      <div
        data-pulling={pulling ? "true" : "false"}
        className="gk-mi-pull-body"
        style={{
          transform: `translateY(${reducedMotion() ? 0 : pull.toFixed(1)}px)`,
          willChange: pulling ? "transform" : undefined,
        }}
      >
        {children}
      </div>
    </div>
  );
}
