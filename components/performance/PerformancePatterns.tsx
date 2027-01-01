"use client";

/**
 * Gokulraj Templates — Performance & Optimistic UI Patterns (`components/performance/`)
 *
 * 1. OptimisticList          — updates UI immediately (<16ms), reconciles server
 *                              response, and rolls back visibly with error + retry
 * 2. OptimisticForm          — disables duplicate submit, shows immediate optimistic
 *                              entry, and rolls back clearly on server error
 * 3. LazyAspectMedia         — below-fold lazy loading + reserved aspect-ratio
 *                              (zero CLS) + instant BlurHash/tinted LQIP placeholder
 * 4. SkeletonContentHandoff  — fixed-geometry container preventing layout shift
 */

import React, { useState } from "react";
import "./performance.css";

export interface OptimisticItem {
  id: string;
  label: string;
  completed: boolean;
}

/** 1. OptimisticList */
export function OptimisticList({
  initialItems,
  onToggleServer,
}: {
  initialItems: OptimisticItem[];
  /** Return rejected promise to test automatic visible rollback */
  onToggleServer: (item: OptimisticItem) => Promise<void>;
}) {
  const [items, setItems] = useState<OptimisticItem[]>(initialItems);
  const [pendingId, setPendingId] = useState<string | null>(null);
  const [error, setError] = useState<{ message: string; retryItem: OptimisticItem } | null>(null);

  const toggle = async (item: OptimisticItem) => {
    const previous = items;
    const optimistic: OptimisticItem = { ...item, completed: !item.completed };
    setError(null);
    setPendingId(item.id);
    setItems((curr) => curr.map((x) => (x.id === item.id ? optimistic : x)));

    try {
      await onToggleServer(optimistic);
    } catch (err) {
      setItems(previous);
      setError({
        message: err instanceof Error ? err.message : "Could not save change. Your previous state was restored.",
        retryItem: item,
      });
    } finally {
      setPendingId(null);
    }
  };

  return (
    <div className="gk-pf-scope">
      <ul className="gk-pf-list" role="list">
        {items.map((item) => (
          <li key={item.id} className={`gk-pf-row ${pendingId === item.id ? "is-pending" : ""}`}>
            <span style={{ textDecoration: item.completed ? "line-through" : "none" }}>
              {item.label}
            </span>
            <button
              type="button"
              className="gk-pf-btn"
              aria-pressed={item.completed}
              onClick={() => void toggle(item)}
            >
              {item.completed ? "Done" : "Mark done"}
            </button>
          </li>
        ))}
      </ul>
      {error ? (
        <div className="gk-pf-error" role="alert">
          <span>{error.message}</span>
          <button type="button" className="gk-pf-btn" onClick={() => void toggle(error.retryItem)}>
            Retry
          </button>
        </div>
      ) : null}
    </div>
  );
}

/** 2. OptimisticForm */
export function OptimisticForm({
  placeholder = "Add a note",
  submitLabel = "Save note",
  onSubmitServer,
}: {
  placeholder?: string;
  submitLabel?: string;
  onSubmitServer: (value: string) => Promise<void>;
}) {
  const [value, setValue] = useState("");
  const [entries, setEntries] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = value.trim();
    if (!trimmed || submitting) return;
    const snapshot = entries;
    setError(null);
    setSubmitting(true);
    setEntries((prev) => [trimmed, ...prev]);
    setValue("");

    try {
      await onSubmitServer(trimmed);
    } catch (err) {
      setEntries(snapshot);
      setValue(trimmed);
      setError(err instanceof Error ? err.message : "Could not save note. Check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="gk-pf-scope">
      <form onSubmit={(e) => void handleSubmit(e)} style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={placeholder}
          aria-label={placeholder}
          style={{ flex: "1 1 200px", minHeight: 44, padding: "0 14px", borderRadius: 10, border: "1px solid var(--gk-pf-line)", font: "inherit" }}
        />
        <button type="submit" className="gk-pf-btn gk-pf-btn--primary" disabled={submitting || !value.trim()}>
          {submitting ? "Saving…" : submitLabel}
        </button>
      </form>
      {error ? (
        <div className="gk-pf-error" role="alert">
          <span>{error}</span>
        </div>
      ) : null}
      {entries.length > 0 ? (
        <ul className="gk-pf-list" style={{ marginTop: 12 }} role="list">
          {entries.map((entry, idx) => (
            <li key={`${entry}-${idx}`} className="gk-pf-row">
              {entry}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

/** 3. LazyAspectMedia (zero CLS + instant LQIP/BlurHash tint + HiDPI srcSet) */
export function LazyAspectMedia({
  src,
  srcSet,
  alt,
  width,
  height,
  aspectRatio = "4 / 3",
  placeholderTone = "linear-gradient(135deg, #d7dce4, #eef1f6)",
  priority = false,
  className = "",
}: {
  src: string;
  srcSet?: string;
  alt: string;
  width: number;
  height: number;
  aspectRatio?: string;
  placeholderTone?: string;
  priority?: boolean;
  className?: string;
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div
      className={`gk-pf-scope gk-pf-media ${loaded ? "is-loaded" : ""} ${className}`}
      style={{ aspectRatio }}
    >
      <div className="gk-pf-media-lqip" style={{ background: placeholderTone }} aria-hidden="true" />
      <img
        src={src}
        srcSet={srcSet}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        onLoad={() => setLoaded(true)}
      />
    </div>
  );
}

/** 4. SkeletonContentHandoff */
export function SkeletonContentHandoff({
  loading,
  minHeight = 120,
  children,
}: {
  loading: boolean;
  minHeight?: number;
  children: React.ReactNode;
}) {
  return (
    <div className="gk-pf-scope gk-pf-skel-box" style={{ minHeight }} aria-busy={loading}>
      {loading ? (
        <div role="status" aria-live="polite" style={{ display: "grid", gap: 10 }}>
          <div style={{ height: 18, width: "55%", borderRadius: 6, background: "var(--gk-pf-surface)" }} />
          <div style={{ height: 14, width: "90%", borderRadius: 6, background: "var(--gk-pf-surface)" }} />
          <div style={{ height: 14, width: "70%", borderRadius: 6, background: "var(--gk-pf-surface)" }} />
        </div>
      ) : (
        children
      )}
    </div>
  );
}
