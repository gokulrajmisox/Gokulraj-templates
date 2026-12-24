"use client";

/**
 * Gokulraj Templates — Premium Button Collection
 *
 * All 18 button variants with full hover, active, focus-visible, disabled, and loading states:
 *   magnetic, liquid, gooey, animated-border, gradient-border, text-swap,
 *   arrow-reveal, icon-transition, particle-burst, circular, morphing, split,
 *   toggle, loading, tactile-3d, elastic, cursor-follow, svg-animated
 *
 * Origin: Original MIT implementation
 * Source cross-references:
 *   - React Bits (https://reactbits.dev/ — Magnet, StarBorder, ElectricBorder)
 *   - Animate UI (https://animate-ui.com/ — Button states)
 *   - 21st.dev (https://21st.dev/ — Button patterns)
 *   - shadcn/ui (https://ui.shadcn.com/ — accessible button primitives)
 */

import React, { useCallback, useRef, useState } from "react";
import "./buttons.css";

export type ButtonVariant =
  | "magnetic"
  | "liquid"
  | "gooey"
  | "animated-border"
  | "gradient-border"
  | "text-swap"
  | "arrow-reveal"
  | "icon-transition"
  | "particle-burst"
  | "circular"
  | "morphing"
  | "toggle"
  | "loading"
  | "tactile-3d"
  | "elastic"
  | "cursor-follow"
  | "svg-animated";

export interface PremiumButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  outline?: boolean;
  loading?: boolean;
  swapLabel?: string;
  icon?: React.ReactNode;
  activeIcon?: React.ReactNode;
  pressed?: boolean;
  onPressedChange?: (next: boolean) => void;
  accentColor?: string;
}

const VARIANT_CLASS: Record<ButtonVariant, string> = {
  magnetic: "gk-btn--magnetic",
  liquid: "gk-btn--liquid",
  gooey: "gk-btn--gooey",
  "animated-border": "gk-btn--animated-border",
  "gradient-border": "gk-btn--gradient-border",
  "text-swap": "gk-btn--text-swap",
  "arrow-reveal": "gk-btn--arrow-reveal",
  "icon-transition": "gk-btn--icon-transition",
  "particle-burst": "gk-btn--particle-burst",
  circular: "gk-btn--circular",
  morphing: "gk-btn--morphing",
  toggle: "gk-btn--toggle",
  loading: "gk-btn--loading",
  "tactile-3d": "gk-btn--tactile",
  elastic: "gk-btn--elastic",
  "cursor-follow": "gk-btn--cursor-follow",
  "svg-animated": "gk-btn--svg-animated",
};

