"use client";

import React, { useEffect, useMemo, useState } from "react";
import type {
  BodyShape,
  FitPreference,
  SizeAdvisorProps,
  SizeChartRow,
  SizeProfile,
} from "./types";
import "./ecommerce.css";

const DEFAULT_CHART: SizeChartRow[] = [
  { size: "XS", minHeightCm: 152, maxHeightCm: 164, minWeightKg: 42, maxWeightKg: 53, chestCm: "80–86", waistCm: "64–70" },
  { size: "S", minHeightCm: 160, maxHeightCm: 172, minWeightKg: 52, maxWeightKg: 64, chestCm: "86–92", waistCm: "70–76" },
  { size: "M", minHeightCm: 167, maxHeightCm: 180, minWeightKg: 63, maxWeightKg: 76, chestCm: "92–99", waistCm: "76–83" },
  { size: "L", minHeightCm: 174, maxHeightCm: 187, minWeightKg: 75, maxWeightKg: 89, chestCm: "99–106", waistCm: "83–90" },
  { size: "XL", minHeightCm: 180, maxHeightCm: 195, minWeightKg: 87, maxWeightKg: 105, chestCm: "106–114", waistCm: "90–98" },
];

const DEFAULT_PROFILE: SizeProfile = {
  heightCm: 172,
  weightKg: 68,
  bodyShape: "balanced",
  fit: "regular",
};

function recommendSize(profile: SizeProfile, chart: SizeChartRow[]) {
  const shapeShift =
    profile.bodyShape === "broad-shoulder" || profile.bodyShape === "curvy"
      ? 2.5
      : 0;
  const fitShift =
    profile.fit === "relaxed" ? 4.5 : profile.fit === "tailored" ? -3.0 : 0;

  const adjustedWeight = profile.weightKg + shapeShift + fitShift;

  let best = chart[0];
  let bestScore = Infinity;

  for (const row of chart) {
    const midH = (row.minHeightCm + row.maxHeightCm) / 2;
    const midW = (row.minWeightKg + row.maxWeightKg) / 2;
    const hDist = Math.abs(profile.heightCm - midH) / 14;
    const wDist = Math.abs(adjustedWeight - midW) / 12;
    const dist = hDist * 0.35 + wDist * 0.65;
    if (dist < bestScore) {
      bestScore = dist;
      best = row;
    }
  }

  const matchPercent = Math.round(
    Math.max(68, Math.min(98, 98 - bestScore * 22)),
  );
  return { size: best.size, matchPercent };
}

/**
 * SizeAdvisor — computes a recommended size and fit-match percentage entirely on device.
 * Measurements are stored locally in localStorage (optional) and never transmitted anywhere.
 * Includes a collapsible size-chart fallback.
 */
