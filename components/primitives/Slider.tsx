"use client";
/** Gokulraj Templates — Slider */
import React, { useId, useState } from "react";
import "./primitives.css";

export interface SliderProps {
  label: string;
  min?: number;
  max?: number;
  step?: number;
  value?: number;
  defaultValue?: number;
  unit?: string;
  onChange?: (val: number) => void;
}

export function Slider({ label, min = 0, max = 100, step = 1, value: ctrl, defaultValue = 50, unit = "", onChange }: SliderProps) {
  const id = useId();
  const [internal, setInternal] = useState(defaultValue);
  const val = ctrl ?? internal;

  return (
    <div className="gk-pr-scope gk-pr-slider-wrap">
      <div className="gk-pr-slider-meta">
        <label htmlFor={id}>{label}</label>
        <span>{val}{unit}</span>
      </div>
      <input
        id={id}
        type="range"
        className="gk-pr-slider"
        min={min}
        max={max}
        step={step}
        value={val}
        onChange={(e) => { const n = Number(e.target.value); if (ctrl === undefined) setInternal(n); onChange?.(n); }}
      />
    </div>
  );
}
