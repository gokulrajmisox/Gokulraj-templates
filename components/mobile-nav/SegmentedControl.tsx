"use client";

/**
 * Gokulraj Templates — SegmentedControl (Section 42.1)
 *
 * Peer sub-view switcher inside a single active section:
 * - Gliding GPU indicator thumb (<220ms, instant under reduced motion)
 * - ArrowLeft / ArrowRight / Home / End keyboard navigation
 * - >=44px touch targets, Title Case labels, zero ALL CAPS
 */

import React, { useId, useRef, useState } from "react";
import type { SegmentedOption } from "./types";
import "./mobile-nav.css";

export interface SegmentedControlProps {
  options: SegmentedOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (id: string, option: SegmentedOption) => void;
  ariaLabel?: string;
  className?: string;
  style?: React.CSSProperties;
}

export function SegmentedControl({
  options,
  value: controlledValue,
  defaultValue,
  onChange,
  ariaLabel = "View switcher",
  className = "",
  style,
}: SegmentedControlProps) {
  const [internal, setInternal] = useState(defaultValue ?? options[0]?.id ?? "");
  const activeId = controlledValue ?? internal;
  const activeIndex = Math.max(
    0,
    options.findIndex((o) => o.id === activeId)
  );
  const baseId = useId();
  const refs = useRef<Array<HTMLButtonElement | null>>([]);

  const pick = (opt: SegmentedOption) => {
    if (controlledValue === undefined) setInternal(opt.id);
    onChange?.(opt.id, opt);
  };

  const onKeyDown = (e: React.KeyboardEvent, idx: number) => {
    const count = options.length;
    if (!count) return;
    let next: number | null = null;
    if (e.key === "ArrowRight") next = (idx + 1) % count;
    else if (e.key === "ArrowLeft") next = (idx - 1 + count) % count;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = count - 1;
    if (next !== null) {
      e.preventDefault();
      const target = options[next];
      if (target) {
        pick(target);
        refs.current[next]?.focus();
      }
    }
  };

  const activeOption = options[activeIndex];
  const count = Math.max(1, options.length);

  return (
    <div className={`gk-mn-scope gk-mn-seg-wrap ${className}`.trim()} style={style}>
      <div
        role="tablist"
        aria-label={ariaLabel}
        className="gk-mn-seg"
        style={{ gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` }}
      >
        <span
          className="gk-mn-seg-thumb"
          aria-hidden="true"
          style={{
            width: `calc((100% - 8px) / ${count})`,
            transform: `translate3d(${activeIndex * 100}%, 0, 0)`,
          }}
        />
        {options.map((opt, idx) => {
          const selected = opt.id === activeId;
          return (
            <button
              key={opt.id}
              ref={(el) => {
                refs.current[idx] = el;
              }}
              id={`${baseId}-seg-${opt.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={opt.panel !== undefined ? `${baseId}-panel-${opt.id}` : undefined}
              tabIndex={selected ? 0 : -1}
              className="gk-mn-seg-btn"
              onClick={() => pick(opt)}
              onKeyDown={(e) => onKeyDown(e, idx)}
            >
              {opt.icon ? <span aria-hidden="true">{opt.icon}</span> : null}
              <span>{opt.label}</span>
            </button>
          );
        })}
      </div>

      {activeOption?.panel !== undefined ? (
        <div
          role="tabpanel"
          id={`${baseId}-panel-${activeOption.id}`}
          aria-labelledby={`${baseId}-seg-${activeOption.id}`}
        >
          {activeOption.panel}
        </div>
      ) : null}
    </div>
  );
}
