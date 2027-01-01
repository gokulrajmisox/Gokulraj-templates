import type React from "react";

export interface FooterLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface BaseFooterProps {
  brand: string;
  tagline?: string;
  legalLinks: FooterLink[];
  contactEmail?: string;
  copyright?: string;
  className?: string;
  style?: React.CSSProperties;
}

export interface HiddenDashboardFooterProps extends BaseFooterProps {
  /** Render the real product UI preview beneath the scrolled page (use ONLY when product UI is the pitch). */
  dashboardPreview: React.ReactNode;
  primaryCta: { label: string; href: string };
}

export interface IllustratedSceneFooterProps extends BaseFooterProps {
  scene: "architecture" | "botanical" | "studio";
  links: FooterLink[];
}

export interface ParticleLogoFooterProps extends BaseFooterProps {
  wordmark?: string;
  links: FooterLink[];
}

export interface LiftUpWordmarkFooterProps extends BaseFooterProps {
  wordmark?: string;
  links: FooterLink[];
  ctaLabel?: string;
  ctaHref?: string;
}

export interface ZoomOutRevealFooterProps extends BaseFooterProps {
  imageSrc: string;
  imageAlt: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
}

export interface WebGLCursorLightFooterProps extends BaseFooterProps {
  wordmark?: string;
  links: FooterLink[];
  /** Accent glow color in hex (default "#e55a34") */
  glowColor?: string;
}

export interface SelfOpeningMenuFooterProps extends BaseFooterProps {
  menuLinks: FooterLink[];
  defaultOpenOnView?: boolean;
}
