"use client";

import React, { useId, useState } from "react";
import { PremiumButton } from "../buttons/GokulrajButtons";
import { HeroCopyStack } from "./HeroCopyStack";
import type { HeroBaseProps } from "./types";
import "./heroes.css";

export interface FormLedLeadProps extends Omit<HeroBaseProps, "primaryCta"> {
  /** Exactly 3 objection-handling bullets, ordered most-common objection first (Section 43.2.5). */
  objectionBullets: [string, string, string];
  /** Concrete submit button copy (never generic "Submit"). */
  submitLabel?: string;
  /** Label shown while submitting (disables double-submit). */
  submittingLabel?: string;
  /** Include company/role qualification field when higher lead filtering is needed. */
  includeCompanyField?: boolean;
  /** Quiet reassurance note beneath the submit button. */
  reassurance?: string;
  /** Async or sync form submission callback. */
  onSubmitLead?: (payload: { email: string; company?: string }) => Promise<void> | void;
}

/**
 * FormLedLead — Lead-generation hero with an above-the-fold accessible <form>,
 * >=16px inputs (zero iOS zoom), blur/submit validation, submitting state, and
 * exactly 3 ordered objection bullets.
 */
export function FormLedLead({
  headline,
  subhead,
  metaLabel,
  proofLine,
  aboveFold,
  objectionBullets,
  submitLabel = "Book a 15-minute audit",
  submittingLabel = "Booking slot…",
  includeCompanyField = false,
  reassurance = "Direct calendar link sent within 2 minutes · No cold-call sequences",
  onSubmitLead,
  className = "",
  style,
}: FormLedLeadProps) {
  const emailId = useId();
  const companyId = useId();
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [touched, setTouched] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const validateEmail = (value: string) => {
    const trimmed = value.trim();
    if (!trimmed) return "Enter your work email so we can send the booking link.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      return "Check the email address format (e.g. name@company.com).";
    }
    return null;
  };

  const handleBlur = () => {
    setTouched(true);
    setError(validateEmail(email));
  };

  const handleChange = (next: string) => {
    setEmail(next);
    if (touched && error) {
      setError(validateEmail(next));
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setTouched(true);
    const nextErr = validateEmail(email);
    setError(nextErr);
    if (nextErr) return;

    setSubmitting(true);
    setStatusMessage(null);
    try {
      await onSubmitLead?.({
        email: email.trim(),
        company: includeCompanyField ? company.trim() : undefined,
      });
      setStatusMessage(`Request received for ${email.trim()}. Check your inbox for available times.`);
      setEmail("");
      setCompany("");
      setTouched(false);
    } catch {
      setStatusMessage("We could not submit right now. Please retry in a moment.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className={`gk-hero gk-hero--form-lead ${className}`.trim()} style={style} aria-label={headline}>
      <div className="gk-hero-inner">
        <div className="gk-hero-form-grid">
          <HeroCopyStack
            headline={headline}
            headlineVariant="compact"
            subhead={subhead}
            metaLabel={metaLabel}
            proofLine={proofLine}
            aboveFold={aboveFold}
          >
            <ul className="gk-hero-objections" aria-label="Key assurances">
              {objectionBullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </HeroCopyStack>

          <form className="gk-hero-form-card" onSubmit={handleSubmit} noValidate>
            <div className="gk-hero-field">
              <label htmlFor={emailId}>Work email</label>
              <input
                id={emailId}
                type="email"
                inputMode="email"
                autoComplete="email"
                className="gk-hero-input"
                value={email}
                onChange={(e) => handleChange(e.target.value)}
                onBlur={handleBlur}
                aria-invalid={Boolean(error) || undefined}
                aria-describedby={error ? `${emailId}-err` : undefined}
                placeholder="you@company.com"
                required
              />
              {error ? (
                <p id={`${emailId}-err`} className="gk-hero-field-error" role="alert">
                  {error}
                </p>
              ) : null}
            </div>

            {includeCompanyField ? (
              <div className="gk-hero-field">
                <label htmlFor={companyId}>Team or store URL (optional)</label>
                <input
                  id={companyId}
                  type="text"
                  className="gk-hero-input"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="atelier09.in"
                />
              </div>
            ) : null}

            <PremiumButton
              variant="arrow-reveal"
              type="submit"
              loading={submitting}
              disabled={submitting}
              className="gk-hero-primary-btn"
            >
              {submitting ? submittingLabel : submitLabel}
            </PremiumButton>

            {reassurance ? <p className="gk-hero-reassurance">{reassurance}</p> : null}

            {statusMessage ? (
              <p className="gk-hero-form-status" role="status" aria-live="polite">
                {statusMessage}
              </p>
            ) : null}
          </form>
        </div>
      </div>
    </section>
  );
}
