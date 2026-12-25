"use client";

/**
 * Gokulraj Templates — 3D Library Reusable R3F Components
 * Module: ModelPreloader (selective asset preloading — never preload the whole 1,000+ vault!)
 */

import { useEffect } from "react";
import { useGLTF } from "@react-three/drei";

export interface ModelPreloaderProps {
  /** Only pass the 1–4 GLB URLs needed for the current page/section */
  urls: string[];
  enabled?: boolean;
}

export function preloadModels(urls: string[]) {
  for (const url of urls) {
    if (url) useGLTF.preload(url, true, true);
  }
}

export function ModelPreloader({ urls, enabled = true }: ModelPreloaderProps) {
  useEffect(() => {
    if (!enabled || urls.length === 0) return;
    preloadModels(urls.slice(0, 6));
  }, [urls, enabled]);
  return null;
}

export default ModelPreloader;
