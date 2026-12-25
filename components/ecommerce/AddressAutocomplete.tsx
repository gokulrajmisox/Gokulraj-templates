"use client";

import React, { useMemo, useState } from "react";
import type { AddressAutocompleteProps, AddressValue } from "./types";
import "./ecommerce.css";

const EMPTY_ADDRESS: AddressValue = {
  line1: "",
  line2: "",
  city: "",
  region: "",
  postalCode: "",
  country: "",
};

/**
 * AddressAutocomplete — structured address entry with quick suggestions and manual entry fallback.
 * Labels remain above every field and all inputs work inside a standard <form onSubmit>.
 */
export function AddressAutocomplete({
  value,
  onChange,
  suggestions,
  label = "Delivery address",
  manualFallbackLabel = "Enter address manually",
  className = "",
}: AddressAutocompleteProps) {
  const [internal, setInternal] = useState<AddressValue>(value ?? EMPTY_ADDRESS);
  const [manualMode, setManualMode] = useState(false);
  const [openSuggestions, setOpenSuggestions] = useState(false);

  const addr = value ?? internal;

  const update = (next: AddressValue) => {
    if (!value) setInternal(next);
    onChange?.(next);
  };

  const filtered = useMemo(() => {
    const q = addr.line1.trim().toLowerCase();
    if (!q) return suggestions.slice(0, 4);
    return suggestions
      .filter((s) =>
        `${s.line1} ${s.city} ${s.region} ${s.postalCode}`
          .toLowerCase()
          .includes(q),
      )
      .slice(0, 4);
  }, [addr.line1, suggestions]);

  return (
    <fieldset
      className={`gk-ec-scope gk-ec-address ${className}`}
      style={{ border: 0, padding: 0, margin: 0 }}
    >
      <legend className="gk-ec-label" style={{ marginBottom: "0.35rem" }}>
        {label}
      </legend>

      <div className="gk-ec-field" style={{ position: "relative" }}>
        <label htmlFor="gk-ec-addr-line1" className="gk-ec-label">
          Street address
        </label>
        <input
          id="gk-ec-addr-line1"
          type="text"
          className="gk-ec-input"
          autoComplete="street-address"
          value={addr.line1}
          placeholder="Start typing street or postal code"
          onFocus={() => setOpenSuggestions(true)}
          onChange={(e) => {
            update({ ...addr, line1: e.target.value });
            setOpenSuggestions(true);
          }}
        />
        {!manualMode && openSuggestions && filtered.length > 0 ? (
          <ul
            className="gk-ec-address-suggestions"
            role="listbox"
            aria-label="Address suggestions"
          >
            {filtered.map((s, idx) => (
              <li key={`${s.line1}-${s.postalCode}-${idx}`}>
                <button
                  type="button"
                  onClick={() => {
                    update(s);
                    setOpenSuggestions(false);
                    setManualMode(true);
                  }}
                >
                  {s.line1}, {s.city}, {s.region} {s.postalCode}
                </button>
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <button
          type="button"
          className="gk-ec-btn-secondary"
          style={{ minHeight: "36px", padding: "0.35rem 0.75rem", fontSize: "0.82rem" }}
          onClick={() => {
            setManualMode((m) => !m);
            setOpenSuggestions(false);
          }}
        >
          {manualMode ? "Show address suggestions" : manualFallbackLabel}
        </button>
      </div>

      {manualMode || addr.city || addr.postalCode ? (
        <div className="gk-ec-address-grid">
          <div className="gk-ec-field" style={{ gridColumn: "1 / -1" }}>
            <label htmlFor="gk-ec-addr-line2" className="gk-ec-label">
              Apartment, suite, or landmark (optional)
            </label>
            <input
              id="gk-ec-addr-line2"
              type="text"
              className="gk-ec-input"
              autoComplete="address-line2"
              value={addr.line2}
              onChange={(e) => update({ ...addr, line2: e.target.value })}
            />
          </div>
          <div className="gk-ec-field">
            <label htmlFor="gk-ec-addr-city" className="gk-ec-label">
              City
            </label>
            <input
              id="gk-ec-addr-city"
              type="text"
              className="gk-ec-input"
              autoComplete="address-level2"
              value={addr.city}
              onChange={(e) => update({ ...addr, city: e.target.value })}
            />
          </div>
          <div className="gk-ec-field">
            <label htmlFor="gk-ec-addr-region" className="gk-ec-label">
              State / Region
            </label>
            <input
              id="gk-ec-addr-region"
              type="text"
              className="gk-ec-input"
              autoComplete="address-level1"
              value={addr.region}
              onChange={(e) => update({ ...addr, region: e.target.value })}
            />
          </div>
          <div className="gk-ec-field">
            <label htmlFor="gk-ec-addr-zip" className="gk-ec-label">
              Postal code
            </label>
            <input
              id="gk-ec-addr-zip"
              type="text"
              className="gk-ec-input gk-ec-nums"
              autoComplete="postal-code"
              value={addr.postalCode}
              onChange={(e) => update({ ...addr, postalCode: e.target.value })}
            />
          </div>
          <div className="gk-ec-field">
            <label htmlFor="gk-ec-addr-country" className="gk-ec-label">
              Country
            </label>
            <input
              id="gk-ec-addr-country"
              type="text"
              className="gk-ec-input"
              autoComplete="country-name"
              value={addr.country}
              onChange={(e) => update({ ...addr, country: e.target.value })}
            />
          </div>
        </div>
      ) : null}
    </fieldset>
  );
}
