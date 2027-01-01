"use client";

/**
 * Gokulraj Templates — OrderTrackingTemplate (Strict-UX Commerce)
 *
 * Enforces every Strict-UX commerce rule:
 * - One primary action per screen; secondary actions under "More"
 * - Plain human status with date/time ("Arriving Tuesday before 8 PM"), never system codes
 * - Visual 4-stage progress tracker (Ordered → Packed → On its way → Delivered)
 * - Real product name + product photo as primary identifier (reference ID kept quiet)
 * - Reassurance microcopy beneath the primary CTA
 */

import React, { useEffect, useId, useRef, useState } from "react";
import "./commerce-templates.css";

export type OrderStage = "ordered" | "packed" | "on_its_way" | "delivered";

export interface OrderSecondaryAction {
  id: string;
  label: string;
  onSelect: () => void;
}

export interface OrderTrackingProps {
  productName: string;
  productImage: string;
  productVariant?: string;
  /** Human-readable status with date/time, e.g. "Arriving Tuesday before 8 PM" */
  humanStatus: string;
  urgent?: boolean;
  stage: OrderStage;
  referenceQuiet?: string;
  primaryActionLabel: string;
  reassuranceMicrocopy?: string;
  onPrimaryAction: () => void;
  secondaryActions: OrderSecondaryAction[];
}

const STAGES: { key: OrderStage; label: string }[] = [
  { key: "ordered", label: "Ordered" },
  { key: "packed", label: "Packed" },
  { key: "on_its_way", label: "On its way" },
  { key: "delivered", label: "Delivered" },
];

export function OrderTrackingTemplate({
  productName,
  productImage,
  productVariant,
  humanStatus,
  urgent = false,
  stage,
  referenceQuiet,
  primaryActionLabel,
  reassuranceMicrocopy = "Free 14-day returns. Support replies within 2 hours.",
  onPrimaryAction,
  secondaryActions,
}: OrderTrackingProps) {
  const [moreOpen, setMoreOpen] = useState(false);
  const menuId = useId();
  const moreRef = useRef<HTMLDivElement>(null);
  const activeIdx = STAGES.findIndex((s) => s.key === stage);

  useEffect(() => {
    if (!moreOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMoreOpen(false);
    };
    const onDown = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) setMoreOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, [moreOpen]);

  return (
    <section className="gk-cm-scope gk-cm-card" aria-label={`Order status for ${productName}`}>
      <div className="gk-cm-header">
        <div className="gk-cm-thumb">
          <img src={productImage} alt={productName} width={168} height={208} loading="eager" />
        </div>
        <div style={{ display: "grid", gap: 4 }}>
          <h1 style={{ margin: 0, fontSize: "clamp(1.25rem, 2.6vw, 1.6rem)", letterSpacing: "-0.02em" }}>
            {productName}
          </h1>
          {productVariant ? (
            <p className="gk-cm-status">{productVariant}</p>
          ) : null}
          <p className={`gk-cm-status ${urgent ? "gk-cm-status--urgent" : ""}`}>
            {humanStatus}
          </p>
        </div>
      </div>

      <ol className="gk-cm-stepper" aria-label="Delivery progress">
        {STAGES.map((s, idx) => {
          const isDone = idx < activeIdx;
          const isCurrent = idx === activeIdx;
          return (
            <li
              key={s.key}
              className={`gk-cm-step ${isDone ? "is-done" : ""} ${isCurrent ? "is-current" : ""}`}
              aria-current={isCurrent ? "step" : undefined}
            >
              <div className="gk-cm-step-bar" aria-hidden="true" />
              <span className="gk-cm-step-label">{s.label}</span>
            </li>
          );
        })}
      </ol>

      <div style={{ display: "grid", gap: 8 }}>
        <div className="gk-cm-actions" ref={moreRef}>
          <button type="button" className="gk-cm-btn-primary" onClick={onPrimaryAction}>
            {primaryActionLabel}
          </button>

          {secondaryActions.length > 0 ? (
            <>
              <button
                type="button"
                className="gk-cm-btn-more"
                aria-expanded={moreOpen}
                aria-controls={menuId}
                onClick={() => setMoreOpen((v) => !v)}
              >
                More
              </button>
              {moreOpen ? (
                <div id={menuId} role="menu" className="gk-cm-more-menu">
                  {secondaryActions.map((act) => (
                    <button
                      key={act.id}
                      type="button"
                      role="menuitem"
                      className="gk-cm-more-item"
                      onClick={() => {
                        act.onSelect();
                        setMoreOpen(false);
                      }}
                    >
                      {act.label}
                    </button>
                  ))}
                </div>
              ) : null}
            </>
          ) : null}
        </div>
        <p className="gk-cm-reassurance">{reassuranceMicrocopy}</p>
        {referenceQuiet ? (
          <p className="gk-cm-reassurance" style={{ fontVariantNumeric: "tabular-nums slashed-zero" }}>
            Reference {referenceQuiet}
          </p>
        ) : null}
      </div>
    </section>
  );
}
