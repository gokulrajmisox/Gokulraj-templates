"use client";

/**
 * Gokulraj Templates — 3D Library Reusable R3F Components
 * Module: GLBViewer (production-ready responsive viewer with OrbitControls, poster fallback & reduced-motion)
 */

import React, { Component, Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Bounds, Center, OrbitControls } from "@react-three/drei";
import { EnvironmentScene } from "./EnvironmentScene";
import { ModelLoader } from "./ModelLoader";

export interface GLBViewerProps {
  url: string;
  posterUrl?: string;
  title?: string;
  height?: number | string;
  autoRotate?: boolean;
  background?: string;
  attribution?: string;
  dpr?: [number, number];
}

class ErrorBoundary extends Component<{ fallback: React.ReactNode; children: React.ReactNode }, { error: boolean }> {
  state = { error: false };
  static getDerivedStateFromError() { return { error: true }; }
  render() { return this.state.error ? this.props.fallback : this.props.children; }
}

export function GLBViewer({
  url,
  posterUrl,
  title = "3D Model",
  height = 420,
  autoRotate = false,
  background = "#f3f1ec",
  attribution,
  dpr = [1, 1.5],
}: GLBViewerProps) {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const fn = () => setReduced(mq.matches);
    mq.addEventListener("change", fn);
    return () => mq.removeEventListener("change", fn);
  }, []);

  const fallback = (
    <div style={{ height, background, borderRadius: 12, display: "grid", placeItems: "center", padding: "1rem", border: "1px solid rgba(20,20,19,0.12)" }}>
      {posterUrl ? <img src={posterUrl} alt={title} style={{ maxHeight: "80%", maxWidth: "85%", objectFit: "contain" }} /> : <span>{title}</span>}
    </div>
  );

  return (
    <figure style={{ margin: 0 }}>
      <div role="region" aria-label={title} style={{ height, width: "100%", borderRadius: 12, overflow: "hidden", border: "1px solid rgba(20,20,19,0.12)", background }}>
        <ErrorBoundary fallback={fallback}>
          <Canvas shadows dpr={dpr} camera={{ position: [2.8, 1.8, 3.2], fov: 36 }}>
            <EnvironmentScene background={background}>
              <Suspense fallback={null}>
                <Bounds fit clip observe margin={1.2}>
                  <Center>
                    <ModelLoader url={url} />
                  </Center>
                </Bounds>
              </Suspense>
            </EnvironmentScene>
            <OrbitControls enableDamping dampingFactor={0.08} autoRotate={autoRotate && !reduced} autoRotateSpeed={0.8} makeDefault />
          </Canvas>
        </ErrorBoundary>
      </div>
      {attribution && <figcaption style={{ marginTop: "0.4rem", fontSize: "0.78rem", color: "#5c5850" }}>{attribution}</figcaption>}
    </figure>
  );
}

export default GLBViewer;
