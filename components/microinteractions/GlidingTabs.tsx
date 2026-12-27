"use client";

import React, { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import type { GlidingTabsProps } from "./types";
import "./microinteractions.css";

/**
 * GlidingTabs — active pill stretches as it travels: leading edge leaves first
 * and trailing edge catches up. Arrow-key roving focus skips excessive motion.
 */
export function GlidingTabs({
  tabs,
  value,
  defaultValue,
  onChange,
  ariaLabel = "Section tabs",
  className = "",
}: GlidingTabsProps) {
  const baseId = useId();
  const isControlled = typeof value === "string";
  const fallback = tabs.find((t) => !t.disabled)?.id ?? tabs[0]?.id ?? "";
  const [inner, setInner] = useState(defaultValue ?? fallback);
  const activeId = isControlled ? value : inner;

  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const listRef = useRef<HTMLDivElement | null>(null);
  const prevRectRef = useRef<{ left: number; right: number } | null>(null);
  const [pillStyle, setPillStyle] = useState<React.CSSProperties>({ opacity: 0 });
  const instantMoveRef = useRef(false);

  const measureAndGlide = useCallback(() => {
    const list = listRef.current;
    const idx = tabs.findIndex((t) => t.id === activeId);
    const btn = tabRefs.current[idx];
    if (!list || !btn) return;

    const listWidth = list.scrollWidth;
    const left = btn.offsetLeft;
    const right = Math.max(0, listWidth - (btn.offsetLeft + btn.offsetWidth));
    const prev = prevRectRef.current;

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (!prev || instantMoveRef.current || reduced) {
      setPillStyle({ left, right, opacity: 1, transition: "none" });
      instantMoveRef.current = false;
    } else {
      const movingRight = left >= prev.left;
      // Leading edge leaves fast (ease-lead); trailing edge catches up (ease-trail + slight delay)
      const leftTransition = movingRight
        ? "left 250ms cubic-bezier(0.55, 0, 0.25, 1) 45ms"
        : "left 210ms cubic-bezier(0.16, 1, 0.3, 1)";
      const rightTransition = movingRight
        ? "right 210ms cubic-bezier(0.16, 1, 0.3, 1)"
        : "right 250ms cubic-bezier(0.55, 0, 0.25, 1) 45ms";
      setPillStyle({ left, right, opacity: 1, transition: `${leftTransition}, ${rightTransition}` });
    }
    prevRectRef.current = { left, right };
  }, [activeId, tabs]);

  useLayoutEffect(() => {
    measureAndGlide();
  }, [measureAndGlide]);

  useEffect(() => {
    const onResize = () => {
      instantMoveRef.current = true;
      measureAndGlide();
    };
    window.addEventListener("resize", onResize);
    let active = true;
    document.fonts?.ready.then(() => {
      if (active) onResize();
    });
    return () => {
      active = false;
      window.removeEventListener("resize", onResize);
    };
  }, [measureAndGlide]);

  const selectTab = (id: string, viaKeyboard = false) => {
    if (viaKeyboard) instantMoveRef.current = true;
    if (!isControlled) setInner(id);
    onChange?.(id);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const enabled = tabs
      .map((tab, index) => ({ tab, index }))
      .filter(({ tab }) => !tab.disabled);
    const pos = enabled.findIndex(({ tab }) => tab.id === activeId);
    if (pos < 0) return;

    let target = -1;
    if (e.key === "ArrowRight") target = (pos + 1) % enabled.length;
    else if (e.key === "ArrowLeft") target = (pos - 1 + enabled.length) % enabled.length;
    else if (e.key === "Home") target = 0;
    else if (e.key === "End") target = enabled.length - 1;
    if (target < 0) return;

    e.preventDefault();
    const next = enabled[target];
    selectTab(next.tab.id, true);
    tabRefs.current[next.index]?.focus();
  };

  const activeTab = tabs.find((t) => t.id === activeId);

  return (
    <div className={`gk-mi-tabs ${className}`.trim()}>
      <div
        ref={listRef}
        role="tablist"
        aria-label={ariaLabel}
        className="gk-mi-tablist"
        onKeyDown={handleKeyDown}
      >
        <span className="gk-mi-tab-pill" style={pillStyle} aria-hidden="true" />
        {tabs.map((tab, idx) => {
          const selected = tab.id === activeId;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              id={`${baseId}-tab-${tab.id}`}
              type="button"
              role="tab"
              disabled={tab.disabled}
              aria-selected={selected}
              aria-controls={tab.content ? `${baseId}-panel-${tab.id}` : undefined}
              tabIndex={selected ? 0 : -1}
              className="gk-mi-tab"
              onClick={() => selectTab(tab.id, false)}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
      {activeTab?.content !== undefined && (
        <div
          key={activeTab.id}
          id={`${baseId}-panel-${activeTab.id}`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${activeTab.id}`}
          className="gk-mi-tabpanel"
        >
          {activeTab.content}
        </div>
      )}
    </div>
  );
}
