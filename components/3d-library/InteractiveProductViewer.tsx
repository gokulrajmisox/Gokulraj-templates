"use client";

/**
 * Gokulraj Templates — 3D Library Reusable R3F Components
 * Module: InteractiveProductViewer (profile switcher: lite / standard / ultra + auto-rotate toggle)
 */

import React, { useState } from "react";
import { GLBViewer } from "./GLBViewer";

export interface ProductProfileUrls {
  lite?: string;
  standard: string;
  ultra?: string;
}

export interface InteractiveProductViewerProps {
  title: string;
  profiles: ProductProfileUrls;
  posterUrl?: string;
  attribution?: string;
}

export function InteractiveProductViewer({
  title,
  profiles,
  posterUrl,
  attribution,
}: InteractiveProductViewerProps) {
  const [tier, setTier] = useState<"lite" | "standard" | "ultra">("standard");
  const [rotate, setRotate] = useState(true);
  const activeUrl = (tier === "lite" && profiles.lite) || (tier === "ultra" && profiles.ultra) || profiles.standard;

  return (
    <div>
      <GLBViewer url={activeUrl} posterUrl={posterUrl} title={title} autoRotate={rotate} attribution={attribution} />
      <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginTop: "0.65rem" }}>
        {(["lite", "standard", "ultra"] as const).map((t) => {
          const disabled = (t === "lite" && !profiles.lite) || (t === "ultra" && !profiles.ultra);
          return (
            <button
              key={t}
              type="button"
              disabled={disabled}
              aria-pressed={tier === t}
              onClick={() => setTier(t)}
              style={{
                padding: "0.35rem 0.75rem",
                borderRadius: 9999,
                border: "1px solid rgba(20,20,19,0.2)",
                background: tier === t ? "#141413" : "transparent",
                color: tier === t ? "#f6f4ef" : "#141413",
                opacity: disabled ? 0.4 : 1,
                cursor: disabled ? "not-allowed" : "pointer",
                fontSize: "0.78rem",
                textTransform: "uppercase",
              }}
            >
              {t}
            </button>
          );
        })}
        <button
          type="button"
          aria-pressed={rotate}
          onClick={() => setRotate((v) => !v)}
          style={{
            padding: "0.35rem 0.75rem",
            borderRadius: 9999,
            border: "1px solid rgba(20,20,19,0.2)",
            background: "transparent",
            cursor: "pointer",
            fontSize: "0.78rem",
          }}
        >
          {rotate ? "Pause rotation" : "Auto-rotate"}
        </button>
      </div>
    </div>
  );
}

export default InteractiveProductViewer;