export function SizeAdvisor({
  storageKey = "gk-size-advisor-profile",
  sizeChart = DEFAULT_CHART,
  onRecommend,
  className = "",
}: SizeAdvisorProps) {
  const [profile, setProfile] = useState<SizeProfile>(DEFAULT_PROFILE);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<SizeProfile>;
        if (
          typeof parsed.heightCm === "number" &&
          typeof parsed.weightKg === "number" &&
          parsed.bodyShape &&
          parsed.fit
        ) {
          setProfile({
            heightCm: parsed.heightCm,
            weightKg: parsed.weightKg,
            bodyShape: parsed.bodyShape,
            fit: parsed.fit,
          });
        }
      }
    } catch {
      // Ignore storage access issues (private browsing, SSR).
    }
  }, [storageKey]);

  const recommendation = useMemo(
    () => recommendSize(profile, sizeChart),
    [profile, sizeChart],
  );

  const persist = (next: SizeProfile) => {
    setProfile(next);
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(next));
      setSavedNotice(true);
      window.setTimeout(() => setSavedNotice(false), 1800);
    } catch {
      // Storage unavailable — continue with in-memory state.
    }
    const rec = recommendSize(next, sizeChart);
    onRecommend?.({ ...rec, profile: next });
  };

  return (
    <section
      className={`gk-ec-scope gk-ec-advisor ${className}`}
      aria-label="Size advisor"
    >
      <div className="gk-ec-advisor-grid">
        <div className="gk-ec-field">
          <label htmlFor="gk-sa-height" className="gk-ec-label">
            Height (cm)
          </label>
          <input
            id="gk-sa-height"
            type="number"
            min={140}
            max={215}
            className="gk-ec-input gk-ec-nums"
            value={profile.heightCm}
            onChange={(e) =>
              persist({ ...profile, heightCm: Number(e.target.value) || 170 })
            }
          />
        </div>

        <div className="gk-ec-field">
          <label htmlFor="gk-sa-weight" className="gk-ec-label">
            Weight (kg)
          </label>
          <input
            id="gk-sa-weight"
            type="number"
            min={35}
            max={140}
            className="gk-ec-input gk-ec-nums"
            value={profile.weightKg}
            onChange={(e) =>
              persist({ ...profile, weightKg: Number(e.target.value) || 68 })
            }
          />
        </div>

        <div className="gk-ec-field">
          <label htmlFor="gk-sa-shape" className="gk-ec-label">
            Proportions
          </label>
          <select
            id="gk-sa-shape"
            className="gk-ec-select"
            value={profile.bodyShape}
            onChange={(e) =>
              persist({ ...profile, bodyShape: e.target.value as BodyShape })
            }
          >
            <option value="straight">Straight</option>
            <option value="balanced">Balanced</option>
            <option value="broad-shoulder">Broad shoulders</option>
            <option value="curvy">Curvy</option>
          </select>
        </div>

        <div className="gk-ec-field">
          <label htmlFor="gk-sa-fit" className="gk-ec-label">
            Preferred fit
          </label>
          <select
            id="gk-sa-fit"
            className="gk-ec-select"
            value={profile.fit}
            onChange={(e) =>
              persist({ ...profile, fit: e.target.value as FitPreference })
            }
          >
            <option value="tailored">Tailored (closer fit)</option>
            <option value="regular">Regular</option>
            <option value="relaxed">Relaxed (extra room)</option>
          </select>
        </div>
      </div>

      <div className="gk-ec-advisor-result" aria-live="polite">
        <div>
          <span className="gk-ec-helper">Recommended size</span>
          <div className="gk-ec-advisor-size">{recommendation.size}</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <span className="gk-ec-advisor-match">
            {recommendation.matchPercent}% fit match
          </span>
          {savedNotice ? (
            <div className="gk-ec-helper">Saved privately on this device</div>
          ) : null}
        </div>
      </div>

      <p className="gk-ec-advisor-privacy">
        Privacy: your measurements stay on this device only and are never sent to any server.
      </p>

      <details>
        <summary className="gk-ec-label" style={{ cursor: "pointer", minHeight: "36px" }}>
          View size chart
        </summary>
        <div style={{ overflowX: "auto", marginTop: "0.5rem" }}>
          <table className="gk-ec-size-chart">
            <thead>
              <tr>
                <th>Size</th>
                <th className="is-num">Height (cm)</th>
                <th className="is-num">Weight (kg)</th>
                <th className="is-num">Chest (cm)</th>
                <th className="is-num">Waist (cm)</th>
              </tr>
            </thead>
            <tbody>
              {sizeChart.map((row) => (
                <tr key={row.size}>
                  <td>{row.size}</td>
                  <td className="is-num">
                    {row.minHeightCm}–{row.maxHeightCm}
                  </td>
                  <td className="is-num">
                    {row.minWeightKg}–{row.maxWeightKg}
                  </td>
                  <td className="is-num">{row.chestCm}</td>
                  <td className="is-num">{row.waistCm}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </section>
  );
}
