"use client";

import React from "react";
import { OFL_FONT_PRESETS, type TypographyPresetId } from "./types";
import "./typography.css";

export interface ContrastPairingPresetProps {
  /** Verified SIL OFL-1.1 pairing preset ID. */
  presetId?: Exclude<TypographyPresetId, "inter-single">;
  /** Headline phrase set in the display voice. */
  headline: string;
  /** Optional systematic editorial accent phrase (set in contrasting voice). */
  accentPhrase?: string;
  /** Clean sans body paragraph (small text stays clean sans per Section 44.3). */
  body: string;
  /** Monospace metadata readout (never body prose). */
  metadata?: string;
  className?: string;
}

/**
 * ContrastPairingPreset — Multi-axis contrast pairings built strictly from
 * license-verified SIL OFL-1.1 families (Anton + Instrument Serif + Inter,
 * Plus Jakarta Sans + IBM Plex Mono, Newsreader + Inter).
 */
export function ContrastPairingPreset({
  presetId = "anton-instrument-serif",
  headline,
  accentPhrase,
  body,
  metadata,
  className = "",
}: ContrastPairingPresetProps) {
  const preset = OFL_FONT_PRESETS[presetId];
  return (
    <article
      className={`gk-type-scope gk-pairing-card ${className}`.trim()}
      style={
        {
          "--gk-type-display": preset.displayFamily,
          "--gk-type-body": preset.bodyFamily,
          "--gk-type-mono": preset.monoFamily,
        } as React.CSSProperties
      }
    >
      <p className="gk-type-eyebrow">
        {preset.name} · {preset.license}
      </p>
      <h2 className="gk-pairing-headline">
        {headline}{" "}
        {accentPhrase ? <span className="gk-pairing-serif-accent">{accentPhrase}</span> : null}
      </h2>
      <p className="gk-type-muted" style={{ margin: 0 }}>
        {body}
      </p>
      <div className="gk-pairing-meta">
        <span>{preset.contrastAxes}</span>
        {metadata ? <span>{metadata}</span> : null}
      </div>
    </article>
  );
}
