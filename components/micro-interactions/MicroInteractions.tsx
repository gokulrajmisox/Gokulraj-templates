"use client";

/**
 * Gokulraj Templates — Micro-interactions Collection
 *
 * Implements reusable tactile micro-interactions:
 *   LikeBurst, ToggleSwitch, CheckboxStrike, RippleSurface, TextScramble,
 *   SplitTextReveal, ScrollReveal, StaggerGroup, ProgressIndicator,
 *   CustomTooltip, MorphIconToggle, ImageDisplacement, DragDropZone
 *
 * Origin: Original MIT implementation
 * Cross-reference: frontend-craft-director/examples/interaction-patterns & drag-and-drop
 */

import React, { useCallback, useEffect, useRef, useState } from "react";
import "./micro.css";

export function ToggleSwitch({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      className="gk-toggle"
      onClick={() => onChange(!checked)}
    >
      <span className="gk-toggle__thumb" aria-hidden="true" />
    </button>
  );
}

export function CheckboxStrike({
  label,
  defaultChecked = false,
  onChange,
}: {
  label: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}) {
  const [checked, setChecked] = useState(defaultChecked);
  return (
    <label className="gk-check-strike">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => {
          setChecked(e.target.checked);
          onChange?.(e.target.checked);
        }}
      />
      <span className="gk-check-strike__label">{label}</span>
    </label>
  );
}

export function LikeBurst({
  initialCount = 0,
  initialLiked = false,
  label = "Like",
}: {
  initialCount?: number;
  initialLiked?: boolean;
  label?: string;
}) {
  const [liked, setLiked] = useState(initialLiked);
  const [count, setCount] = useState(initialCount);
  return (
    <button
      type="button"
      aria-pressed={liked}
      aria-label={label}
      onClick={() => {
        const next = !liked;
        setLiked(next);
        setCount((c) => (next ? c + 1 : Math.max(0, c - 1)));
      }}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "0.45rem",
        padding: "0.45rem 0.85rem",
        borderRadius: 9999,
        border: "1px solid rgba(20,20,19,0.18)",
        background: liked ? "#c84b31" : "transparent",
        color: liked ? "#fff" : "#141413",
        cursor: "pointer",
        fontVariantNumeric: "tabular-nums",
        transition: "transform 180ms cubic-bezier(0.34,1.56,0.64,1), background 180ms ease",
        transform: liked ? "scale(1.04)" : "scale(1)",
      }}
    >
      <span aria-hidden="true">{liked ? "♥" : "♡"}</span>
      <span>{count}</span>
    </button>
  );
}

export function RippleSurface({
  children,
  className = "",
  onClick,
}: {
  children: React.ReactNode;
  className?: string;
  onClick?: React.MouseEventHandler<HTMLDivElement>;
}) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const handle = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      onClick?.(e);
      const host = hostRef.current;
      if (!host || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const r = host.getBoundingClientRect();
      const size = Math.max(r.width, r.height);
      const dot = document.createElement("span");
      dot.className = "gk-ripple";
      dot.style.width = `${size}px`;
      dot.style.height = `${size}px`;
      dot.style.left = `${e.clientX - r.left - size / 2}px`;
      dot.style.top = `${e.clientY - r.top - size / 2}px`;
      host.appendChild(dot);
      window.setTimeout(() => dot.remove(), 540);
    },
    [onClick]
  );

  return (
    <div ref={hostRef} className={`gk-ripple-host ${className}`.trim()} onClick={handle}>
      {children}
    </div>
  );
}

export function TextScramble({ text, className = "" }: { text: string; className?: string }) {
  const [display, setDisplay] = useState(text);
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789";

  const run = useCallback(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const total = Math.max(12, text.length * 2);
    const id = window.setInterval(() => {
      frame++;
      const progress = frame / total;
      setDisplay(
        text
          .split("")
          .map((ch, idx) => {
            if (ch === " ") return " ";
            if (idx / Math.max(1, text.length) < progress) return ch;
            return chars[(frame + idx * 7) % chars.length];
          })
          .join("")
      );
      if (frame >= total) {
        window.clearInterval(id);
        setDisplay(text);
      }
    }, 28);
  }, [text]);

  return (
    <span className={className} onPointerEnter={run} onFocus={run} style={{ fontVariantNumeric: "tabular-nums" }}>
      {display}
    </span>
  );
}

