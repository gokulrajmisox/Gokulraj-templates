"use client";

/**
 * Gokulraj Templates — Object-Metaphor Toggles (Showcase / Delight-Only)
 *
 * Seven physical-object switch specimens:
 *   geode | tortoise | claw | drawbridge | coil | sewn-button | balloon
 *
 * STRICT RULE: Showcase/editorial/delight contexts ONLY — never use as
 * default dense settings or admin UI (use `components/primitives/Switch`
 * or `ToggleSquash` there). Every specimen implements `role="switch"`,
 * `aria-checked`, Space/Enter keyboard toggle, >=44px tap target, and
 * instant state change under `prefers-reduced-motion: reduce`.
 */

import React, { useState } from "react";
import "./specimens.css";

export type ObjectMetaphorKind =
  | "geode"
  | "tortoise"
  | "claw"
  | "drawbridge"
  | "coil"
  | "sewn-button"
  | "balloon";

export interface ObjectMetaphorToggleProps {
  metaphor: ObjectMetaphorKind;
  label: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

function MetaphorGlyph({ kind, on }: { kind: ObjectMetaphorKind; on: boolean }) {
  switch (kind) {
    case "geode":
      return (
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
          <polygon points="8,1 14,5 12,14 4,14 2,5" fill={on ? "#7c3aed" : "#5c6370"} />
          <polygon points="8,4 11,6.5 10,11 6,11 5,6.5" fill={on ? "#ddd6fe" : "#cbd5e1"} />
        </svg>
      );
    case "tortoise":
      return (
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
          <path d="M2 11 C2 5.5 14 5.5 14 11 Z" fill={on ? "#2b8a3e" : "#6c757d"} />
          <circle cx="14" cy="10" r="1.5" fill={on ? "#2b8a3e" : "#6c757d"} />
        </svg>
      );
    case "claw":
      return (
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
          <path d="M4 3 L8 8 L12 3 M5 13 L8 9 L11 13" stroke={on ? "#e55a34" : "#495057"} strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      );
    case "drawbridge":
      return (
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
          <rect x="2" y="7" width="12" height="3" rx="1" fill={on ? "#1f5eff" : "#6c757d"} />
        </svg>
      );
    case "coil":
      return (
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
          <path d="M2 8 Q5 3 8 8 T14 8" stroke={on ? "#d97706" : "#6c757d"} strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      );
    case "sewn-button":
      return (
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
          <circle cx="8" cy="8" r="6" fill="none" stroke={on ? "#14161a" : "#6c757d"} strokeWidth="1.8" />
          <circle cx="6.2" cy="6.2" r="1" fill="currentColor" />
          <circle cx="9.8" cy="6.2" r="1" fill="currentColor" />
          <circle cx="6.2" cy="9.8" r="1" fill="currentColor" />
          <circle cx="9.8" cy="9.8" r="1" fill="currentColor" />
        </svg>
      );
    case "balloon":
      return (
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
          <ellipse cx="8" cy="6.5" rx="4.5" ry="5.5" fill={on ? "#e03131" : "#868e96"} />
          <path d="M8 12 L8 15" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
  }
}

export function ObjectMetaphorToggle({
  metaphor,
  label,
  checked: controlled,
  defaultChecked = false,
  onChange,
}: ObjectMetaphorToggleProps) {
  const [internal, setInternal] = useState(defaultChecked);
  const isOn = controlled !== undefined ? controlled : internal;

  const toggle = () => {
    const next = !isOn;
    if (controlled === undefined) setInternal(next);
    onChange?.(next);
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isOn}
      data-metaphor={metaphor}
      className="gk-sp-scope gk-sp-om-toggle"
      onClick={toggle}
    >
      <span className="gk-sp-om-track" aria-hidden="true">
        <span className="gk-sp-om-knob">
          <MetaphorGlyph kind={metaphor} on={isOn} />
        </span>
      </span>
      <span>{label}</span>
    </button>
  );
}
