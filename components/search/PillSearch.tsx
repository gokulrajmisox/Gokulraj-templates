"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { usePrefersReducedMotion } from "../navigation/useNavUtils";
import "./search.css";

export interface PillSearchProps {
  /** Accessible label bound via htmlFor (always present even if visually hidden). */
  label?: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  onSubmitSearch?: (value: string) => void;
  /** Static placeholder fallback when rotatingPlaceholders is not supplied. */
  placeholder?: string;
  /**
   * Concrete domain example queries rotated gently; pauses on focus/hover,
   * stops permanently after first user interaction, and turns off in reduced-motion.
   */
  rotatingPlaceholders?: string[];
  loading?: boolean;
  /** Optional shortcut hint chip shown on the right (e.g. "⌘K" / "Ctrl+K"). */
  shortcutHint?: string;
  className?: string;
}

/**
 * PillSearch — Primary visible search field supporting all 6 states
 * (default / hover / focus / typing / filled+clear / loading) with zero
 * auto-return timers, >=16px input, and >=44px labelled clear button that
 * preserves input focus.
 */
export function PillSearch({
  label = "Search",
  value: controlledValue,
  defaultValue = "",
  onValueChange,
  onSubmitSearch,
  placeholder = "Search products, pages, or orders",
  rotatingPlaceholders,
  loading = false,
  shortcutHint,
  className = "",
}: PillSearchProps) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [internal, setInternal] = useState(defaultValue);
  const isControlled = controlledValue !== undefined;
  const value = isControlled ? controlledValue : internal;

  const [isFocused, setIsFocused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [placeholderIndex, setPlaceholderIndex] = useState(0);

  const canRotate =
    !reducedMotion &&
    !hasInteracted &&
    !isFocused &&
    !isHovered &&
    !value &&
    Boolean(rotatingPlaceholders && rotatingPlaceholders.length > 1);

  useEffect(() => {
    if (!canRotate || !rotatingPlaceholders) return;
    const timer = window.setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % rotatingPlaceholders.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [canRotate, rotatingPlaceholders]);

  const activePlaceholder =
    rotatingPlaceholders && rotatingPlaceholders.length > 0
      ? rotatingPlaceholders[reducedMotion ? 0 : placeholderIndex]
      : placeholder;

  const setNextValue = (next: string) => {
    if (!isControlled) setInternal(next);
    onValueChange?.(next);
  };

  const handleClear = () => {
    setHasInteracted(true);
    setNextValue("");
    inputRef.current?.focus();
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setHasInteracted(true);
    onSubmitSearch?.(value);
  };

  const stateName = loading ? "loading" : value ? "filled" : isFocused ? "focus" : "default";

  return (
    <form
      role="search"
      className={`gk-search-scope ${className}`.trim()}
      onSubmit={handleSubmit}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <label htmlFor={inputId} className="gk-search-sr">
        {label}
      </label>
      <div
        className={`gk-pill-search ${value ? "gk-pill-search--filled" : ""}`.trim()}
        data-state={stateName}
      >
        <span className="gk-search-icon" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
        </span>

        <input
          ref={inputRef}
          id={inputId}
          type="search"
          inputMode="search"
          className="gk-search-input"
          value={value}
          placeholder={activePlaceholder}
          aria-busy={loading || undefined}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onChange={(e) => {
            setHasInteracted(true);
            setNextValue(e.target.value);
          }}
        />

        {loading ? (
          <span className="gk-search-spinner" role="status" aria-label="Searching" />
        ) : null}

        {value ? (
          <button
            type="button"
            className="gk-search-clear"
            aria-label="Clear search"
            onClick={handleClear}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        ) : shortcutHint ? (
          <kbd className="gk-search-kbd" style={{ marginRight: "0.5rem" }}>
            {shortcutHint}
          </kbd>
        ) : null}
      </div>
    </form>
  );
}
