"use client";

/**
 * Gokulraj Templates — Scroll-Driven Camera Choreography Rig & Quality Tier Helper
 *
 * Implements community-validated 3D web engineering patterns:
 *   - CatmullRomCurve3 spline camera path + averaged look-ahead target (avoids corner whip/jitter)
 *   - Driven by a single normalized progress scalar [0..1] (forward & reverse reversible)
 *   - Automatic quality tier detection (HIGH | MEDIUM | LOW) capping DPR & post-FX
 *   - Respects prefers-reduced-motion (snaps cleanly to resting waypoint without oscillation)
 *   - 6px pointer-delta click-vs-drag guard helper so orbiting doesn't trigger accidental clicks
 *   - Zero React state updates inside useFrame
 *
 * Required dependencies:
 *   npm install three @react-three/fiber
 *   npm install -D @types/three
 *
 * Governing standard: frontend-craft-director/references/3d-web-experience-director.md
 * Origin: Original MIT implementation
 */

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

export type QualityTier = "HIGH" | "MEDIUM" | "LOW";

export interface CameraWaypoint {
  position: [number, number, number];
  target: [number, number, number];
  fov?: number;
}

export interface ScrollCameraRigProps {
  /** Ordered camera waypoints from hero (0) to final CTA (1) */
  waypoints: CameraWaypoint[];
  /** Single unified scroll progress scalar clamped to [0, 1] */
  progress: number;
  /** Optional subtle pointer parallax offset ([-1..1]) — disabled on mobile/reduced-motion */
  pointerOffset?: { x: number; y: number };
  /** Show temporary debug tubes for camera position & look-at splines (dev only) */
  debug?: boolean;
  /** Exponential damping factor (higher = tighter scroll lock) */
  damping?: number;
  /** Simplify motion automatically on mobile / low tier */
  qualityTier?: QualityTier;
}

export function detectQualityTier(): QualityTier {
  if (typeof window === "undefined") return "MEDIUM";
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouch = window.matchMedia("(pointer: coarse)").matches;
  const memory = (navigator as any).deviceMemory as number | undefined;
  const cores = navigator.hardwareConcurrency || 4;

  if (reduced || (memory !== undefined && memory <= 2) || (isTouch && cores <= 4)) return "LOW";
  if (isTouch || (memory !== undefined && memory <= 4) || cores <= 4) return "MEDIUM";
  return "HIGH";
}

export function getDprCap(tier: QualityTier): [number, number] {
  if (tier === "LOW") return [1, 1];
  if (tier === "MEDIUM") return [1, 1.5];
  return [1, 2];
}

/**
 * Click-vs-drag guard (6px threshold) so dragging to orbit a 3D scene
 * never accidentally opens a hotspot or project link.
 */
export function createClickGuard(thresholdPx = 6) {
  let startX = 0;
  let startY = 0;
  return {
    onPointerDown(clientX: number, clientY: number) {
      startX = clientX;
      startY = clientY;
    },
    isClick(clientX: number, clientY: number) {
      return Math.hypot(clientX - startX, clientY - startY) < thresholdPx;
    },
  };
}

export function ScrollCameraRig({
  waypoints,
  progress,
  pointerOffset,
  debug = false,
  damping = 7,
  qualityTier = "MEDIUM",
}: ScrollCameraRigProps) {
  const { camera } = useThree();
  const smoothedProgress = useRef(THREE.MathUtils.clamp(progress, 0, 1));
  const targetVec = useMemo(() => new THREE.Vector3(), []);
  const posVec = useMemo(() => new THREE.Vector3(), []);
  const sampleTmp = useMemo(() => new THREE.Vector3(), []);
  const reducedMotionRef = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const q = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionRef.current = q.matches;
    const onChange = () => { reducedMotionRef.current = q.matches; };
    q.addEventListener("change", onChange);
    return () => q.removeEventListener("change", onChange);
  }, []);

  const { posCurve, lookCurve, debugPosGeo, debugLookGeo } = useMemo(() => {
    const safePts = waypoints.length >= 2
      ? waypoints
      : [
          { position: [0, 1.5, 5] as [number, number, number], target: [0, 0, 0] as [number, number, number] },
          { position: [0, 1.5, 3] as [number, number, number], target: [0, 0, 0] as [number, number, number] },
        ];
    const pc = new THREE.CatmullRomCurve3(safePts.map((w) => new THREE.Vector3(...w.position)));
    const lc = new THREE.CatmullRomCurve3(safePts.map((w) => new THREE.Vector3(...w.target)));
    return {
      posCurve: pc,
      lookCurve: lc,
      debugPosGeo: debug ? new THREE.TubeGeometry(pc, 64, 0.03, 6, false) : null,
      debugLookGeo: debug ? new THREE.TubeGeometry(lc, 64, 0.025, 6, false) : null,
    };
  }, [waypoints, debug]);

  useEffect(() => {
    return () => {
      debugPosGeo?.dispose();
      debugLookGeo?.dispose();
    };
  }, [debugPosGeo, debugLookGeo]);

  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const goal = THREE.MathUtils.clamp(progress, 0, 1);

    if (reducedMotionRef.current) {
      smoothedProgress.current = goal;
    } else {
      const k = 1 - Math.exp(-damping * dt);
      smoothedProgress.current = THREE.MathUtils.lerp(smoothedProgress.current, goal, k);
    }

    const t = smoothedProgress.current;
    posCurve.getPointAt(t, posVec);

    // Subtle pointer parallax only on HIGH tier without reduced motion
    if (pointerOffset && qualityTier === "HIGH" && !reducedMotionRef.current) {
      posVec.x += pointerOffset.x * 0.25;
      posVec.y += pointerOffset.y * 0.14;
    }

    // Averaged look-ahead prevents whipping on curved camera paths
    targetVec.set(0, 0, 0);
    const offsets = [-0.015, 0, 0.015, 0.03];
    for (const off of offsets) {
      lookCurve.getPointAt(THREE.MathUtils.clamp(t + off, 0, 1), sampleTmp);
      targetVec.add(sampleTmp);
    }
    targetVec.divideScalar(offsets.length);

    camera.position.lerp(posVec, reducedMotionRef.current ? 1 : 1 - Math.exp(-damping * dt));
    camera.lookAt(targetVec);

    // Interpolate FOV if waypoints provide it
    if (camera instanceof THREE.PerspectiveCamera && waypoints.length >= 2) {
      const seg = t * (waypoints.length - 1);
      const i0 = Math.floor(seg);
      const i1 = Math.min(waypoints.length - 1, i0 + 1);
      const f0 = waypoints[i0].fov ?? 40;
      const f1 = waypoints[i1].fov ?? 40;
      const nextFov = THREE.MathUtils.lerp(f0, f1, seg - i0);
      if (Math.abs(camera.fov - nextFov) > 0.05) {
        camera.fov = nextFov;
        camera.updateProjectionMatrix();
      }
    }
  });

  if (!debug || !debugPosGeo || !debugLookGeo) return null;
  return (
    <group>
      <mesh geometry={debugPosGeo}>
        <meshBasicMaterial color="#c84b31" wireframe />
      </mesh>
      <mesh geometry={debugLookGeo}>
        <meshBasicMaterial color="#2b6cb0" wireframe />
      </mesh>
    </group>
  );
}

export default ScrollCameraRig;
