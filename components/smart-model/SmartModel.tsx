"use client";

/**
 * Gokulraj Templates — Contextual Lazy 3D Model Component
 *
 * Mounts SmartModelViewer only when the container enters the viewport (IntersectionObserver),
 * displaying the model's lightweight thumbnail poster first.
 *
 * Origin: Original MIT implementation
 */

import React, { useEffect, useRef, useState } from "react";
import { SmartModelViewer } from "../model-viewer/SmartModelViewer";

export interface SmartModelProps {
  modelUrl: string;
  posterUrl: string;
  title: string;
  attribution?: string;
  height?: number | string;
  eager?: boolean;
}

export function SmartModel({
  modelUrl,
  posterUrl,
  title,
  attribution,
  height = 360,
  eager = false,
}: SmartModelProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(eager);

  useEffect(() => {
    if (eager || active) return;
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          obs.disconnect();
        }
      },
      { rootMargin: "200px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [eager, active]);

  return (
    <div ref={hostRef} style={{ width: "100%", minHeight: height }}>
      {active ? (
        <SmartModelViewer
          url={modelUrl}
          posterUrl={posterUrl}
          title={title}
          attribution={attribution}
          height={height}
        />
      ) : (
        <button
          type="button"
          onClick={() => setActive(true)}
          aria-label={`Load interactive 3D preview for ${title}`}
          style={{
            width: "100%",
            height,
            borderRadius: 12,
            border: "1px solid rgba(20,20,19,0.14)",
            background: "#f3f2ef",
            padding: 0,
            overflow: "hidden",
            position: "relative",
            cursor: "pointer",
          }}
        >
          <img src={posterUrl} alt={title} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          <span
            style={{
              position: "absolute",
              bottom: 12,
              right: 12,
              padding: "6px 12px",
              borderRadius: 9999,
              background: "#141413",
              color: "#f7f5f0",
              fontSize: "0.78rem",
            }}
          >
            Load 3D Model
          </span>
        </button>
      )}
    </div>
  );
}

export default SmartModel;
