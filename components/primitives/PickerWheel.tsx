"use client";
/** Gokulraj Templates — PickerWheel (Scroll-snap wheel selector) */
import React, { useState } from "react";
import "./primitives.css";

export interface PickerWheelProps {
  options: string[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  ariaLabel?: string;
  className?: string;
}

export function PickerWheel({ options, value: ctrl, defaultValue, onChange, ariaLabel = "Picker wheel", className = "" }: PickerWheelProps) {
  const [internal, setInternal] = useState(defaultValue ?? options[0] ?? "");
  const val = ctrl ?? internal;
  const pick = (opt: string) => { if (ctrl === undefined) setInternal(opt); onChange?.(opt); };

  return (
    <div className={`gk-pr-scope gk-pr-wheel ${className}`.trim()} role="listbox" aria-label={ariaLabel}>
      <div className="gk-pr-wheel-band" aria-hidden="true" />
      {options.map((opt, idx) => (
        <button
          key={`${opt}-${idx}`}
          type="button"
          role="option"
          aria-selected={val === opt}
          className="gk-pr-wheel-opt"
          onClick={() => pick(opt)}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown" && idx < options.length - 1) pick(options[idx + 1]);
            if (e.key === "ArrowUp" && idx > 0) pick(options[idx - 1]);
          }}
        >
          {opt}
        </button>
      ))}
    </div>
  );
}
