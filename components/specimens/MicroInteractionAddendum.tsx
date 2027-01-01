"use client";

/**
 * Gokulraj Templates — Micro-Interactions & Inbox Addendum (`components/specimens/`)
 *
 * 1. CopyMorphButton         — icon→check, label→Copied, width fits with zero layout jump (<300ms)
 * 2. FloatField              — floating label 20px→14px (never vanishes), underline grows from center,
 *                              positive inline validation live, error on blur/submit w/ decaying shake
 * 3. DrawFillWakeStepper     — check draws → connector fills (~400ms) → next step wakes (sequenced)
 * 4. MapPinDrop              — 200ms drop w/ 2 bounces + ripple (map contexts ONLY; reduced-motion fade+ring)
 * 5. FlyIntoBinDelete        — ~400ms fly-to-bin + FLIP-like collapse + Undo for reversible delete
 * 6. FollowReturnPhotoViewer — 1:1 pointer drag with spring return + Escape/button close
 * 7. InboxActionSuite        — folder-swallows-file w/ count increment, undo-in-row, star counter,
 *                              pin-to-top, label morph in place, recipients "+N" collapse, download chain
 */

import React, { useId, useState } from "react";
import "./specimens.css";

/** 1. CopyMorphButton */
export function CopyMorphButton({
  valueToCopy,
  label = "Copy",
  copiedLabel = "Copied",
}: {
  valueToCopy: string;
  label?: string;
  copiedLabel?: string;
}) {
  const [copied, setCopied] = useState(false);

  const onCopy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(valueToCopy).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <button
      type="button"
      className="gk-sp-scope gk-sp-btn gk-sp-btn--primary"
      onClick={onCopy}
      aria-live="polite"
      style={{ minWidth: 112, transition: "width 220ms cubic-bezier(0.22,1,0.36,1), background-color 180ms ease-out" }}
    >
      <span aria-hidden="true">{copied ? "✓" : "⧉"}</span>
      <span>{copied ? copiedLabel : label}</span>
    </button>
  );
}

/** 2. FloatField (20px → 14px floating label, center-growing underline, live positive / blur error + decaying shake) */
export function FloatField({
  label,
  type = "email",
  validate,
}: {
  label: string;
  type?: string;
  validate?: (val: string) => string | null;
}) {
  const id = useId();
  const [value, setValue] = useState("");
  const [focused, setFocused] = useState(false);
  const [touched, setTouched] = useState(false);
  const [shakeKey, setShakeKey] = useState(0);

  const defaultCheck = (v: string) =>
    type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
      ? "Enter a valid email address (for example name@domain.com)."
      : null;

  const check = validate ?? defaultCheck;
  const rawError = value.trim() ? check(value.trim()) : "This field is required.";
  const showError = touched && Boolean(rawError);
  const showValid = Boolean(value.trim()) && !rawError;
  const floated = focused || value.length > 0;

  return (
    <div className="gk-sp-scope" style={{ display: "grid", gap: 6, maxWidth: 360 }}>
      <div
        key={shakeKey}
        style={{
          position: "relative",
          paddingTop: 18,
          borderBottom: `1.5px solid ${showError ? "var(--gk-sp-danger)" : "var(--gk-sp-line)"}`,
          animation: showError && shakeKey > 0 ? "gk-sp-decay-shake 280ms ease-out" : undefined,
        }}
      >
        <label
          htmlFor={id}
          style={{
            position: "absolute",
            left: 0,
            top: floated ? 0 : 20,
            fontSize: floated ? "14px" : "20px",
            color: showError ? "var(--gk-sp-danger)" : "var(--gk-sp-muted)",
            pointerEvents: "none",
            transition: "top 180ms ease-out, font-size 180ms ease-out, color 160ms ease-out",
          }}
        >
          {label}
        </label>
        <input
          id={id}
          type={type}
          value={value}
          aria-invalid={showError}
          onFocus={() => setFocused(true)}
          onBlur={() => {
            setFocused(false);
            setTouched(true);
            if (check(value.trim()) || !value.trim()) setShakeKey((k) => k + 1);
          }}
          onChange={(e) => setValue(e.target.value)}
          style={{
            width: "100%",
            minHeight: 40,
            border: 0,
            background: "transparent",
            color: "var(--gk-sp-ink)",
            font: "inherit",
            fontSize: "1rem",
            padding: "4px 0",
          }}
        />
        <span
          aria-hidden="true"
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: -1.5,
            height: 2,
            background: showError ? "var(--gk-sp-danger)" : "var(--gk-sp-accent)",
            transform: focused ? "scaleX(1)" : "scaleX(0)",
            transformOrigin: "center",
            transition: "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        />
      </div>
      {showError ? (
        <span role="alert" style={{ fontSize: "0.84rem", color: "var(--gk-sp-danger)" }}>
          ! {rawError}
        </span>
      ) : showValid ? (
        <span role="status" style={{ fontSize: "0.84rem", color: "#157347" }}>
          ✓ Looks good
        </span>
      ) : null}
      <style>{`
        @keyframes gk-sp-decay-shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-6px); }
          50% { transform: translateX(4px); }
          75% { transform: translateX(-2px); }
        }
      `}</style>
    </div>
  );
}

