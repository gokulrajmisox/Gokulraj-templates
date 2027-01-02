"use client";

import React from "react";
import { HeroCopyStack, HeroMediaFrame } from "./HeroCopyStack";
import { DEFAULT_HERO_MEDIA, type HeroBaseProps, type HeroMedia } from "./types";
import "./heroes.css";

export interface InterfaceProductProps extends HeroBaseProps {
  /** Real product UI screenshot or interactive preview frame (LCP eager). */
  media?: HeroMedia;
  /** Optional window title bar label (e.g., "workspace.app / releases"). */
  windowLabel?: string;
  /** Optional live React node rendered inside the window frame instead of a static image. */
  previewNode?: React.ReactNode;
}

/**
 * InterfaceProduct — SaaS/developer-tool hero anchored by a real product UI
 * screenshot or interactive canvas (never abstract filler blobs).
 */
export function InterfaceProduct({
  headline,
  subhead,
  metaLabel,
  primaryCta,
  secondaryCta,
  proofLine,
  aboveFold,
  media = DEFAULT_HERO_MEDIA.editorialCover,
  windowLabel = "app.workspace / live-release",
  previewNode,
  className = "",
  style,
}: InterfaceProductProps) {
  return (
    <section className={`gk-hero gk-hero--interface ${className}`.trim()} style={style} aria-label={headline}>
      <div className="gk-hero-inner">
        <HeroCopyStack
          align="center"
          headline={headline}
          subhead={subhead}
          metaLabel={metaLabel}
          primaryCta={primaryCta}
          secondaryCta={secondaryCta}
          proofLine={proofLine}
          aboveFold={aboveFold}
        />
        <div className="gk-hero-window">
          <div className="gk-hero-window-bar">
            <span className="gk-hero-window-dots" aria-hidden="true">
              <i /><i /><i />
            </span>
            <span>{windowLabel}</span>
            <span aria-hidden="true">⌘K</span>
          </div>
          {previewNode ? (
            <div>{previewNode}</div>
          ) : (
            <div className="gk-hero-window-media">
              <HeroMediaFrame media={media} isLcp />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
