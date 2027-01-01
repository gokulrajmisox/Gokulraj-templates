"use client";

/**
 * Gokulraj Templates — 9 Named Transitions (`components/specimens/`)
 *
 * 1. DarkModeWipe        (origin-aware theme wipe spreading from toggle button)
 * 2. TextDecode          (deterministic scramble resolving into real headline)
 * 3. DragLiftList        (card lifts, shadow grows, list parts + keyboard reorder)
 * 4. AvatarFanOut        (hover + focus-within avatar fan-out)
 * 5. ToastStack          (compressed pile expanding on hover/focus, front-loaded copy)
 * 6. SwipeActionRow      (swipe reveals archive/delete + button alternatives)
 * 7. CheckmarkDraw       (SVG circle closes + tick draws cleanly)
 * 8. CarouselDepth       (perspective lift on active card + keyboard navigation)
 * 9. DeleteCollapseList  (row folds, gap closes smoothly, Undo offered)
 */

import React, { useEffect, useRef, useState } from "react";
import "./specimens.css";

/* 1. DarkModeWipe */
export function DarkModeWipe({
  initialTheme = "light",
  children,
}: {
  initialTheme?: "light" | "dark";
  children?: React.ReactNode;
}) {
  const [theme, setTheme] = useState<"light" | "dark">(initialTheme);
  const [wipe, setWipe] = useState<{ x: number; y: number; bg: string } | null>(null);
  const boxRef = useRef<HTMLDivElement>(null);

  const toggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    const next = theme === "light" ? "dark" : "light";
    const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !boxRef.current) {
      setTheme(next);
      return;
    }
    const r = boxRef.current.getBoundingClientRect();
    const b = e.currentTarget.getBoundingClientRect();
    const x = b.left + b.width / 2 - r.left;
    const y = b.top + b.height / 2 - r.top;
    setWipe({ x, y, bg: next === "dark" ? "#12141a" : "#ffffff" });
    window.setTimeout(() => {
      setTheme(next);
      setWipe(null);
    }, 280);
  };

  return (
    <div ref={boxRef} className="gk-sp-scope gk-sp-wipe-box" data-theme={theme}>
      {wipe ? (
        <div
          className="gk-sp-wipe-overlay"
          aria-hidden="true"
          style={
            {
              background: wipe.bg,
              "--wipe-x": `${wipe.x}px`,
              "--wipe-y": `${wipe.y}px`,
            } as React.CSSProperties
          }
        />
      ) : null}
      <div style={{ position: "relative", zIndex: 1, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
        <div>{children ?? <strong>Surface theme: {theme}</strong>}</div>
        <button type="button" className="gk-sp-btn" onClick={toggle} aria-pressed={theme === "dark"}>
          Switch to {theme === "light" ? "dark" : "light"}
        </button>
      </div>
    </div>
  );
}

/* 2. TextDecode */
const DECODE_GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

export function TextDecode({
  text,
  trigger = 0,
  as: Tag = "h2",
  className = "",
}: {
  text: string;
  trigger?: number;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  className?: string;
}) {
  const [rendered, setRendered] = useState(text);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setRendered(text);
      return;
    }
    let frame = 0;
    const total = Math.min(18, Math.max(8, text.length));
    const timer = window.setInterval(() => {
      frame += 1;
      const locked = Math.floor((frame / total) * text.length);
      const next = text
        .split("")
        .map((ch, idx) => {
          if (ch === " " || idx < locked) return ch;
          return DECODE_GLYPHS[(idx * 7 + frame * 3) % DECODE_GLYPHS.length];
        })
        .join("");
      setRendered(next);
      if (frame >= total) {
        setRendered(text);
        window.clearInterval(timer);
      }
    }, 18);
    return () => window.clearInterval(timer);
  }, [text, trigger]);

  return (
    <Tag className={`gk-sp-scope gk-sp-decode ${className}`} aria-label={text}>
      <span aria-hidden="true">{rendered}</span>
    </Tag>
  );
}

/* 3. DragLiftList */
export interface DragLiftItem {
  id: string;
  title: string;
  meta?: string;
}

