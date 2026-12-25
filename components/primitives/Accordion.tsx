"use client";
/** Gokulraj Templates — Accordion */
import React, { useId, useState } from "react";
import "./primitives.css";

export interface AccordionItem {
  id: string;
  title: string;
  content: React.ReactNode;
}

export interface AccordionProps {
  items: AccordionItem[];
  defaultOpenId?: string;
  allowMultiple?: boolean;
  className?: string;
}

export function Accordion({ items, defaultOpenId, allowMultiple = false, className = "" }: AccordionProps) {
  const baseId = useId();
  const [openIds, setOpenIds] = useState<string[]>(defaultOpenId ? [defaultOpenId] : []);

  const toggle = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : allowMultiple ? [...prev, id] : [id]
    );
  };

  return (
    <div className={`gk-pr-scope gk-pr-acc ${className}`.trim()}>
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        const panelId = `${baseId}-${item.id}`;
        return (
          <div key={item.id} className="gk-pr-acc-item">
            <button type="button" className="gk-pr-acc-trigger" aria-expanded={isOpen} aria-controls={panelId} onClick={() => toggle(item.id)}>
              <span>{item.title}</span>
              <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
            </button>
            {isOpen ? (
              <div id={panelId} role="region" className="gk-pr-acc-panel">
                {item.content}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