export function SplitTextReveal({ text, className = "" }: { text: string; className?: string }) {
  return (
    <span className={className} aria-label={text}>
      {text.split(" ").map((word, i) => (
        <span
          key={`${word}-${i}`}
          aria-hidden="true"
          style={{
            display: "inline-block",
            marginRight: "0.28em",
            transitionDelay: `${i * 45}ms`,
          }}
        >
          {word}
        </span>
      ))}
    </span>
  );
}

export function ScrollReveal({
  children,
  delayMs = 0,
  className = "",
}: {
  children: React.ReactNode;
  delayMs?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.14 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`gk-reveal ${className}`.trim()}
      data-visible={visible}
      style={{ transitionDelay: `${delayMs}ms` }}
    >
      {children}
    </div>
  );
}

export function StaggerGroup({ children, stepMs = 60 }: { children: React.ReactNode[]; stepMs?: number }) {
  return (
    <>
      {React.Children.map(children, (child, idx) => (
        <ScrollReveal delayMs={idx * stepMs}>{child}</ScrollReveal>
      ))}
    </>
  );
}

export function ProgressIndicator({ value, max = 100, label }: { value: number; max?: number; label?: string }) {
  const pct = Math.max(0, Math.min(1, value / Math.max(1, max)));
  return (
    <div role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={max} aria-label={label}>
      <div className="gk-progress-track">
        <div className="gk-progress-fill" style={{ transform: `scaleX(${pct})` }} />
      </div>
    </div>
  );
}

export function CustomTooltip({ tip, children }: { tip: string; children: React.ReactNode }) {
  return (
    <span className="gk-tooltip-wrap">
      {children}
      <span className="gk-tooltip-bubble" role="tooltip">
        {tip}
      </span>
    </span>
  );
}

export function MorphIconToggle({
  open,
  onToggle,
  label = "Toggle menu",
}: {
  open: boolean;
  onToggle: () => void;
  label?: string;
}) {
  return (
    <button
      type="button"
      aria-expanded={open}
      aria-label={label}
      onClick={onToggle}
      style={{ background: "transparent", border: "1px solid rgba(20,20,19,0.2)", borderRadius: 8, width: 38, height: 38, display: "inline-flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}
    >
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
        <line x1="3" y1={open ? 9 : 5} x2="15" y2={open ? 9 : 5} style={{ transformOrigin: "9px 9px", transform: open ? "rotate(45deg)" : "none", transition: "transform 220ms ease" }} />
        <line x1="3" y1="9" x2="15" y2="9" style={{ opacity: open ? 0 : 1, transition: "opacity 160ms ease" }} />
        <line x1="3" y1={open ? 9 : 13} x2="15" y2={open ? 9 : 13} style={{ transformOrigin: "9px 9px", transform: open ? "rotate(-45deg)" : "none", transition: "transform 220ms ease" }} />
      </svg>
    </button>
  );
}

export function ImageDisplacement({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`gk-img-displace ${className}`.trim()}>
      <img src={src} alt={alt} loading="lazy" decoding="async" />
    </div>
  );
}

export function DragDropZone({
  onFiles,
  label = "Drop files here or click to select",
}: {
  onFiles: (files: File[]) => void;
  label?: string;
}) {
  const [over, setOver] = useState(false);
  return (
    <label
      onDragOver={(e) => {
        e.preventDefault();
        setOver(true);
      }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => {
        e.preventDefault();
        setOver(false);
        onFiles(Array.from(e.dataTransfer.files));
      }}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "1.5rem",
        borderRadius: 12,
        border: `1.5px dashed ${over ? "#c84b31" : "rgba(20,20,19,0.25)"}`,
        background: over ? "rgba(200,75,49,0.06)" : "transparent",
        cursor: "pointer",
        transition: "border-color 180ms ease, background 180ms ease",
      }}
    >
      <input
        type="file"
        multiple
        style={{ display: "none" }}
        onChange={(e) => onFiles(Array.from(e.target.files || []))}
      />
      <span>{label}</span>
    </label>
  );
}
