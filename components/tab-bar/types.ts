/**
 * Gokulraj Templates — App Tab Bar & Mobile Navigation Types
 * Original MIT implementation. Zero runtime dependencies.
 */
import type React from "react";

export interface TabItem {
  id: string;
  label: string;
  href?: string;
  icon?: React.ReactNode;
  badge?: string | number;
  shortcuts?: { label: string; onSelect: () => void }[];
}

export interface TabBarBaseProps {
  items: TabItem[];
  activeId?: string;
  defaultActiveId?: string;
  onChange?: (id: string, item: TabItem) => void;
  ariaLabel?: string;
  className?: string;
  style?: React.CSSProperties;
}
