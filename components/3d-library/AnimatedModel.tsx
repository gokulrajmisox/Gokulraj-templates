"use client";

/**
 * Gokulraj Templates — 3D Library Reusable R3F Components
 * Module: AnimatedModel (plays embedded glTF animation clips safely with reduced-motion pause)
 */

import React, { useEffect } from "react";
import { useAnimations, useGLTF } from "@react-three/drei";

export interface AnimatedModelProps {
  url: string;
  clipName?: string;
  playing?: boolean;
  scale?: number;
  position?: [number, number, number];
}

export function AnimatedModel({
  url,
  clipName,
  playing = true,
  scale = 1,
  position = [0, 0, 0],
}: AnimatedModelProps) {
  const { scene, animations } = useGLTF(url, true, true);
  const { actions, names } = useAnimations(animations, scene);

  useEffect(() => {
    const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targetName = clipName && actions[clipName] ? clipName : names[0];
    if (!targetName || !actions[targetName]) return;

    const action = actions[targetName];
    if (playing && !reduced) {
      action.reset().fadeIn(0.25).play();
    } else {
      action.fadeOut(0.2).stop();
    }
    return () => {
      action.fadeOut(0.15).stop();
    };
  }, [actions, names, clipName, playing]);

  return <primitive object={scene} scale={scale} position={position} />;
}

export default AnimatedModel;
