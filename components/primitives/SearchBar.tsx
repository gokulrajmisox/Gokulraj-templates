"use client";
/** Gokulraj Templates — SearchBar */
import React, { useState } from "react";
import "./primitives.css";

export interface SearchBarProps {
  value?: string;
  defaultValue?: string;
  onChange?: (val: string) => void;
  onSubmit?: (val: string) => void;
  placeholder?: string;
  ariaLabel?: string;
  className?: string;
}

export function SearchBar({ value: ctrl, defaultValue = "", onChange, onSubmit, placeholder = "Search...", ariaLabel = "Search", className = "" }: SearchBarProps) {
  const [internal, setInternal] = useState(defaultValue);
  const val = ctrl ?? internal;
  const setVal = (v: string) => { if (ctrl === undefined) setInternal(v); onChange?.(v); };

  return (
    <form role="search" className={`gk-pr-scope gk-pr-search ${className}`.trim()} onSubmit={(e) => { e.preventDefault(); onSubmit?.(val); }}>
      <span aria-hidden="true">⌕</span>
      <input type="search" value={val} placeholder={placeholder} aria-label={ariaLabel} onChange={(e) => setVal(e.target.value)} />
      {val ? <button type="button" aria-label="Clear search" onClick={() => setVal("")}>Clear</button> : null}
    </form>
  );
}
