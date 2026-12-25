"use client";

/**
 * Gokulraj Templates — 3D Library Reusable R3F Components
 * Module: ModelShowcase (lazy hero/section showcase with poster fallback + HTML copy slot)
 */

import React, { useEffect, useRef, useState } from "react";
import { GLBViewer } from "./GLBViewer";

export interface ModelShowcaseProps {
  title: string;
  description?: string;
  url: string;
  posterUrl?: string;
  attribution?: string;
  children?: React.ReactNode;
}

export function ModelShowcase({
  title,
  description,
  url,
  posterUrl,
  attribution,
  children,
}: ModelShowcaseProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") { setVisible(true); return; }
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); obs.disconnect(); }
    }, { rootMargin: "200px" });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
        gap: "1.5rem",
        alignItems: "center",
      }}
    >
      <div>
        <h2 style={{ margin: "0 0 0.5rem", letterSpacing: "-0.02em" }}>{title}</h2>
        {description && <p style={{ margin: "0 0 1rem", color: "#5c5850", lineHeight: 1.55 }}>{description}</p>}
        {children}
      </div>
      <div>
        {visible ? (
          <GLBViewer url={url} posterUrl={posterUrl} title={title} attribution={attribution} autoRotate />
        ) : (
          <div style={{ height: 420, borderRadius: 12, background: "#f3f1ec", border: "1px solid rgba(20,20,19,0.12)", display: "grid", placeItems: "center" }}>
            {posterUrl && <img src={posterUrl} alt={title} loading="lazy" style={{ maxHeight: "82%", maxWidth: "85%", objectFit: "contain" }} />}
          </div>
        )}
      </div>
    </section>
  );
}

export default ModelShowcase;
