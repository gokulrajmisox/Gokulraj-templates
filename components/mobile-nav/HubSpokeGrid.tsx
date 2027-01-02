"use client";

/**
 * Gokulraj Templates — HubSpokeGrid (Section 42.1)
 *
 * Fintech / super-app home launchpad grid:
 * - Balanced 2-column mobile (375px) / 3-column desktop grid with >=48px tile targets
 * - Consistent outline icons + Title Case labels, zero hover-dependent actions
 * - Composes StickyShrinkHeader for clean spoke drill-in + clear Back & Escape return
 */

import React, { useEffect, useRef, useState } from "react";
import { StickyShrinkHeader } from "./StickyShrinkHeader";
import type { HubSpokeTile } from "./types";
import "./mobile-nav.css";

export interface HubSpokeGridProps {
  tiles: HubSpokeTile[];
  activeSpokeId?: string | null;
  onSelectSpoke?: (tile: HubSpokeTile | null) => void;
  ariaLabel?: string;
  className?: string;
  style?: React.CSSProperties;
}

export function HubSpokeGrid({
  tiles,
  activeSpokeId: controlledSpokeId,
  onSelectSpoke,
  ariaLabel = "Quick destinations",
  className = "",
  style,
}: HubSpokeGridProps) {
  const [internalSpokeId, setInternalSpokeId] = useState<string | null>(null);
  const spokeId = controlledSpokeId !== undefined ? controlledSpokeId : internalSpokeId;
  const lastTileRef = useRef<HTMLButtonElement | null>(null);

  const activeTile = spokeId ? tiles.find((t) => t.id === spokeId) ?? null : null;

  const openSpoke = (tile: HubSpokeTile, el: HTMLButtonElement | null) => {
    lastTileRef.current = el;
    if (controlledSpokeId === undefined) setInternalSpokeId(tile.id);
    onSelectSpoke?.(tile);
  };

  const closeSpoke = () => {
    if (controlledSpokeId === undefined) setInternalSpokeId(null);
    onSelectSpoke?.(null);
    window.requestAnimationFrame(() => lastTileRef.current?.focus());
  };

  useEffect(() => {
    if (!activeTile) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeSpoke();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [activeTile]);

  if (activeTile) {
    return (
      <section className={`gk-mn-scope gk-mn-spoke-view ${className}`.trim()} aria-label={activeTile.label} style={style}>
        <StickyShrinkHeader title={activeTile.label} onBack={closeSpoke} backLabel="Hub" />
        <div style={{ padding: "16px" }}>
          {activeTile.spokeContent ?? (
            <p style={{ margin: 0, color: "var(--gk-mn-muted)" }}>
              {activeTile.subtitle ?? `Active destination: ${activeTile.label}`}
            </p>
          )}
        </div>
      </section>
    );
  }

  return (
    <nav aria-label={ariaLabel} className={`gk-mn-scope gk-mn-hub-grid ${className}`.trim()} style={style}>
      {tiles.map((tile) => (
        <button
          key={tile.id}
          type="button"
          className="gk-mn-hub-tile"
          onClick={(e) => openSpoke(tile, e.currentTarget)}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
            <span className="gk-mn-hub-icon" aria-hidden="true">
              {tile.icon}
            </span>
            {tile.badge !== undefined ? (
              <span
                style={{
                  fontSize: "0.72rem",
                  fontWeight: 700,
                  color: "var(--gk-mn-accent)",
                  background: "var(--gk-mn-accent-soft)",
                  padding: "2px 8px",
                  borderRadius: "999px",
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {tile.badge}
              </span>
            ) : null}
          </div>
          <div>
            <span className="gk-mn-hub-title" style={{ display: "block" }}>
              {tile.label}
            </span>
            {tile.subtitle ? (
              <span className="gk-mn-hub-sub" style={{ display: "block", marginTop: "2px" }}>
                {tile.subtitle}
              </span>
            ) : null}
          </div>
        </button>
      ))}
    </nav>
  );
}
