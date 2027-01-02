"use client";

/**
 * Gokulraj Templates — StickyShrinkHeader (Section 42.2 P1)
 *
 * Single slim sticky top bar budget (<=56px compact):
 * - Compacts smoothly on scroll (<240ms) matching ../tab-bar/CollapsingTitle
 * - Optional hide-on-scroll-down / reveal-on-scroll-up (<240ms) matching SmartHeader
 * - Clear >=44px Back button for single-task & drill-in screens
 * - Pairs with `.gk-mn-anchor-target` (`scroll-margin-top: calc(var(--gk-mn-header-h) + 16px)`)
 */

import React, { useEffect, useRef, useState } from "react";
import "./mobile-nav.css";

export interface StickyShrinkHeaderProps {
  title: string;
  onBack?: () => void;
  backLabel?: string;
  trailing?: React.ReactNode;
  scrollContainerRef?: React.RefObject<HTMLElement | null>;
  shrinkThreshold?: number;
  hideOnScrollDown?: boolean;
  forceCompact?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export function StickyShrinkHeader({
  title,
  onBack,
  backLabel = "Back",
  trailing,
  scrollContainerRef,
  shrinkThreshold = 40,
  hideOnScrollDown = false,
  forceCompact = false,
  className = "",
  style,
}: StickyShrinkHeaderProps) {
  const [compact, setCompact] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastYRef = useRef(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const container = scrollContainerRef?.current;
    const target: EventTarget = container ?? window;
    const onScroll = () => {
      const y = container ? container.scrollTop : window.scrollY;
      setCompact(y > shrinkThreshold);
      if (hideOnScrollDown) {
        if (y > shrinkThreshold + 80 && y > lastYRef.current + 6) {
          setHidden(true);
        } else if (y < lastYRef.current - 4 || y <= shrinkThreshold) {
          setHidden(false);
        }
      } else {
        setHidden(false);
      }
      lastYRef.current = y;
    };
    onScroll();
    target.addEventListener("scroll", onScroll, { passive: true });
    return () => target.removeEventListener("scroll", onScroll);
  }, [scrollContainerRef, shrinkThreshold, hideOnScrollDown]);

  return (
    <header
      className={`gk-mn-scope gk-mn-header ${className}`.trim()}
      data-compact={forceCompact || compact ? "true" : "false"}
      data-hidden={hidden ? "true" : "false"}
      style={style}
    >
      <div className="gk-mn-header-left">
        {onBack ? (
          <button type="button" className="gk-mn-icon-btn" onClick={onBack} aria-label={backLabel}>
            <span aria-hidden="true">←</span>
            <span style={{ marginLeft: 4 }}>{backLabel}</span>
          </button>
        ) : null}
        <h2 className="gk-mn-header-title">{title}</h2>
      </div>

      {trailing ? <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", flexShrink: 0 }}>{trailing}</div> : null}
    </header>
  );
}
