"use client";

import React, { useRef, useState } from "react";
import type { SearchUnrollProps } from "./types";
import "./microinteractions.css";

/**
 * SearchUnroll — compact 44px search trigger button that expands smoothly into
 * an accessible <form role="search"> field. Escape clears or collapses cleanly.
 */
export function SearchUnroll({
  value,
  defaultValue = "",
  onChange,
  onSubmit,
  placeholder = "Search…",
  ariaLabel = "Search",
  defaultOpen = false,
  className = "",
}: SearchUnrollProps) {
  const isControlled = typeof value === "string";
  const [innerValue, setInnerValue] = useState(defaultValue);
  const [open, setOpen] = useState(defaultOpen || Boolean(defaultValue));
  const inputRef = useRef<HTMLInputElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const current = isControlled ? value : innerValue;

  const setVal = (next: string) => {
    if (!isControlled) setInnerValue(next);
    onChange?.(next);
  };

  const handleOpen = () => {
    if (!open) {
      setOpen(true);
      window.requestAnimationFrame(() => inputRef.current?.focus());
    } else if (current.trim()) {
      onSubmit?.(current.trim());
    } else {
      setOpen(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") {
      e.preventDefault();
      if (current) {
        setVal("");
      } else {
        setOpen(false);
        triggerRef.current?.focus();
      }
    }
  };

  return (
    <form
      role="search"
      data-open={open ? "true" : "false"}
      className={`gk-mi-search ${className}`.trim()}
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit?.(current.trim());
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-label={open ? `Submit ${ariaLabel}` : `Open ${ariaLabel}`}
        aria-expanded={open}
        className="gk-mi-search-trigger"
        onClick={handleOpen}
      >
        <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <circle cx="9" cy="9" r="5.75" stroke="currentColor" strokeWidth="1.75" />
          <path d="M13.5 13.5L17 17" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      </button>
      <input
        ref={inputRef}
        type="search"
        value={current}
        placeholder={placeholder}
        aria-label={ariaLabel}
        tabIndex={open ? 0 : -1}
        className="gk-mi-search-input"
        onChange={(e) => setVal(e.target.value)}
        onKeyDown={handleKeyDown}
        onBlur={() => {
          if (!current) setOpen(false);
        }}
      />
      {open && current && (
        <button
          type="button"
          aria-label="Clear search"
          className="gk-mi-search-clear"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => {
            setVal("");
            inputRef.current?.focus();
          }}
        >
          ×
        </button>
      )}
    </form>
  );
}
