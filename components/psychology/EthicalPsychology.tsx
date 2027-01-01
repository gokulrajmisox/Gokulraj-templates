"use client";

/**
 * Gokulraj Templates — Ethical Product-Psychology Patterns (`components/psychology/`)
 *
 * Implements all 20 behavioral principles across 3 honest, buildable modules:
 *   1. EthicalPricingTiers   — price anchoring, honest decoy tier, per-day/per-year framing,
 *                              verified real scarcity (seats/batch only if live), real social proof,
 *                              symmetric cancel/exit policy
 *   2. HeadStartOnboarding   — endowed progress (Step 1 already credited), commitment & consistency
 *                              (tiny first step), IKEA customization, reciprocity (free preview first),
 *                              identity-based habit framing, curiosity preview
 *   3. EthicalRetentionHub   — loss-aversion streak WITH grace-day freeze (never punishes paying users),
 *                              fresh-start weekly reset, variable milestone delight, strictly opt-in
 *                              trigger reminder, gentle Tamagotchi care meter, status tier w/ opt-out,
 *                              shareable social currency card, respectful sunk-cost data export
 *
 * Transparency Gate: every pattern works identically if the user reads the source code.
 */

import React, { useState } from "react";
import "./psychology.css";

/* 1. EthicalPricingTiers */
export interface PricingTierOption {
  id: string;
  name: string;
  annualTotal: number;
  monthlyPrice: number;
  currencySymbol?: string;
  description: string;
  features: string[];
  recommended?: boolean;
  /** ONLY supply if backed by live real capacity/inventory */
  verifiedSeatsRemaining?: number;
}

