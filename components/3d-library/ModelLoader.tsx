"use client";

/**
 * Gokulraj Templates — 3D Library Reusable R3F Components
 * Module: ModelLoader (cached glTF/GLB loader with Meshopt support)
 */

import React, { Suspense, useEffect } from "react";
import { useGLTF } from "@react-three/drei";

export interface ModelLoaderProps {
  url: string;
  scale?: number | [number, number, number];
  position?: [number, number, number];
  rotation?: [number, number, number];
  castShadow?: boolean;
  receiveShadow?: boolean;
  disposeOnUnmount?: boolean;
  onLoad?: (scene: any) => void;
}

function InnerModel({
  url,
  scale = 1,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  castShadow = true,
  receiveShadow = true,
  disposeOnUnmount = false,
  onLoad,
}: ModelLoaderProps) {
  const gltf = useGLTF(url, true, true);

  useEffect(() => {
    gltf.scene.traverse((obj: any) => {
      if (obj?.isMesh) {
        obj.castShadow = castShadow;
        obj.receiveShadow = receiveShadow;
      }
    });
    onLoad?.(gltf.scene);
  }, [gltf, castShadow, receiveShadow, onLoad]);

  useEffect(() => {
    return () => {
      if (disposeOnUnmount) useGLTF.clear(url);
    };
  }, [url, disposeOnUnmount]);

  return (
    <primitive
      object={gltf.scene}
      scale={scale}
      position={position}
      rotation={rotation}
    />
  );
}

export function ModelLoader(props: ModelLoaderProps) {
  return (
    <Suspense fallback={null}>
      <InnerModel {...props} />
    </Suspense>
  );
}

export default ModelLoader;
