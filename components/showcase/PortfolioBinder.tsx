"use client";
/** Gokulraj Templates — 3. PortfolioBinder (book cover + side tabs) */
import React, { useState } from "react";
import type { ShowcaseCardItem } from "./FloatingCardGallery";
import "./showcase.css";

export interface PortfolioBinderProps {
  title: string;
  projects: ShowcaseCardItem[];
  className?: string;
}

export function PortfolioBinder({ title, projects, className = "" }: PortfolioBinderProps) {
  const [open, setOpen] = useState(false);
  const [idx, setIdx] = useState(0);
  const current = projects[idx] ?? projects[0];

  return (
    <div className={`gk-sc-scope gk-sc-pb-wrap ${className}`.trim()}>
      <div className="gk-sc-pb-book" data-open={open ? "true" : "false"}>
        <div className="gk-sc-pb-cover">
          <span style={{ fontSize: "0.72rem", letterSpacing: "0.1em", textTransform: "uppercase", opacity: 0.7 }}>Case Binder</span>
          <h3 style={{ margin: 0, fontSize: "clamp(1.6rem, 3vw, 2.2rem)", letterSpacing: "-0.03em" }}>{title}</h3>
          <button type="button" onClick={() => setOpen(true)} style={{ minHeight: 44, padding: "0 1rem", borderRadius: 999, border: "1px solid rgba(255,255,255,.35)", background: "transparent", color: "inherit", font: "inherit", cursor: "pointer", alignSelf: "flex-start" }}>
            Open Binder →
          </button>
        </div>

        <div className="gk-sc-pb-page">
          {current ? (
            <>
              <div>
                <small style={{ color: "var(--gk-sc-muted)", fontFamily: "ui-monospace, monospace" }}>Case {String(idx + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</small>
                <h3 style={{ margin: "0.35rem 0", fontSize: "1.45rem", letterSpacing: "-0.025em" }}>{current.title}</h3>
                {current.subtitle ? <p style={{ margin: 0, color: "var(--gk-sc-muted)" }}>{current.subtitle}</p> : null}
              </div>
              <div style={{ display: "flex", gap: "0.5rem" }}>
                <button type="button" onClick={() => setOpen(false)} style={{ minHeight: 44, padding: "0 0.9rem", borderRadius: 999, border: "1px solid var(--gk-sc-border)", background: "var(--gk-sc-bg)", font: "inherit", cursor: "pointer" }}>Close Cover</button>
                <button type="button" onClick={() => setIdx((idx + 1) % projects.length)} style={{ minHeight: 44, padding: "0 0.9rem", borderRadius: 999, border: 0, background: "var(--gk-sc-fg)", color: "var(--gk-sc-fg-inv)", font: "inherit", cursor: "pointer" }}>Next Page →</button>
              </div>
            </>
          ) : null}
        </div>

        <div className="gk-sc-pb-tabs" role="tablist" aria-label="Case study tabs">
          {projects.map((p, i) => (
            <button key={p.id} type="button" role="tab" aria-selected={open && i === idx} className="gk-sc-pb-tab" onClick={() => { setOpen(true); setIdx(i); }}>
              {String(i + 1).padStart(2, "0")}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