function emitBurst(x: number, y: number, accent: string) {
  if (typeof window === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const count = 10;
  for (let i = 0; i < count; i++) {
    const el = document.createElement("span");
    el.className = "gk-burst-dot";
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
    const dist = 28 + Math.random() * 26;
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.style.setProperty("--bx", `${Math.cos(angle) * dist}px`);
    el.style.setProperty("--by", `${Math.sin(angle) * dist}px`);
    el.style.setProperty("--gk-accent", accent);
    document.body.appendChild(el);
    window.setTimeout(() => el.remove(), 540);
  }
}

export function PremiumButton({
  variant = "arrow-reveal",
  outline = false,
  loading = false,
  swapLabel,
  icon,
  activeIcon,
  pressed,
  onPressedChange,
  accentColor = "#c84b31",
  children,
  className = "",
  disabled,
  style,
  onPointerMove,
  onPointerLeave,
  onClick,
  ...rest
}: PremiumButtonProps) {
  const ref = useRef<HTMLButtonElement | null>(null);
  const [internalPressed, setInternalPressed] = useState(false);
  const isPressed = pressed ?? internalPressed;
  const isDisabled = Boolean(disabled || loading);

  const handleMove = useCallback(
    (e: React.PointerEvent<HTMLButtonElement>) => {
      onPointerMove?.(e);
      if (isDisabled || !ref.current) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const rect = ref.current.getBoundingClientRect();
      if (variant === "magnetic") {
        const dx = Math.max(-8, Math.min(8, (e.clientX - (rect.left + rect.width / 2)) * 0.24));
        const dy = Math.max(-8, Math.min(8, (e.clientY - (rect.top + rect.height / 2)) * 0.24));
        ref.current.style.setProperty("--gk-mx", `${dx.toFixed(2)}px`);
        ref.current.style.setProperty("--gk-my", `${dy.toFixed(2)}px`);
      }
      if (variant === "cursor-follow") {
        ref.current.style.setProperty("--gk-px-rel", `${e.clientX - rect.left}px`);
        ref.current.style.setProperty("--gk-py-rel", `${e.clientY - rect.top}px`);
      }
    },
    [isDisabled, onPointerMove, variant]
  );

  const handleLeave = useCallback(
    (e: React.PointerEvent<HTMLButtonElement>) => {
      onPointerLeave?.(e);
      if (!ref.current) return;
      ref.current.style.setProperty("--gk-mx", "0px");
      ref.current.style.setProperty("--gk-my", "0px");
    },
    [onPointerLeave]
  );

  const handleClick = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      if (isDisabled) return;
      if (variant === "particle-burst") {
        emitBurst(e.clientX, e.clientY, accentColor);
      }
      if (variant === "toggle") {
        const next = !isPressed;
        if (pressed === undefined) setInternalPressed(next);
        onPressedChange?.(next);
      }
      onClick?.(e);
    },
    [isDisabled, variant, accentColor, isPressed, pressed, onPressedChange, onClick]
  );

  const classes = [
    "gk-btn",
    VARIANT_CLASS[variant],
    outline ? "gk-btn--outline" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      ref={ref}
      type={rest.type || "button"}
      className={classes}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      aria-pressed={variant === "toggle" ? isPressed : undefined}
      style={{ ["--gk-accent" as string]: accentColor, ...style }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      onClick={handleClick}
      {...rest}
    >
      {variant === "gooey" && <span className="gk-gooey-blob" aria-hidden="true" />}

      {loading && <span className="gk-spinner" aria-hidden="true" />}

      {!loading && variant === "icon-transition" && (
        <span aria-hidden="true" style={{ display: "inline-flex", transition: "transform 220ms ease" }}>
          {isPressed && activeIcon ? activeIcon : icon}
        </span>
      )}

      {variant === "text-swap" ? (
        <span className="gk-swap-window">
          <span className="gk-swap-a">{children}</span>
          <span className="gk-swap-b" aria-hidden="true">
            {swapLabel || children}
          </span>
        </span>
      ) : (
        <span>{children}</span>
      )}

      {variant === "arrow-reveal" && (
        <span className="gk-arrow" aria-hidden="true">
          →
        </span>
      )}

      {variant === "svg-animated" && (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <path className="gk-svg-stroke" d="M2 13h12" stroke={accentColor} strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      )}
    </button>
  );
}

export interface SplitButtonProps {
  label: string;
  onPrimaryClick?: () => void;
  onMenuClick?: () => void;
  menuLabel?: string;
  disabled?: boolean;
  loading?: boolean;
}

export function SplitButton({
  label,
  onPrimaryClick,
  onMenuClick,
  menuLabel = "More options",
  disabled = false,
  loading = false,
}: SplitButtonProps) {
  return (
    <div className="gk-split-btn" role="group" aria-label={label}>
      <PremiumButton variant="arrow-reveal" onClick={onPrimaryClick} disabled={disabled} loading={loading}>
        {label}
      </PremiumButton>
      <button
        type="button"
        className="gk-btn gk-split-trigger"
        onClick={onMenuClick}
        disabled={disabled || loading}
        aria-label={menuLabel}
      >
        ▾
      </button>
    </div>
  );
}
