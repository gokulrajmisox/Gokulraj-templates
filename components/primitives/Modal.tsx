"use client";
/** Gokulraj Templates — Modal */
import React, { useEffect, useId } from "react";
import "./primitives.css";

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export function Modal({ open, onClose, title, children }: ModalProps) {
  const titleId = useId();
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="gk-pr-scope gk-pr-modal-bg" onClick={onClose}>
      <div className="gk-pr-modal" role="dialog" aria-modal="true" aria-labelledby={titleId} onClick={(e) => e.stopPropagation()}>
        <div className="gk-pr-modal-head">
          <h2 id={titleId}>{title}</h2>
          <button type="button" className="gk-pr-icon-btn" aria-label="Close modal" onClick={onClose}>×</button>
        </div>
        {children}
      </div>
    </div>
  );
}
