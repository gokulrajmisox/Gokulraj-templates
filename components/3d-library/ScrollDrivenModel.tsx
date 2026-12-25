"use client";

/**
 * Gokulraj Templates — 3D Library Reusable R3F Components
 * Module: ScrollDrivenModel (scrubs rotation/position smoothly from normalized scroll progress [0..1])
 */

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { ModelLoader } from "./ModelLoader";

export interface ScrollDrivenModelProps {
  url: string;
  /** Single unified scroll progress [0..1], e.g. from GSAP ScrollTrigger */
  progress: number;
  rotateYRange?: [number, number];
  positionYRange?: [number, number];
  scale?: number;
}

export function ScrollDrivenModel({
  url,
  progress,
  rotateYRange = [0, Math.PI * 1.5],
  positionYRange = [-0.25, 0.25],
  scale = 1,
}: ScrollDrivenModelProps) {
  const groupRef = useRef<THREE.Group | null>(null);
  const smoothed = useRef(THREE.MathUtils.clamp(progress, 0, 1));

  useFrame((_, rawDelta) => {
    const g = groupRef.current;
    if (!g) return;
    const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const goal = THREE.MathUtils.clamp(progress, 0, 1);
    const dt = Math.min(rawDelta, 0.05);
    smoothed.current = reduced ? goal : THREE.MathUtils.lerp(smoothed.current, goal, 1 - Math.exp(-8 * dt));
    const t = smoothed.current;
    g.rotation.y = THREE.MathUtils.lerp(rotateYRange[0], rotateYRange[1], t);
    g.position.y = THREE.MathUtils.lerp(positionYRange[0], positionYRange[1], t);
  });

  return (
    <group ref={groupRef} scale={scale}>
      <ModelLoader url={url} />
    </group>
  );
}

export default ScrollDrivenModel;
