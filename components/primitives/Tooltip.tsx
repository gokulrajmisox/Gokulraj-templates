"use client";
/** Gokulraj Templates — Tooltip */
import React, { useId } from "react";
import "./primitives.css";

export interface TooltipProps {
  content: React.ReactNode;
  children: React.ReactElement<React.HTMLAttributes<HTMLElement>>;
  open?: boolean;
  className?: string;
}

export function Tooltip({ content, children, open, className = "" }: TooltipProps) {
  const tipId = useId();
  return (
    <span className={`gk-pr-scope gk-pr-tip-wrap ${className}`.trim()}>
      {React.cloneElement(children, { "aria-describedby": tipId })}
      <span id={tipId} role="tooltip" className="gk-pr-tip" data-open={open ? "true" : "false"}>
        {content}
      </span>
    </span>
  );
}