/** 3. DrawFillWakeStepper (check draws → connector fills ~400ms → next step wakes) */
export function DrawFillWakeStepper({
  steps,
  completedCount,
}: {
  steps: string[];
  completedCount: number;
}) {
  return (
    <ol
      className="gk-sp-scope"
      style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}
      aria-label="Progress steps"
    >
      {steps.map((label, idx) => {
        const done = idx < completedCount;
        const active = idx === completedCount;
        return (
          <li key={label} style={{ display: "inline-flex", alignItems: "center", gap: 8 }} aria-current={active ? "step" : undefined}>
            <span
              style={{
                width: 32,
                height: 32,
                borderRadius: 9999,
                display: "grid",
                placeItems: "center",
                fontWeight: 700,
                fontSize: "0.84rem",
                background: done ? "#157347" : active ? "var(--gk-sp-accent)" : "var(--gk-sp-surface)",
                color: done || active ? "#ffffff" : "var(--gk-sp-muted)",
                transition: "background-color 240ms ease-out 360ms, transform 220ms ease-out 360ms",
                transform: active ? "scale(1.06)" : "scale(1)",
              }}
            >
              {done ? "✓" : idx + 1}
            </span>
            <span style={{ fontSize: "0.88rem", fontWeight: active ? 700 : 500 }}>{label}</span>
            {idx < steps.length - 1 ? (
              <span
                aria-hidden="true"
                style={{ width: 36, height: 3, borderRadius: 9999, background: "var(--gk-sp-surface)", overflow: "hidden", display: "inline-block" }}
              >
                <span
                  style={{
                    display: "block",
                    width: "100%",
                    height: "100%",
                    background: "#157347",
                    transformOrigin: "left",
                    transform: done ? "scaleX(1)" : "scaleX(0)",
                    transition: "transform 380ms cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                />
              </span>
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}

/** 4. MapPinDrop (200ms drop + 2 bounces + ripple; map contexts only) */
export function MapPinDrop({ label = "Selected location", active = true }: { label?: string; active?: boolean }) {
  return (
    <span
      className="gk-sp-scope"
      role="img"
      aria-label={label}
      style={{ position: "relative", display: "inline-grid", placeItems: "center", width: 44, height: 44 }}
    >
      {active ? (
        <span
          aria-hidden="true"
          style={{
            position: "absolute",
            bottom: 4,
            width: 18,
            height: 8,
            borderRadius: 9999,
            border: "2px solid var(--gk-sp-accent)",
            opacity: 0.45,
          }}
        />
      ) : null}
      <svg
        width="26"
        height="32"
        viewBox="0 0 26 32"
        aria-hidden="true"
        style={{
          animation: active ? "gk-sp-pin-drop 380ms cubic-bezier(0.22, 1, 0.36, 1) both" : undefined,
        }}
      >
        <path d="M13 1 C6.4 1 1 6.4 1 13 C1 21 13 31 13 31 C13 31 25 21 25 13 C25 6.4 19.6 1 13 1 Z" fill="var(--gk-sp-accent, #1f5eff)" />
        <circle cx="13" cy="12" r="4.5" fill="#ffffff" />
      </svg>
      <style>{`
        @keyframes gk-sp-pin-drop {
          0%   { opacity: 0; transform: translateY(-20px); }
          52%  { opacity: 1; transform: translateY(0); }
          72%  { transform: translateY(-6px); }
          86%  { transform: translateY(0); }
          93%  { transform: translateY(-2px); }
          100% { transform: translateY(0); }
        }
      `}</style>
    </span>
  );
}

/** 5. FlyIntoBinDelete (~400ms arc + gap close + Undo for reversible actions) */
export function FlyIntoBinDelete({
  initialItems,
}: {
  initialItems: { id: string; label: string }[];
}) {
  const [items, setItems] = useState(initialItems);
  const [flyingId, setFlyingId] = useState<string | null>(null);
  const [binCount, setBinCount] = useState(0);
  const [lastDeleted, setLastDeleted] = useState<{ id: string; label: string } | null>(null);

  const remove = (item: { id: string; label: string }) => {
    setFlyingId(item.id);
    window.setTimeout(() => {
      setItems((curr) => curr.filter((x) => x.id !== item.id));
      setFlyingId(null);
      setBinCount((c) => c + 1);
      setLastDeleted(item);
    }, 360);
  };

  return (
    <div className="gk-sp-scope" style={{ display: "grid", gap: 10 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <strong>Reversible items</strong>
        <span style={{ fontSize: "0.84rem", fontVariantNumeric: "tabular-nums slashed-zero" }}>
          Bin ({binCount})
        </span>
      </div>
      {items.map((item) => (
        <div
          key={item.id}
          className="gk-sp-drag-item"
          style={{
            cursor: "default",
            transform: flyingId === item.id ? "translate3d(48px, -18px, 0) scale(0.72)" : "none",
            opacity: flyingId === item.id ? 0 : 1,
            transition: "transform 360ms cubic-bezier(0.22,1,0.36,1), opacity 280ms ease-out",
          }}
        >
          <span>{item.label}</span>
          <button type="button" className="gk-sp-btn" onClick={() => remove(item)}>
            Move to bin
          </button>
        </div>
      ))}
      {lastDeleted ? (
        <div className="gk-sp-toast" role="status" aria-live="polite">
          <span>Moved "{lastDeleted.label}" to bin.</span>
          <button
            type="button"
            className="gk-sp-btn gk-sp-btn--primary"
            onClick={() => {
              setItems((curr) => [lastDeleted, ...curr]);
              setBinCount((c) => Math.max(0, c - 1));
              setLastDeleted(null);
            }}
          >
            Undo
          </button>
        </div>
      ) : null}
    </div>
  );
}

/** 6. FollowReturnPhotoViewer (1:1 drag + spring back + Escape/button close) */
export function FollowReturnPhotoViewer({
  src,
  alt,
}: {
  src: string;
  alt: string;
}) {
  const [open, setOpen] = useState(false);
  const [drag, setDrag] = useState({ x: 0, y: 0, dragging: false });
  const start = React.useRef<{ x: number; y: number } | null>(null);

  return (
    <div className="gk-sp-scope">
      <button
        type="button"
        onClick={() => setOpen(true)}
        style={{ padding: 0, border: 0, borderRadius: 14, overflow: "hidden", cursor: "pointer", width: 140, aspectRatio: "4 / 3" }}
        aria-label={`Inspect ${alt}`}
      >
        <img src={src} alt={alt} width={280} height={210} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
      </button>

      {open ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          onKeyDown={(e) => {
            if (e.key === "Escape") setOpen(false);
          }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 110,
            background: "rgba(10, 12, 16, 0.84)",
            display: "grid",
            placeItems: "center",
            padding: 20,
          }}
        >
          <div style={{ display: "grid", gap: 12, justifyItems: "center" }}>
            <img
              src={src}
              alt={alt}
              width={960}
              height={720}
              onPointerDown={(e) => {
                start.current = { x: e.clientX, y: e.clientY };
                setDrag({ x: 0, y: 0, dragging: true });
              }}
              onPointerMove={(e) => {
                if (!start.current) return;
                setDrag({ x: e.clientX - start.current.x, y: e.clientY - start.current.y, dragging: true });
              }}
              onPointerUp={() => {
                if (Math.abs(drag.y) > 90) setOpen(false);
                start.current = null;
                setDrag({ x: 0, y: 0, dragging: false });
              }}
              style={{
                maxWidth: "min(90vw, 680px)",
                maxHeight: "74svh",
                borderRadius: 16,
                cursor: drag.dragging ? "grabbing" : "grab",
                transform: `translate3d(${drag.x}px, ${drag.y}px, 0)`,
                transition: drag.dragging ? "none" : "transform 280ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            />
            <button type="button" className="gk-sp-btn gk-sp-btn--primary" onClick={() => setOpen(false)}>
              Close viewer
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

/** 7. InboxActionSuite (folder-swallows-file, undo-in-row, star counter, pin-to-top, label morph, recipients "+N", download chain) */
export function InboxActionSuite({
  recipients = ["Aanya", "Kabir", "Meera", "Rohan", "Dev"],
}: {
  recipients?: string[];
}) {
  const [folderCount, setFolderCount] = useState(4);
  const [pinned, setPinned] = useState(false);
  const [starred, setStarred] = useState(false);
  const [starCount, setStarCount] = useState(7);
  const [statusLabel, setStatusLabel] = useState<"Unread" | "Read">("Unread");
  const [archived, setArchived] = useState(false);
  const [dlState, setDlState] = useState<"Download" | "Downloading…" | "Saved ✓">("Download");
  const [showAllRecipients, setShowAllRecipients] = useState(false);

  const visibleRecipients = showAllRecipients ? recipients : recipients.slice(0, 2);
  const hiddenCount = Math.max(0, recipients.length - 2);

  return (
    <article className="gk-sp-scope" style={{ padding: 18, borderRadius: 16, border: "1px solid var(--gk-sp-line)", background: "var(--gk-sp-bg)", display: "grid", gap: 14 }}>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          <strong>{pinned ? "📌 " : ""}Release Notes Q1</strong>
          <button type="button" className="gk-sp-btn" onClick={() => setStatusLabel((l) => (l === "Unread" ? "Read" : "Unread"))}>
            {statusLabel}
          </button>
        </div>
        <span style={{ fontSize: "0.84rem", fontVariantNumeric: "tabular-nums slashed-zero", color: "var(--gk-sp-muted)" }}>
          Archive folder ({folderCount})
        </span>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap", fontSize: "0.86rem" }}>
        <span>To: {visibleRecipients.join(", ")}</span>
        {hiddenCount > 0 && !showAllRecipients ? (
          <button type="button" className="gk-sp-btn" onClick={() => setShowAllRecipients(true)}>
            +{hiddenCount}
          </button>
        ) : null}
      </div>

      {archived ? (
        <div className="gk-sp-toast" role="status" aria-live="polite">
          <span>Filed into Archive ({folderCount}).</span>
          <button
            type="button"
            className="gk-sp-btn gk-sp-btn--primary"
            onClick={() => {
              setArchived(false);
              setFolderCount((c) => Math.max(0, c - 1));
            }}
          >
            Undo
          </button>
        </div>
      ) : (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          <button
            type="button"
            className="gk-sp-btn"
            onClick={() => {
              setArchived(true);
              setFolderCount((c) => c + 1);
            }}
          >
            File to Archive
          </button>
          <button
            type="button"
            className="gk-sp-btn"
            aria-pressed={starred}
            onClick={() => {
              setStarred((s) => !s);
              setStarCount((c) => (starred ? c - 1 : c + 1));
            }}
          >
            {starred ? "★" : "☆"} <span style={{ fontVariantNumeric: "tabular-nums slashed-zero" }}>{starCount}</span>
          </button>
          <button type="button" className="gk-sp-btn" aria-pressed={pinned} onClick={() => setPinned((p) => !p)}>
            {pinned ? "Pinned to top" : "Pin to top"}
          </button>
          <button
            type="button"
            className="gk-sp-btn gk-sp-btn--primary"
            disabled={dlState === "Downloading…"}
            onClick={() => {
              setDlState("Downloading…");
              window.setTimeout(() => setDlState("Saved ✓"), 420);
            }}
          >
            {dlState}
          </button>
        </div>
      )}
    </article>
  );
}