export function EthicalPricingTiers({
  tiers,
  verifiedReviewQuote,
  cancelPolicy = "Cancel anytime in two clicks from Account Settings — no phone call required.",
  onSelectTier,
}: {
  tiers: PricingTierOption[];
  verifiedReviewQuote?: { quote: string; author: string };
  cancelPolicy?: string;
  onSelectTier?: (tier: PricingTierOption, billing: "annual" | "monthly") => void;
}) {
  const [billing, setBilling] = useState<"annual" | "monthly">("annual");

  return (
    <section className="gk-ps-scope" aria-label="Transparent pricing plans" style={{ display: "grid", gap: 20 }}>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
        <div className="gk-ps-chip-group" role="group" aria-label="Billing interval">
          <button type="button" className="gk-ps-chip" aria-pressed={billing === "annual"} onClick={() => setBilling("annual")}>
            Annual billing
          </button>
          <button type="button" className="gk-ps-chip" aria-pressed={billing === "monthly"} onClick={() => setBilling("monthly")}>
            Monthly billing
          </button>
        </div>
        <span style={{ fontSize: "0.86rem", color: "var(--color-muted)" }}>{cancelPolicy}</span>
      </div>

      <div className="gk-ps-grid">
        {tiers.map((tier) => {
          const sym = tier.currencySymbol ?? "$";
          const perDay = (tier.annualTotal / 365).toFixed(2);
          return (
            <article
              key={tier.id}
              className={`gk-ps-card ${tier.recommended ? "gk-ps-card--recommended" : ""}`}
            >
              <div style={{ display: "grid", gap: 10 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                  <strong style={{ fontSize: "1.15rem" }}>{tier.name}</strong>
                  {tier.recommended ? (
                    <span style={{ fontSize: "0.78rem", fontWeight: 700, color: "var(--color-accent)" }}>
                      Most balanced
                    </span>
                  ) : null}
                </div>

                <div>
                  <p className="gk-ps-price">
                    {billing === "annual" ? `${sym}${tier.annualTotal}/yr` : `${sym}${tier.monthlyPrice}/mo`}
                  </p>
                  <p style={{ margin: "4px 0 0", fontSize: "0.84rem", color: "var(--color-muted)", fontVariantNumeric: "tabular-nums slashed-zero" }}>
                    {billing === "annual"
                      ? `Billed ${sym}${tier.annualTotal} yearly (about ${sym}${perDay}/day)`
                      : "Billed monthly, pause or cancel anytime"}
                  </p>
                </div>

                <p style={{ margin: 0, fontSize: "0.9rem", color: "var(--color-muted)" }}>{tier.description}</p>

                {typeof tier.verifiedSeatsRemaining === "number" ? (
                  <p style={{ margin: 0, fontSize: "0.84rem", fontWeight: 600, fontVariantNumeric: "tabular-nums slashed-zero" }}>
                    {tier.verifiedSeatsRemaining} live cohort seats remaining
                  </p>
                ) : null}

                <ul style={{ margin: 0, paddingLeft: 18, display: "grid", gap: 6, fontSize: "0.9rem" }}>
                  {tier.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                className={`gk-ps-btn ${tier.recommended ? "gk-ps-btn--primary" : ""}`}
                onClick={() => onSelectTier?.(tier, billing)}
              >
                Choose {tier.name}
              </button>
            </article>
          );
        })}
      </div>

      {verifiedReviewQuote ? (
        <blockquote style={{ margin: 0, padding: "14px 18px", borderRadius: 14, background: "var(--color-surface-alt)", hangingPunctuation: "first last" }}>
          <p style={{ margin: 0, fontSize: "0.94rem" }}>"{verifiedReviewQuote.quote}"</p>
          <footer style={{ marginTop: 6, fontSize: "0.82rem", color: "var(--color-muted)" }}>
            — {verifiedReviewQuote.author}
          </footer>
        </blockquote>
      ) : null}
    </section>
  );
}

/* 2. HeadStartOnboarding (Endowed Progress + Commitment + IKEA + Reciprocity + Identity + Curiosity) */
export function HeadStartOnboarding({
  identityGoals = ["Daily Runner", "Focused Writer", "Mindful Builder"],
  workspaceStyles = ["Compact", "Balanced", "Editorial"],
  reciprocityPreview = "Free sample weekly plan unlocked — inspect before saving your account.",
  onComplete,
}: {
  identityGoals?: string[];
  workspaceStyles?: string[];
  reciprocityPreview?: string;
  onComplete?: (result: { identity: string; workspaceStyle: string }) => void;
}) {
  const [identity, setIdentity] = useState<string>("");
  const [workspaceStyle, setWorkspaceStyle] = useState<string>(workspaceStyles[1] ?? "Balanced");
  const [saved, setSaved] = useState(false);

  // Endowed progress: Step 1 (Workspace ready) is honestly pre-completed
  const completedSteps = 1 + (identity ? 1 : 0) + (saved ? 1 : 0);
  const pct = Math.round((completedSteps / 3) * 100);

  return (
    <section className="gk-ps-scope gk-ps-card" aria-label="Workspace onboarding">
      <div style={{ display: "grid", gap: 8 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <strong>Set up your workspace</strong>
          <span style={{ fontSize: "0.84rem", color: "var(--color-muted)", fontVariantNumeric: "tabular-nums slashed-zero" }}>
            {completedSteps} of 3 complete ({pct}%)
          </span>
        </div>
        <div className="gk-ps-progress-track" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
          <div className="gk-ps-progress-fill" style={{ width: `${pct}%` }} />
        </div>
        <p style={{ margin: 0, fontSize: "0.86rem", color: "var(--color-muted)" }}>
          {reciprocityPreview}
        </p>
      </div>

      <div style={{ display: "grid", gap: 8 }}>
        <span style={{ fontSize: "0.88rem", fontWeight: 600 }}>1. Pick your identity focus (one small step)</span>
        <div className="gk-ps-chip-group" role="group" aria-label="Identity goal">
          {identityGoals.map((g) => (
            <button key={g} type="button" className="gk-ps-chip" aria-pressed={identity === g} onClick={() => setIdentity(g)}>
              {g}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: "grid", gap: 8 }}>
        <span style={{ fontSize: "0.88rem", fontWeight: 600 }}>2. Customize layout density</span>
        <div className="gk-ps-chip-group" role="group" aria-label="Layout density">
          {workspaceStyles.map((s) => (
            <button key={s} type="button" className="gk-ps-chip" aria-pressed={workspaceStyle === s} onClick={() => setWorkspaceStyle(s)}>
              {s}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
        <span style={{ fontSize: "0.86rem", color: "var(--color-muted)" }}>
          {identity ? `Next: unlock your tailored "${identity}" weekly rhythm.` : "Choose a focus to preview your weekly rhythm."}
        </span>
        <button
          type="button"
          className="gk-ps-btn gk-ps-btn--primary"
          disabled={!identity}
          onClick={() => {
            setSaved(true);
            onComplete?.({ identity, workspaceStyle });
          }}
        >
          {saved ? "Preferences saved" : "Continue"}
        </button>
      </div>
    </section>
  );
}

/* 3. EthicalRetentionHub (Non-punitive Streak + Freeze, Fresh Start, Opt-in Trigger, Care Meter, Status, Social Currency, Easy Export & Cancel) */
export function EthicalRetentionHub({
  streakDays,
  freezeDaysAvailable = 2,
  tierName = "Steady Builder",
  careLevel = 78,
  milestoneNote = "Unlocked a quiet craft tip for completing 5 focused sessions.",
  onExportData,
  onManageSubscription,
}: {
  streakDays: number;
  freezeDaysAvailable?: number;
  tierName?: string;
  careLevel?: number;
  milestoneNote?: string;
  onExportData?: () => void;
  onManageSubscription?: () => void;
}) {
  const [optInReminder, setOptInReminder] = useState(false);
  const [showInLeague, setShowInLeague] = useState(false);
  const [freezeUsed, setFreezeUsed] = useState(false);
  const [shared, setShared] = useState(false);
  const [freshReset, setFreshReset] = useState(false);

  return (
    <section className="gk-ps-scope gk-ps-grid" aria-label="Habit and progress overview">
      <article className="gk-ps-card">
        <div style={{ display: "grid", gap: 8 }}>
          <strong style={{ fontSize: "1.05rem" }}>Consistency & Fresh Start</strong>
          <p className="gk-ps-price">{freshReset ? "Day 1" : `${streakDays} days`}</p>
          <p style={{ margin: 0, fontSize: "0.86rem", color: "var(--color-muted)" }}>
            {freezeUsed
              ? "Rest day protected — your streak stays intact with zero penalty."
              : `${freezeDaysAvailable} grace rest days included so life never punishes your progress.`}
          </p>
          <p style={{ margin: 0, fontSize: "0.86rem", color: "var(--color-ink)" }}>{milestoneNote}</p>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          <button type="button" className="gk-ps-btn" onClick={() => setFreezeUsed((v) => !v)} aria-pressed={freezeUsed}>
            {freezeUsed ? "Rest day active" : "Use grace rest day"}
          </button>
          <button type="button" className="gk-ps-btn" onClick={() => setFreshReset(true)}>
            Start fresh week
          </button>
        </div>
      </article>

      <article className="gk-ps-card">
        <div style={{ display: "grid", gap: 10 }}>
          <strong style={{ fontSize: "1.05rem" }}>Care Meter & Tier</strong>
          <span style={{ fontSize: "0.88rem", color: "var(--color-muted)" }}>
            Current milestone: <strong>{tierName}</strong> · Studio garden vitality {careLevel}%
          </span>
          <div className="gk-ps-progress-track" aria-hidden="true">
            <div className="gk-ps-progress-fill" style={{ width: `${Math.min(100, Math.max(0, careLevel))}%` }} />
          </div>

          <label style={{ display: "flex", alignItems: "center", gap: 10, minHeight: 44, cursor: "pointer", fontSize: "0.88rem" }}>
            <input
              type="checkbox"
              checked={optInReminder}
              onChange={(e) => setOptInReminder(e.target.checked)}
            />
            Send optional morning reminder (strictly opt-in)
          </label>

          <label style={{ display: "flex", alignItems: "center", gap: 10, minHeight: 44, cursor: "pointer", fontSize: "0.88rem" }}>
            <input
              type="checkbox"
              checked={showInLeague}
              onChange={(e) => setShowInLeague(e.target.checked)}
            />
            Join optional weekly cohort league (private by default)
          </label>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          <button
            type="button"
            className="gk-ps-btn gk-ps-btn--primary"
            onClick={() => {
              setShared(true);
              window.setTimeout(() => setShared(false), 1800);
            }}
          >
            {shared ? "Summary copied" : "Share milestone card"}
          </button>
          <button type="button" className="gk-ps-btn" onClick={onExportData}>
            Export my data
          </button>
          <button type="button" className="gk-ps-btn" onClick={onManageSubscription}>
            Pause or cancel
          </button>
        </div>
      </article>
    </section>
  );
}
