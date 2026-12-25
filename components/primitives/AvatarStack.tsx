"use client";
/** Gokulraj Templates — AvatarStack */
import React from "react";
import "./primitives.css";

export interface AvatarItem {
  name: string;
  src?: string;
}

export interface AvatarStackProps {
  avatars: AvatarItem[];
  max?: number;
  ariaLabel?: string;
}

export function AvatarStack({ avatars, max = 4, ariaLabel = "Members" }: AvatarStackProps) {
  const visible = avatars.slice(0, max);
  const extra = Math.max(0, avatars.length - max);
  return (
    <div className="gk-pr-scope gk-pr-avatars" role="group" aria-label={ariaLabel}>
      {visible.map((a, idx) => (
        <span key={`${a.name}-${idx}`} className="gk-pr-avatar" title={a.name}>
          {a.src ? <img src={a.src} alt={a.name} loading="lazy" /> : a.name.slice(0, 2).toUpperCase()}
        </span>
      ))}
      {extra > 0 ? <span className="gk-pr-avatar">+{extra}</span> : null}
    </div>
  );
}
