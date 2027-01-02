"use client";

/**
 * Gokulraj Templates — BottomSheet (Section 42.1 & 42.2)
 *
 * Contextual same-screen action sheet:
 * - Focus trap + Escape close + focus return (reuses ../navigation/useNavUtils)
 * - overscroll-behavior: contain prevents background scroll chaining
 * - Swipe-down drag accelerator paired with visible Close button & backdrop tap
 * - Safe-area bottom padding, <300ms enter/exit, instant under reduced motion
 */

import React, { useCallback, useId, useRef, useState } from "react";
import { useMenuFocusTrap } from "../navigation/useNavUtils";
import type { BottomSheetAction } from "./types";
import "./mobile-nav.css";

export interface BottomSheetProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  actions?: BottomSheetAction[];
  children?: React.ReactNode;
  /** Render positioned inside nearest relative container (useful for previews) */
  contained?: boolean;
  returnFocusRef?: React.RefObject<HTMLElement | null>;
  className?: string;
  style?: React.CSSProperties;
}

export function BottomSheet({
  open,
  onClose,
  title,
  description,
  actions,
  children,
  contained = false,
  returnFocusRef,
  className = "",
  style,
}: BottomSheetProps) {
  const sheetRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const [dragY, setDragY] = useState(0);
  const [dragging, setDragging] = useState(false);
  const startYRef = useRef<number | null>(null);

  const handleClose = useCallback(() => {
    setDragY(0);
    setDragging(false);
    onClose();
  }, [onClose]);

  useMenuFocusTrap(open, sheetRef, handleClose, returnFocusRef);

  const onTouchStart = (e: React.TouchEvent) => {
    if (sheetRef.current && sheetRef.current.scrollTop > 0) return;
    startYRef.current = e.touches[0]?.clientY ?? null;
    setDragging(true);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    if (startYRef.current === null) return;
    const dy = (e.touches[0]?.clientY ?? startYRef.current) - startYRef.current;
    if (dy > 0) setDragY(dy);
  };

  const onTouchEnd = () => {
    if (dragY > 88) {
      handleClose();
    } else {
      setDragY(0);
      setDragging(false);
    }
    startYRef.current = null;
  };

  return (
    <div
      className={`gk-mn-scope gk-mn-sheet-backdrop ${className}`.trim()}
      data-open={open ? "true" : "false"}
      data-contained={contained ? "true" : "false"}
      aria-hidden={!open}
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
      style={style}
    >
      <div
        ref={sheetRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="gk-mn-sheet"
        data-dragging={dragging ? "true" : "false"}
        style={{ "--gk-sheet-drag-y": `${dragY}px` } as React.CSSProperties}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <div className="gk-mn-sheet-handle" aria-hidden="true" />
        <div className="gk-mn-sheet-head">
          <div>
            <h3 id={titleId} style={{ margin: 0, fontSize: "1.05rem", fontWeight: 700 }}>
              {title}
            </h3>
            {description ? (
              <p style={{ margin: "2px 0 0", fontSize: "0.84rem", color: "var(--gk-mn-muted)" }}>
                {description}
              </p>
            ) : null}
          </div>
          <button type="button" className="gk-mn-icon-btn" onClick={handleClose} aria-label={`Close ${title}`}>
            Close
          </button>
        </div>

        {actions && actions.length > 0 ? (
          <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            {actions.map((act) => (
              <button
                key={act.id}
                type="button"
                className="gk-mn-drawer-item"
                data-destructive={act.destructive ? "true" : undefined}
                onClick={() => {
                  act.onSelect?.();
                  handleClose();
                }}
              >
                {act.icon ? <span aria-hidden="true">{act.icon}</span> : null}
                <span>
                  <span style={{ display: "block", fontWeight: 600 }}>{act.label}</span>
                  {act.description ? (
                    <span style={{ display: "block", fontSize: "0.78rem", color: "var(--gk-mn-muted)" }}>
                      {act.description}
                    </span>
                  ) : null}
                </span>
              </button>
            ))}
          </div>
        ) : null}

        {children}
      </div>
    </div>
  );
}
