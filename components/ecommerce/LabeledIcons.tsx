"use client";

import React from "react";
import type { LabeledIconsProps } from "./types";
import "./ecommerce.css";

/**
 * LabeledIcons — commerce actions always pair icons with visible text labels.
 * Includes Module 12 blur+scale crossfade when an action switches between default and active icon.
 */
export function LabeledIcons({
  actions,
  orientation = "horizontal",
  ariaLabel = "Product actions",
  className = "",
}: LabeledIconsProps) {
  return (
    <div
      className={`gk-ec-scope gk-ec-labeled-icons ${orientation === "vertical" ? "is-vertical" : ""} ${className}`}
      role="group"
      aria-label={ariaLabel}
    >
      {actions.map((action) => {
        const iconNode = action.activeIcon ? (
          <span className="gk-ec-icon-swap" aria-hidden="true">
            <span className={action.active ? "is-hidden" : "is-visible"}>
              {action.icon}
            </span>
            <span className={action.active ? "is-visible" : "is-hidden"}>
              {action.activeIcon}
            </span>
          </span>
        ) : (
          <span aria-hidden="true" style={{ display: "inline-flex" }}>
            {action.icon}
          </span>
        );

        const body = (
          <>
            {iconNode}
            <span>{action.label}</span>
            {action.badge !== undefined ? (
              <span className="gk-ec-li-badge">{action.badge}</span>
            ) : null}
          </>
        );

        if (action.href) {
          return (
            <a key={action.id} href={action.href} className="gk-ec-li-btn">
              {body}
            </a>
          );
        }

        return (
          <button
            key={action.id}
            type="button"
            className="gk-ec-li-btn"
            aria-pressed={action.active}
            disabled={action.disabled}
            onClick={action.onClick}
          >
            {body}
          </button>
        );
      })}
    </div>
  );
}
