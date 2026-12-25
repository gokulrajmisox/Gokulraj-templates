"use client";

/**
 * Gokulraj Templates — 3D Library Reusable R3F Components
 * Module: EnvironmentScene (calibrated studio IBL + directional key light + soft contact shadows)
 */

import React from "react";
import { ContactShadows, Environment } from "@react-three/drei";

export interface EnvironmentSceneProps {
  preset?: "studio" | "city" | "dawn" | "forest" | "lobby" | "warehouse" | "apartment" | "sunset";
  background?: string;
  showContactShadows?: boolean;
  keyLightIntensity?: number;
  ambientIntensity?: number;
  children?: React.ReactNode;
}

export function EnvironmentScene({
  preset = "studio",
  background = "#f3f1ec",
  showContactShadows = true,
  keyLightIntensity = 1.3,
  ambientIntensity = 0.42,
  children,
}: EnvironmentSceneProps) {
  return (
    <>
      <color attach="background" args={[background]} />
      <ambientLight intensity={ambientIntensity} />
      <directionalLight position={[4.5, 6.5, 4]} intensity={keyLightIntensity} castShadow shadow-mapSize={[1024, 1024]} />
      <Environment preset={preset} />
      {children}
      {showContactShadows && (
        <ContactShadows position={[0, -0.001, 0]} opacity={0.32} scale={8} blur={2.4} far={4} />
      )}
    </>
  );
}

export default EnvironmentScene;
