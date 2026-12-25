"use client";
/** Gokulraj Templates — ActionSheet */
import React, { useEffect } from "react";
import "./primitives.css";

export interface ActionSheetAction {
  label: string;
  onSelect: () => void;
  destructive?: boolean;
}

export interface ActionSheetProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  actions: ActionSheetAction[];
}

export function ActionSheet({ open, onClose, title, actions }: ActionSheetProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="gk-pr-scope gk-pr-backdrop" onClick={onClose}>
      <div className="gk-pr-sheet" role="dialog" aria-modal="true" aria-label={title ?? "Actions"} onClick={(e) => e.stopPropagation()}>
        {title ? <p style={{ margin: "0.5rem 0.75rem", fontSize: "0.78rem", color: "var(--gk-pr-muted)", textAlign: "center" }}>{title}</p> : null}
        {actions.map((a, idx) => (
          <button key={idx} type="button" data-destructive={a.destructive ? "true" : "false"} onClick={() => { a.onSelect(); onClose(); }}>
            {a.label}
          </button>
        ))}
        <button type="button" style={{ marginTop: "0.25rem", background: "var(--gk-pr-muted-bg)" }} onClick={onClose}>
          Cancel
        </button>
      </div>
    </div>
  );
}
