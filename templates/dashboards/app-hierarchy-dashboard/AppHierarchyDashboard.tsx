"use client";

import React, { useMemo, useState } from "react";
import {
  GlidingTabs,
  MenuFromButton,
  SearchUnroll,
  SkeletonBlock,
  SkeletonHandoff,
  ToggleSquash,
} from "../../../components/microinteractions";
import "./app-hierarchy.css";

export interface DashboardPeriod {
  id: string;
  label: string;
  primaryValue: number;
  unitPrefix?: string;
  metrics: Array<{ label: string; value: string }>;
}

export interface DashboardOrderRow {
  id: string;
  name: string;
  amount: string;
}

export interface AppHierarchyDashboardProps {
  brand: string;
  heroImageSrc: string;
  heroImageAlt: string;
  primaryLabel: string;
  primaryActionLabel: string;
  onPrimaryAction?: () => void;
  periods: DashboardPeriod[];
  recentItems: DashboardOrderRow[];
  className?: string;
}

function OdometerNumber({ value, prefix = "" }: { value: number; prefix?: string }) {
  const formatted = useMemo(() => value.toLocaleString("en-US"), [value]);
  return (
    <span className="ah-odometer" aria-label={`${prefix}${formatted}`}>
      {prefix && <span aria-hidden="true">{prefix}</span>}
      {formatted.split("").map((ch, idx) => {
        if (!/\d/.test(ch)) {
          return (
            <span key={`sep-${idx}`} aria-hidden="true">
              {ch}
            </span>
          );
        }
        const digit = Number(ch);
        return (
          <span key={`d-${formatted.length - idx}`} className="ah-digit-window" aria-hidden="true">
            <span className="ah-digit-strip" style={{ transform: `translateY(-${digit}em)` }}>
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                <span key={n}>{n}</span>
              ))}
            </span>
          </span>
        );
      })}
    </span>
  );
}

/**
 * AppHierarchyDashboard — reference app shell demonstrating all 10 required
 * hierarchy & motion traits (frontend-craft-director Section 36):
 * dominant metric/action, 8-pt grid, 4-size type scale, full-bleed hero media,
 * layered glass strictly over media, ambient directional light/depth,
 * skeleton-to-content handoff, odometer rolling numbers, origin-aware menu,
 * and 70ms staggered card entrances.
 */
export function AppHierarchyDashboard({
  brand,
  heroImageSrc,
  heroImageAlt,
  primaryLabel,
  primaryActionLabel,
  onPrimaryAction,
  periods,
  recentItems,
  className = "",
}: AppHierarchyDashboardProps) {
  const [periodId, setPeriodId] = useState(periods[0]?.id ?? "");
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [autoRefresh, setAutoRefresh] = useState(true);

  const activePeriod = periods.find((p) => p.id === periodId) ?? periods[0];
  const filtered = recentItems.filter((r) =>
    r.name.toLowerCase().includes(search.trim().toLowerCase())
  );

  const switchPeriod = (id: string) => {
    setPeriodId(id);
    setLoading(true);
    window.setTimeout(() => setLoading(false), 320);
  };

  return (
    <div className={`ah-shell ${className}`.trim()}>
      <div className="ah-container">
        <header className="ah-header">
          <a href="#overview" className="ah-brand">
            {brand}
          </a>
          <div className="ah-header-tools">
            <SearchUnroll
              value={search}
              onChange={setSearch}
              placeholder="Filter items…"
              ariaLabel="Filter studio items"
            />
            <MenuFromButton
              triggerLabel="Options"
              align="end"
              items={[
                { id: "refresh", label: "Reload summary", onSelect: () => switchPeriod(activePeriod.id) },
                { id: "export", label: "Export snapshot", onSelect: () => onPrimaryAction?.() },
              ]}
            />
          </div>
        </header>

        <section id="overview" className="ah-hero-band" aria-label={primaryLabel}>
          <img src={heroImageSrc} alt={heroImageAlt} className="ah-hero-media" decoding="async" />
          <div className="ah-hero-scrim" aria-hidden="true" />

          <div className="ah-dominant">
            <p className="ah-metric-label">{primaryLabel}</p>
            <OdometerNumber value={activePeriod.primaryValue} prefix={activePeriod.unitPrefix} />
            <div className="ah-hero-actions">
              <button type="button" className="ah-primary-btn" onClick={onPrimaryAction}>
                {primaryActionLabel}
              </button>
              {periods.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className="ah-period-btn"
                  aria-pressed={p.id === activePeriod.id}
                  onClick={() => switchPeriod(p.id)}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div className="ah-glass-stack">
            {activePeriod.metrics.map((m) => (
              <div key={m.label} className="ah-glass-panel">
                <strong>{m.value}</strong>
                <span>{m.label}</span>
              </div>
            ))}
          </div>
        </section>

        <GlidingTabs
          ariaLabel="Dashboard view"
          tabs={[
            {
              id: "activity",
              label: "Activity",
              content: (
                <div className="ah-grid">
                  <article className="ah-card" data-i="1">
                    <h2>Recent orders</h2>
                    <SkeletonHandoff
                      loading={loading}
                      minHeight={96}
                      skeleton={
                        <div style={{ display: "grid", gap: 8 }}>
                          <SkeletonBlock height={16} width="84%" />
                          <SkeletonBlock height={16} width="70%" />
                          <SkeletonBlock height={16} width="76%" />
                        </div>
                      }
                    >
                      <ul className="ah-list">
                        {filtered.map((item) => (
                          <li key={item.id}>
                            <span>{item.name}</span>
                            <strong>{item.amount}</strong>
                          </li>
                        ))}
                      </ul>
                    </SkeletonHandoff>
                  </article>

                  <article className="ah-card" data-i="2">
                    <h2>Kiln schedule</h2>
                    <p>Next bisque cycle begins Thursday at 07:00 with 18 vessels staged.</p>
                  </article>

                  <article className="ah-card" data-i="3">
                    <h2>Preferences</h2>
                    <ToggleSquash
                      label="Auto-refresh metrics"
                      checked={autoRefresh}
                      onChange={setAutoRefresh}
                    />
                  </article>
                </div>
              ),
            },
            {
              id: "notes",
              label: "Studio notes",
              content: (
                <article className="ah-card" data-i="1">
                  <h2>Material log</h2>
                  <p>Iron-speck stoneware glaze batch #14 passed water-absorption verification.</p>
                </article>
              ),
            },
          ]}
        />
      </div>
    </div>
  );
}
