"use client";
/** Gokulraj Templates — Switch */
import React, { useState } from "react";
import "./primitives.css";

export interface SwitchProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (next: boolean) => void;
  label: string;
  disabled?: boolean;
}

export function Switch({ checked: ctrl, defaultChecked = false, onChange, label, disabled = false }: SwitchProps) {
  const [internal, setInternal] = useState(defaultChecked);
  const checked = ctrl ?? internal;
  const toggle = () => { if (disabled) return; const n = !checked; if (ctrl === undefined) setInternal(n); onChange?.(n); };

  return (
    <div className="gk-pr-scope gk-pr-switch-row" onClick={toggle}>
      <button type="button" role="switch" aria-checked={checked} aria-label={label} disabled={disabled} className="gk-pr-switch" onClick={(e) => { e.stopPropagation(); toggle(); }}>
        <span className="gk-pr-switch-thumb" aria-hidden="true" />
      </button>
      <span>{label}</span>
    </div>
  );
}
