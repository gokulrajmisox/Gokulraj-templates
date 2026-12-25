"use client";

import React, { useState } from "react";
import type { SmartDefaultsProps } from "./types";
import "./ecommerce.css";

/**
 * SmartDefaults — applies Parkinson's law by prefilling known values from account or history.
 * Every prefilled value stays editable and can be reset to defaults.
 */
export function SmartDefaults({
  title,
  options,
  values,
  onChange,
  onResetDefaults,
  className = "",
}: SmartDefaultsProps) {
  const defaultMap = options.reduce<Record<string, string>>((acc, opt) => {
    acc[opt.id] = opt.value;
    return acc;
  }, {});

  const [internal, setInternal] = useState<Record<string, string>>(defaultMap);
  const current = values ?? internal;

  const isModified = options.some(
    (opt) => (current[opt.id] ?? "") !== opt.value,
  );

  const handleField = (id: string, val: string) => {
    const next = { ...current, [id]: val };
    if (!values) setInternal(next);
    onChange?.(next);
  };

  const handleReset = () => {
    if (!values) setInternal(defaultMap);
    onChange?.(defaultMap);
    onResetDefaults?.();
  };

  return (
    <section className={`gk-ec-scope gk-ec-defaults ${className}`} aria-label={title}>
      <div className="gk-ec-defaults-head">
        <h3>{title}</h3>
        {isModified ? (
          <button
            type="button"
            className="gk-ec-btn-secondary"
            style={{ minHeight: "36px", padding: "0.3rem 0.7rem", fontSize: "0.8rem" }}
            onClick={handleReset}
          >
            Restore saved defaults
          </button>
        ) : null}
      </div>

      <div className="gk-ec-defaults-list">
        {options.map((opt) => {
          const inputId = `gk-ec-default-${opt.id}`;
          return (
            <div key={opt.id} className="gk-ec-field">
              <label htmlFor={inputId} className="gk-ec-label">
                {opt.label}
              </label>
              <input
                id={inputId}
                type="text"
                className="gk-ec-input"
                value={current[opt.id] ?? ""}
                onChange={(e) => handleField(opt.id, e.target.value)}
              />
              {opt.sourceNote ? (
                <span className="gk-ec-helper">{opt.sourceNote}</span>
              ) : null}
            </div>
          );
        })}
      </div>
    </section>
  );
}