export function DragLiftList({
  initialItems,
  onReorder,
}: {
  initialItems: DragLiftItem[];
  onReorder?: (items: DragLiftItem[]) => void;
}) {
  const [items, setItems] = useState(initialItems);
  const [dragIdx, setDragIdx] = useState<number | null>(null);
  const [overIdx, setOverIdx] = useState<number | null>(null);

  const move = (from: number, to: number) => {
    if (to < 0 || to >= items.length || from === to) return;
    const next = [...items];
    const [picked] = next.splice(from, 1);
    next.splice(to, 0, picked);
    setItems(next);
    onReorder?.(next);
  };

  return (
    <ul className="gk-sp-scope gk-sp-drag-list" role="list" aria-label="Reorderable items">
      {items.map((item, idx) => {
        const isDragging = dragIdx === idx;
        const partClass =
          dragIdx !== null && overIdx !== null && idx === overIdx && idx !== dragIdx
            ? dragIdx < overIdx
              ? "is-part-up"
              : "is-part-down"
            : "";
        return (
          <li
            key={item.id}
            draggable
            className={`gk-sp-drag-item ${isDragging ? "is-dragging" : ""} ${partClass}`}
            onDragStart={() => setDragIdx(idx)}
            onDragOver={(e) => {
              e.preventDefault();
              setOverIdx(idx);
            }}
            onDrop={() => {
              if (dragIdx !== null) move(dragIdx, idx);
              setDragIdx(null);
              setOverIdx(null);
            }}
            onDragEnd={() => {
              setDragIdx(null);
              setOverIdx(null);
            }}
          >
            <div>
              <strong>{item.title}</strong>
              {item.meta ? <div style={{ fontSize: "0.82rem", color: "var(--gk-sp-muted)" }}>{item.meta}</div> : null}
            </div>
            <div style={{ display: "flex", gap: 6 }}>
              <button
                type="button"
                className="gk-sp-btn"
                aria-label={`Move ${item.title} up`}
                disabled={idx === 0}
                onClick={() => move(idx, idx - 1)}
              >
                Up
              </button>
              <button
                type="button"
                className="gk-sp-btn"
                aria-label={`Move ${item.title} down`}
                disabled={idx === items.length - 1}
                onClick={() => move(idx, idx + 1)}
              >
                Down
              </button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

/* 4. AvatarFanOut */
export function AvatarFanOut({
  people,
}: {
  people: { id: string; name: string; initials: string; tone?: string }[];
}) {
  return (
    <div className="gk-sp-scope gk-sp-avatars" role="group" aria-label="Collaborators">
      {people.map((person) => (
        <button
          key={person.id}
          type="button"
          className="gk-sp-avatar"
          title={person.name}
          aria-label={person.name}
          style={person.tone ? { background: person.tone, color: "#ffffff" } : undefined}
        >
          {person.initials}
        </button>
      ))}
    </div>
  );
}

/* 5. ToastStack (front-loaded text, compress to pile, expand on hover/focus/click) */
export interface StackToast {
  id: string;
  headline: string;
  detail?: string;
}

export function ToastStack({
  toasts,
  onDismiss,
}: {
  toasts: StackToast[];
  onDismiss?: (id: string) => void;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className={`gk-sp-scope gk-sp-toast-stack ${expanded ? "is-expanded" : ""}`}
      role="region"
      aria-label="Notifications"
      aria-live="polite"
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
      onFocus={() => setExpanded(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setExpanded(false);
      }}
    >
      {toasts.map((t) => (
        <div key={t.id} className="gk-sp-toast">
          <div>
            <strong>{t.headline}</strong>
            {t.detail ? <div style={{ fontSize: "0.82rem", color: "var(--gk-sp-muted)" }}>{t.detail}</div> : null}
          </div>
          {onDismiss ? (
            <button type="button" className="gk-sp-btn" onClick={() => onDismiss(t.id)} aria-label={`Dismiss ${t.headline}`}>
              Dismiss
            </button>
          ) : null}
        </div>
      ))}
    </div>
  );
}

/* 6. SwipeActionRow (swipe + accessible button alternatives) */
export function SwipeActionRow({
  title,
  subtitle,
  onArchive,
  onDelete,
}: {
  title: string;
  subtitle?: string;
  onArchive: () => void;
  onDelete: () => void;
}) {
  const [offset, setOffset] = useState(0);
  const startX = useRef<number | null>(null);

  return (
    <div className="gk-sp-scope gk-sp-swipe-wrap">
      <div className="gk-sp-swipe-actions">
        <button type="button" className="gk-sp-btn" onClick={onArchive} style={{ borderRadius: 0 }}>
          Archive
        </button>
        <button type="button" className="gk-sp-btn gk-sp-btn--danger" onClick={onDelete} style={{ borderRadius: 0 }}>
          Delete
        </button>
      </div>
      <div
        className="gk-sp-swipe-front"
        style={{ transform: `translate3d(${offset}px, 0, 0)` }}
        onPointerDown={(e) => {
          startX.current = e.clientX;
        }}
        onPointerMove={(e) => {
          if (startX.current === null) return;
          const dx = Math.min(0, Math.max(-176, e.clientX - startX.current));
          setOffset(dx);
        }}
        onPointerUp={() => {
          setOffset((v) => (v < -64 ? -168 : 0));
          startX.current = null;
        }}
      >
        <div>
          <strong>{title}</strong>
          {subtitle ? <div style={{ fontSize: "0.84rem", color: "var(--gk-sp-muted)" }}>{subtitle}</div> : null}
        </div>
        <div style={{ display: "flex", gap: 6 }}>
          <button type="button" className="gk-sp-btn" onClick={onArchive}>
            Archive
          </button>
          <button type="button" className="gk-sp-btn" onClick={onDelete}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

/* 7. CheckmarkDraw */
export function CheckmarkDraw({
  checked,
  size = 40,
  label = "Confirmed",
}: {
  checked: boolean;
  size?: number;
  label?: string;
}) {
  return (
    <span className={`gk-sp-scope gk-sp-check ${checked ? "is-checked" : ""}`} role="img" aria-label={checked ? label : "Pending"}>
      <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
        <circle cx="20" cy="20" r="18" fill="none" stroke="var(--gk-sp-line)" strokeWidth="2.5" />
        <circle cx="20" cy="20" r="18" fill="none" stroke="#157347" strokeWidth="2.5" className="gk-sp-check-circle" />
        <path d="M12 20.5 L17.5 26 L28.5 14.5" fill="none" stroke="#157347" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" className="gk-sp-check-tick" />
      </svg>
    </span>
  );
}

/* 8. CarouselDepth */
export function CarouselDepth({
  slides,
}: {
  slides: { id: string; title: string; summary: string }[];
}) {
  const [active, setActive] = useState(0);
  const prev = () => setActive((i) => (i - 1 + slides.length) % slides.length);
  const next = () => setActive((i) => (i + 1) % slides.length);

  return (
    <div className="gk-sp-scope gk-sp-carousel" role="region" aria-roledescription="carousel" aria-label="Featured items">
      <div className="gk-sp-carousel-stage">
        {slides.map((s, i) => (
          <article
            key={s.id}
            className={`gk-sp-carousel-card ${i === active ? "is-active" : ""}`}
            aria-current={i === active ? "true" : undefined}
          >
            <strong style={{ display: "block", marginBottom: 6 }}>{s.title}</strong>
            <p style={{ margin: 0, fontSize: "0.88rem", color: "var(--gk-sp-muted)" }}>{s.summary}</p>
          </article>
        ))}
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        <button type="button" className="gk-sp-btn" onClick={prev}>
          Previous
        </button>
        <button type="button" className="gk-sp-btn" onClick={next}>
          Next
        </button>
      </div>
    </div>
  );
}

/* 9. DeleteCollapseList (row folds, gap closes, Undo offered) */
export function DeleteCollapseList({
  initialItems,
}: {
  initialItems: { id: string; label: string }[];
}) {
  const [items, setItems] = useState(initialItems);
  const [removingId, setRemovingId] = useState<string | null>(null);
  const [undoItem, setUndoItem] = useState<{ item: { id: string; label: string }; index: number } | null>(null);

  const remove = (id: string, index: number) => {
    const found = items.find((x) => x.id === id);
    if (!found) return;
    setRemovingId(id);
    window.setTimeout(() => {
      setItems((curr) => curr.filter((x) => x.id !== id));
      setRemovingId(null);
      setUndoItem({ item: found, index });
    }, 220);
  };

  const restore = () => {
    if (!undoItem) return;
    setItems((curr) => {
      const copy = [...curr];
      copy.splice(Math.min(undoItem.index, copy.length), 0, undoItem.item);
      return copy;
    });
    setUndoItem(null);
  };

  return (
    <div className="gk-sp-scope" style={{ display: "grid", gap: 10 }}>
      {items.map((item, idx) => (
        <div key={item.id} className={`gk-sp-collapse-row ${removingId === item.id ? "is-removing" : ""}`}>
          <div className="gk-sp-collapse-inner">
            <div className="gk-sp-drag-item" style={{ cursor: "default" }}>
              <span>{item.label}</span>
              <button type="button" className="gk-sp-btn" onClick={() => remove(item.id, idx)}>
                Remove
              </button>
            </div>
          </div>
        </div>
      ))}
      {undoItem ? (
        <div className="gk-sp-toast" role="status" aria-live="polite">
          <span>Removed "{undoItem.item.label}".</span>
          <button type="button" className="gk-sp-btn gk-sp-btn--primary" onClick={restore}>
            Undo
          </button>
        </div>
      ) : null}
    </div>
  );
}
