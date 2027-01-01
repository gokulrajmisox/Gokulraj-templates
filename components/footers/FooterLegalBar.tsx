"use client";

import React from "react";
import type { FooterLink } from "./types";

export function FooterLegalBar({
  brand,
  legalLinks,
  contactEmail,
  copyright,
}: {
  brand: string;
  legalLinks: FooterLink[];
  contactEmail?: string;
  copyright?: string;
}) {
  return (
    <div className="gk-ft-legal-bar">
      <span>{copyright ?? `© ${new Date().getFullYear()} ${brand}`}</span>
      <ul className="gk-ft-links" role="list">
        {contactEmail ? (
          <li>
            <a className="gk-ft-link" href={`mailto:${contactEmail}`}>
              {contactEmail}
            </a>
          </li>
        ) : null}
        {legalLinks.map((link) => (
          <li key={link.href}>
            <a
              className="gk-ft-link"
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noreferrer noopener" : undefined}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
