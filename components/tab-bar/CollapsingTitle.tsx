"use client";
/** Gokulraj Templates — 9. CollapsingTitle (large title shrinks into top bar on scroll) */
import React, { useEffect, useState } from "react";
import "./tab-bar.css";

export interface CollapsingTitleProps {
  title: string;
  scrollContainerRef?: React.RefObject<HTMLElement | null>;
  threshold?: number;
  forceCollapsed?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export function CollapsingTitle({
  title, scrollContainerRef, threshold = 48, forceCollapsed = false, className = "", style,
}: CollapsingTitleProps) {
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const target = scrollContainerRef?.current ?? window;
    const onScroll = () => {
      const y = scrollContainerRef?.current ? scrollContainerRef.current.scrollTop : window.scrollY;
      setCollapsed(y > threshold);
    };
    target.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => target.removeEventListener("scroll", onScroll);
  }, [scrollContainerRef, threshold]);

  return (
    <header className={`gk-tb-scope gk-tb-ct-header ${className}`.trim()} data-collapsed={forceCollapsed || collapsed ? "true" : "false"} style={style}>
      <h1 className="gk-tb-ct-title">{title}</h1>
    </header>
  );
}
