"use client";
/** Gokulraj Templates — 6. BottomSearchBar (thumb-zone search) */
import React, { useState } from "react";
import "./tab-bar.css";

export interface BottomSearchBarProps {
  value?: string;
  defaultValue?: string;
  onChange?: (val: string) => void;
  onSubmit?: (val: string) => void;
  placeholder?: string;
  ariaLabel?: string;
  className?: string;
  style?: React.CSSProperties;
}

export function BottomSearchBar({
  value: ctrl, defaultValue = "", onChange, onSubmit, placeholder = "Search...",
  ariaLabel = "Search", className = "", style,
}: BottomSearchBarProps) {
  const [internal, setInternal] = useState(defaultValue);
  const val = ctrl ?? internal;
  const setVal = (v: string) => { if (ctrl === undefined) setInternal(v); onChange?.(v); };

  return (
    <form
      role="search"
      aria-label={ariaLabel}
      className={`gk-tb-scope gk-tb-search-wrap ${className}`.trim()}
      style={style}
      onSubmit={(e) => { e.preventDefault(); onSubmit?.(val); }}
    >
      <div className="gk-tb-search-field">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M10.5 10.5L14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <input type="search" value={val} placeholder={placeholder} aria-label={ariaLabel} onChange={(e) => setVal(e.target.value)} />
      </div>
      {val ? <button type="button" onClick={() => setVal("")}>Clear</button> : null}
    </form>
  );
}
