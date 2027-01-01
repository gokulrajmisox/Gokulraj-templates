"use client";

/**
 * Gokulraj Templates — AccountListTemplate (Strict-UX Account Orders/Items)
 *
 * - Real product names + real product photos as primary identifier (never order IDs or box icons)
 * - Whole row tappable; zero repeated identical buttons per row
 * - Status in plain human language with date/time; color reserved strictly for urgency/action
 * - One primary screen action + secondary actions tucked under "More"
 */

import React, { useState } from "react";
import "../order-tracking/commerce-templates.css";

export interface AccountOrderRow {
  id: string;
  productName: string;
  productImage: string;
  humanStatus: string;
  priceFormatted: string;
  href: string;
  urgent?: boolean;
}

export interface AccountListProps {
  heading?: string;
  rows: AccountOrderRow[];
  primaryActionLabel: string;
  onPrimaryAction: () => void;
  moreActions?: { id: string; label: string; onSelect: () => void }[];
  onSelectRow?: (row: AccountOrderRow) => void;
}

export function AccountListTemplate({
  heading = "Your orders",
  rows,
  primaryActionLabel,
  onPrimaryAction,
  moreActions = [],
  onSelectRow,
}: AccountListProps) {
  const [moreOpen, setMoreOpen] = useState(false);

  return (
    <section className="gk-cm-scope gk-cm-card" aria-label={heading}>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
        <h1 style={{ margin: 0, fontSize: "clamp(1.35rem, 2.8vw, 1.75rem)", letterSpacing: "-0.025em" }}>
          {heading}
        </h1>
        <div className="gk-cm-actions">
          <button type="button" className="gk-cm-btn-primary" onClick={onPrimaryAction}>
            {primaryActionLabel}
          </button>
          {moreActions.length > 0 ? (
            <>
              <button
                type="button"
                className="gk-cm-btn-more"
                aria-expanded={moreOpen}
                onClick={() => setMoreOpen((v) => !v)}
              >
                More
              </button>
              {moreOpen ? (
                <div role="menu" className="gk-cm-more-menu" style={{ left: "auto", right: 0 }}>
                  {moreActions.map((act) => (
                    <button
                      key={act.id}
                      type="button"
                      role="menuitem"
                      className="gk-cm-more-item"
                      onClick={() => {
                        act.onSelect();
                        setMoreOpen(false);
                      }}
                    >
                      {act.label}
                    </button>
                  ))}
                </div>
              ) : null}
            </>
          ) : null}
        </div>
      </div>

      <ul className="gk-cm-list" role="list">
        {rows.map((row) => (
          <li key={row.id}>
            <a
              href={row.href}
              className="gk-cm-row-link"
              onClick={(e) => {
                if (onSelectRow) {
                  e.preventDefault();
                  onSelectRow(row);
                }
              }}
            >
              <span className="gk-cm-row-thumb">
                <img src={row.productImage} alt={row.productName} width={128} height={128} loading="lazy" />
              </span>
              <span style={{ display: "grid", gap: 3 }}>
                <strong style={{ fontSize: "1rem" }}>{row.productName}</strong>
                <span className={`gk-cm-status ${row.urgent ? "gk-cm-status--urgent" : ""}`}>
                  {row.humanStatus}
                </span>
              </span>
              <span style={{ fontWeight: 600, fontVariantNumeric: "tabular-nums slashed-zero", whiteSpace: "nowrap" }}>
                {row.priceFormatted}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
