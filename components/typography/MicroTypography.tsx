"use client";

import React from "react";
import { MODULAR_TYPE_SCALE } from "./types";
import "./typography.css";

export interface ReservedBoldTabProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  active?: boolean;
}

/**
 * ReservedBoldTab — Prevents horizontal layout jitter when active nav/tab text
 * switches from weight 400 to 700 by reserving bold width via ::after attr(data-text).
 */
export function ReservedBoldTab({
  label,
  active = false,
  className = "",
  ...rest
}: ReservedBoldTabProps) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      data-text={label}
      className={`gk-reserved-tab ${className}`.trim()}
      {...rest}
    >
      {label}
    </button>
  );
}

export interface TrimmedLabelProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * TrimmedLabel — Optical cap-height pill/badge using Baseline 2026
 * @supports (text-box: trim-both cap alphabetic) progressive enhancement.
 * For headings, buttons, and badges ONLY — never long-form paragraphs.
 */
export function TrimmedLabel({ children, className = "" }: TrimmedLabelProps) {
  return <span className={`gk-trimmed-label ${className}`.trim()}>{children}</span>;
}

export interface OffsetLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  children: React.ReactNode;
}

/** OffsetLink — Inline text link with 0.2em underline offset clearing descenders. */
export function OffsetLink({ children, className = "", ...rest }: OffsetLinkProps) {
  return (
    <a className={`gk-offset-link ${className}`.trim()} {...rest}>
      {children}
    </a>
  );
}

export interface SmallCapsAcronymProps {
  acronym: string;
  title?: string;
}

/** SmallCapsAcronym — Short acronym styled via MDN-verified font-variant-caps: all-small-caps. */
export function SmallCapsAcronym({ acronym, title }: SmallCapsAcronymProps) {
  return (
    <abbr className="gk-acronym" title={title}>
      {acronym}
    </abbr>
  );
}

export interface MiddleTruncateProps {
  /** Full string such as a filename or order hash. */
  value: string;
  /** Number of trailing characters to preserve (e.g., 8 keeps ".pdf" + end). */
  tailChars?: number;
  className?: string;
}

/**
 * MiddleTruncate — Preserves both leading context and trailing extension/suffix
 * (e.g., "atelier-spring-lookbook-2027.pdf" -> "atelier-spring-…2027.pdf").
 */
export function MiddleTruncate({ value, tailChars = 8, className = "" }: MiddleTruncateProps) {
  if (value.length <= tailChars + 4) {
    return (
      <span className={`gk-mid-truncate ${className}`.trim()} title={value}>
        {value}
      </span>
    );
  }
  const start = value.slice(0, value.length - tailChars);
  const end = value.slice(value.length - tailChars);
  return (
    <span className={`gk-mid-truncate ${className}`.trim()} title={value} aria-label={value}>
      <span className="gk-mid-truncate-start" aria-hidden="true">{start}</span>
      <span className="gk-mid-truncate-end" aria-hidden="true">{end}</span>
    </span>
  );
}

export interface ClampedCardTitleProps {
  children: React.ReactNode;
  lines?: 1 | 2 | 3;
  as?: "h2" | "h3" | "h4";
  title?: string;
  className?: string;
}

/** ClampedCardTitle — Multi-line -webkit-line-clamp card heading keeping grid rhythm clean. */
export function ClampedCardTitle({
  children,
  lines = 2,
  as: Tag = "h3",
  title,
  className = "",
}: ClampedCardTitleProps) {
  return (
    <Tag
      className={`gk-clamped-title ${className}`.trim()}
      title={title}
      style={{ ["--gk-clamp-lines" as string]: lines }}
    >
      {children}
    </Tag>
  );
}

export interface HyphenatedProseProps {
  lang?: string;
  children: React.ReactNode;
  className?: string;
}

/** HyphenatedProse — Controlled hyphens: auto paired with explicit lang & 60-66ch measure. */
export function HyphenatedProse({ lang = "en", children, className = "" }: HyphenatedProseProps) {
  return (
    <div lang={lang} className={`gk-type-scope gk-hyphen-prose ${className}`.trim()}>
      {children}
    </div>
  );
}

/** FluidTypeScale — Reference showcase of the 6-step fluid clamp() modular ladder. */
export function FluidTypeScale({ className = "" }: { className?: string }) {
  return (
    <div className={`gk-type-scope gk-pairing-card ${className}`.trim()}>
      <p className="gk-type-eyebrow">Modular 6-Step Fluid Scale (≤ 3–4 per view)</p>
      <dl style={{ margin: 0, display: "grid", gap: "0.75rem" }}>
        {MODULAR_TYPE_SCALE.map((token) => (
          <div
            key={token.step}
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "baseline",
              justifyContent: "space-between",
              gap: "0.5rem 1rem",
              paddingBottom: "0.65rem",
              borderBottom: "1px solid var(--gk-type-line)",
            }}
          >
            <dt
              style={{
                fontFamily: token.step === "body" || token.step === "lead" ? "var(--gk-type-body)" : "var(--gk-type-display)",
                fontSize: token.clampValue,
                lineHeight: token.lineHeight,
                letterSpacing: token.tracking,
                fontWeight: token.step === "body" ? 400 : 600,
              }}
            >
              {token.step.toUpperCase()} — {token.pxReference}
            </dt>
            <dd style={{ margin: 0, fontFamily: "var(--gk-type-mono)", fontSize: "0.76rem", color: "var(--gk-ink-2)" }}>
              lh {token.lineHeight} · track {token.tracking}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
