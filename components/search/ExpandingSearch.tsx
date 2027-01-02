"use client";

import React, { useId, useRef, useState } from "react";
import { useControllableOpen } from "../navigation/useNavUtils";
import "./search.css";

export interface ExpandingSearchProps {
  label?: string;
  placeholder?: string;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (next: boolean) => void;
  value?: string;
  onValueChange?: (value: string) => void;
  onSubmitSearch?: (value: string) => void;
  className?: string;
}

/**
 * ExpandingSearch — Secondary icon-to-field search for space-constrained headers.
 * Triggered strictly by click, tap, or keyboard focus (NEVER hover-only),
 * expands in <= 260ms with zero sibling jump, preserves visible focus outline,
 * and collapses on Escape while returning focus to the trigger button.
 */
export function ExpandingSearch({
  label = "Search site",
  placeholder = "Search archive",
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  value: controlledValue,
  onValueChange,
  onSubmitSearch,
  className = "",
}: ExpandingSearchProps) {
  const inputId = useId();
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [expanded, setExpanded] = useControllableOpen(controlledOpen, defaultOpen, onOpenChange);
  const [internal, setInternal] = useState("");
  const isControlled = controlledValue !== undefined;
  const value = isControlled ? controlledValue : internal;

  const setNext = (next: string) => {
    if (!isControlled) setInternal(next);
    onValueChange?.(next);
  };

  const openAndFocus = () => {
    if (!expanded) setExpanded(true);
    window.requestAnimationFrame(() => inputRef.current?.focus());
  };

  const closeAndReturnFocus = () => {
    setExpanded(false);
    triggerRef.current?.focus();
  };

  return (
    <form
      role="search"
      className={`gk-search-scope gk-expanding-wrap ${className}`.trim()}
      onSubmit={(e) => {
        e.preventDefault();
        if (!expanded) {
          openAndFocus();
          return;
        }
        onSubmitSearch?.(value);
      }}
    >
      <label htmlFor={inputId} className="gk-search-sr">
        {label}
      </label>
      <div className="gk-expanding-shell" data-expanded={String(expanded)}>
        <button
          ref={triggerRef}
          type="button"
          className="gk-search-icon-btn"
          aria-label={expanded ? "Focus search field" : label}
          aria-expanded={expanded}
          aria-controls={inputId}
          onClick={openAndFocus}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
        </button>

        <input
          ref={inputRef}
          id={inputId}
          type="search"
          inputMode="search"
          tabIndex={expanded ? 0 : -1}
          className="gk-expanding-input"
          value={value}
          placeholder={placeholder}
          onChange={(e) => setNext(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              e.preventDefault();
              closeAndReturnFocus();
            }
          }}
        />

        {expanded ? (
          <button
            type="button"
            className="gk-search-clear"
            aria-label={value ? "Clear search" : "Close search"}
            onClick={() => {
              if (value) {
                setNext("");
                inputRef.current?.focus();
              } else {
                closeAndReturnFocus();
              }
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        ) : null}
      </div>
    </form>
  );
}
