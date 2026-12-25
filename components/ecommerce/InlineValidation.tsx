"use client";

import React, { useState } from "react";
import type { InlineValidationFieldProps } from "./types";
import "./ecommerce.css";

/**
 * InlineValidationField — Module 8C rule:
 * Validates on blur (or submit), and re-checks on type ONLY after an error has been shown.
 * Labels always sit above fields (never placeholder-as-label).
 */
export function InlineValidationField({
  id,
  name,
  label,
  type = "text",
  value,
  onChange,
  validate,
  autoComplete,
  helperText,
  required = false,
  placeholder,
  className = "",
}: InlineValidationFieldProps) {
  const [touchedWithError, setTouchedWithError] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const msgId = `${id}-msg`;

  const runCheck = (val: string) => {
    const nextErr = validate(val);
    setError(nextErr);
    if (nextErr) setTouchedWithError(true);
    return nextErr;
  };

  return (
    <div className={`gk-ec-scope gk-ec-field ${className}`}>
      <label htmlFor={id} className="gk-ec-label">
        {label}
        {required ? <span aria-hidden="true"> *</span> : null}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        required={required}
        autoComplete={autoComplete}
        placeholder={placeholder}
        className="gk-ec-input"
        aria-invalid={error ? true : undefined}
        aria-describedby={error || helperText ? msgId : undefined}
        onBlur={() => {
          runCheck(value);
        }}
        onChange={(e) => {
          const next = e.target.value;
          onChange(next);
          // Re-check on type ONLY after an error was previously shown
          if (touchedWithError) {
            setError(validate(next));
          }
        }}
      />
      {error ? (
        <span id={msgId} className="gk-ec-error" role="alert">
          {error}
        </span>
      ) : helperText ? (
        <span id={msgId} className="gk-ec-helper">
          {helperText}
        </span>
      ) : null}
    </div>
  );
}
