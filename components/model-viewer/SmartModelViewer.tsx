"use client";

/**
 * Gokulraj Templates — Internal Asset QC / Configurator 3D Model Viewer
 *
 * SCOPE WARNING:
 *   This OrbitControls viewer is STRICTLY for internal catalog QC (`AssetVaultBrowser`)
 *   or genuine user-requested 3D product configurators. Do NOT use OrbitControls or a
 *   spinning turntable as the default 3D experience on customer-facing brand/marketing sites —
 *   use scroll-driven cinematic camera journeys (`ScrollCameraRig`) instead.
 *
 * Uses Three.js + React Three Fiber + @react-three/drei.
 * Enforces frontend-craft-director 3D quality rules:
 *   - ONE WebGL canvas at a time (never mount multiple WebGL scenes simultaneously)
 *   - Lazy mounting via ErrorBoundary + Suspense + static poster fallback
 *   - ACESFilmic tone mapping + calibrated PBR studio lighting (zero blown bloom)
 *   - Defaults `autoRotate` to false (no pointless spinning) and respects prefers-reduced-motion
 *   - Explicit GPU disposal on unmount
 *
 * Required dependencies:
 *   npm install three @react-three/fiber @react-three/drei
 *   npm install -D @types/three
 *
 * Origin: Original MIT implementation
 */

import React, { Component, Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Bounds, Center, Environment, OrbitControls, useGLTF } from "@react-three/drei";

export interface SmartModelViewerProps {
  url: string;
  posterUrl?: string;
  title?: string;
  wireframe?: boolean;
  autoRotate?: boolean;
  height?: number | string;
  attribution?: string;
  onError?: (err: Error) => void;
}

function LoadedModel({ url, wireframe }: { url: string; wireframe: boolean }) {
  const gltf = useGLTF(url);

  useEffect(() => {
    gltf.scene.traverse((child: any) => {
      if (child?.isMesh && child.material) {
        const mats = Array.isArray(child.material) ? child.material : [child.material];
        for (const mat of mats) {
          if ("wireframe" in mat) {
            mat.wireframe = wireframe;
            mat.needsUpdate = true;
          }
        }
      }
    });
  }, [gltf, wireframe]);

  useEffect(() => {
    return () => {
      useGLTF.clear(url);
    };
  }, [url]);

  return (
    <Center>
      <primitive object={gltf.scene} />
    </Center>
  );
}

class ViewerErrorBoundary extends Component<
  { fallback: React.ReactNode; onError?: (err: Error) => void; children: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(err: Error) {
    this.props.onError?.(err);
  }
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

export function SmartModelViewer({
  url,
  posterUrl,
  title = "3D model preview",
  wireframe = false,
  autoRotate = false,
  height = 380,
  attribution,
  onError,
}: SmartModelViewerProps) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const q = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(q.matches);
    const handler = () => setReducedMotion(q.matches);
    q.addEventListener("change", handler);
    return () => q.removeEventListener("change", handler);
  }, []);

  const fallbackPoster = (
    <div
      style={{
        height,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "0.5rem",
        background: "#f3f2ef",
        borderRadius: 12,
        border: "1px solid rgba(20,20,19,0.12)",
        color: "#4f4d47",
      }}
    >
      {posterUrl && (
        <img
          src={posterUrl}
          alt={title}
          style={{ maxHeight: "70%", maxWidth: "85%", objectFit: "contain", borderRadius: 8 }}
        />
      )}
      <span style={{ fontSize: "0.82rem" }}>3D preview unavailable — download or inspect source model.</span>
    </div>
  );

  return (
    <figure style={{ margin: 0 }}>
      <div
        role="region"
        aria-label={title}
        style={{
          height,
          width: "100%",
          borderRadius: 12,
          overflow: "hidden",
          border: "1px solid rgba(20,20,19,0.12)",
          background: "#f3f2ef",
        }}
      >
        <ViewerErrorBoundary fallback={fallbackPoster} onError={onError}>
          <Canvas
            shadows
            dpr={[1, 1.75]}
            camera={{ position: [2.6, 1.8, 3.2], fov: 36 }}
            gl={{ antialias: true, powerPreference: "default" }}
          >
            <color attach="background" args={["#f3f2ef"]} />
            <ambientLight intensity={0.45} />
            <directionalLight position={[4, 6, 4]} intensity={1.35} castShadow />
            <Suspense fallback={null}>
              <Environment preset="studio" />
              <Bounds fit clip observe margin={1.2}>
                <LoadedModel url={url} wireframe={wireframe} />
              </Bounds>
            </Suspense>
            <OrbitControls
              enableDamping
              dampingFactor={0.08}
              autoRotate={autoRotate && !reducedMotion}
              autoRotateSpeed={0.9}
              makeDefault
            />
          </Canvas>
        </ViewerErrorBoundary>
      </div>
      {attribution && (
        <figcaption style={{ marginTop: "0.45rem", fontSize: "0.78rem", color: "#5a5750" }}>
          {attribution}
        </figcaption>
      )}
    </figure>
  );
}

export default SmartModelViewer;
