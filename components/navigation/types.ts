/**
 * Gokulraj Templates — Shared Navigation Pattern Types
 *
 * Original MIT implementation.
 * Zero runtime dependencies; works in Next.js App Router and plain React.
 */

import type React from "react";

export interface NavLink {
  label: string;
  href: string;
  description?: string;
  /** Optional decorative icon or mark rendered alongside the label */
  icon?: React.ReactNode;
  /** Optional short metadata label (e.g. "New", "01") */
  badge?: string;
  /** Optional section element id for scrollspy matching (defaults to href without "#") */
  sectionId?: string;
  /** Optional nested items used by MorphingNav panels */
  children?: NavLink[];
}

export interface NavCta {
  label: string;
  href?: string;
  onClick?: (event: React.MouseEvent<HTMLElement>) => void;
  ariaLabel?: string;
}

export interface NavPagePreview {
  label: string;
  href: string;
  description?: string;
  /** Optional image thumbnail URL for PageSwitcherNav */
  thumbnail?: string;
  /** Optional custom live React preview rendered inside the switcher card */
  renderPreview?: () => React.ReactNode;
  /** Optional short eyebrow tag (e.g. "Home", "Case Study") */
  eyebrow?: string;
}

export interface BaseNavProps {
  links: NavLink[];
  logo?: React.ReactNode;
  cta?: NavCta;
  activeHref?: string;
  onNavigate?: (link: NavLink, event?: React.MouseEvent<HTMLElement> | React.KeyboardEvent<HTMLElement>) => void;
  /** Controlled open state */
  open?: boolean;
  /** Uncontrolled initial open state */
  defaultOpen?: boolean;
  /** Called whenever open state changes */
  onOpenChange?: (next: boolean) => void;
  /** Accessible label for the root <nav> landmark */
  ariaLabel?: string;
  className?: string;
  style?: React.CSSProperties;
}
