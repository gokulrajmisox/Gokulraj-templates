"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import type { ToggleSquashProps } from "./types";
import "./microinteractions.css";

/**
 * ToggleSquash — accessible switch whose knob stretches horizontally mid-travel
 * and settles back round on landing. Zero dependencies.
 */
export function ToggleSquash({
  checked,
  defaultChecked = false,
  onChange,
  label,
  disabled = false,
  id,
  className = "",
}: ToggleSquashProps) {
  const autoId = useId();
  const controlId = id ?? autoId;
  const isControlled = typeof checked === "boolean";
  const [inner, setInner] = useState(defaultChecked);
  const [squashing, setSquashing] = useState(false);
  const timerRef = useRef<number | null>(null);
  const value = isControlled ? checked : inner;

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const toggle = () => {
    if (disabled) return;
    const next = !value;
    if (!isControlled) setInner(next);
    onChange?.(next);
    setSquashing(false);
    window.requestAnimationFrame(() => setSquashing(true));
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setSquashing(false), 260);
  };

  return (
    <div className={`gk-mi-toggle-wrap ${className}`.trim()}>
      <button
        id={controlId}
        type="button"
        role="switch"
        aria-checked={value}
        aria-label={label}
        disabled={disabled}
        data-squashing={squashing ? "true" : "false"}
        className="gk-mi-toggle"
        onClick={toggle}
      >
        <span className="gk-mi-toggle-knob" aria-hidden="true" />
      </button>
      <label htmlFor={controlId} style={{ cursor: disabled ? "not-allowed" : "pointer" }}>
        {label}
      </label>
    </div>
  );
}
