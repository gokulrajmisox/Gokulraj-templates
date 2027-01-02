import type React from "react";
import type { TabItem } from "../tab-bar/types";

export interface MobileNavTab extends TabItem {
  /** Filled/accented icon shown when active (outline `icon` shown when inactive) */
  activeIcon?: React.ReactNode;
  /** Optional circular avatar image URL for Profile tab */
  avatarSrc?: string;
  /** Optional subtle notification dot (e.g. on Profile or Inbox tab) */
  notificationDot?: boolean;
  /** Optional peer panel content rendered with <300ms horizontal slide transition */
  panel?: React.ReactNode;
}

export interface DrawerNavItem {
  id: string;
  label: string;
  href?: string;
  icon?: React.ReactNode;
  description?: string;
  destructive?: boolean;
  onSelect?: () => void;
}

export interface BottomSheetAction {
  id: string;
  label: string;
  description?: string;
  icon?: React.ReactNode;
  destructive?: boolean;
  onSelect?: () => void;
}

export interface SegmentedOption {
  id: string;
  label: string;
  icon?: React.ReactNode;
  panel?: React.ReactNode;
}

export interface DockedPlayerState {
  title: string;
  subtitle?: string;
  playing: boolean;
  progress?: number;
  onTogglePlay: () => void;
  onDismiss?: () => void;
}

export interface HubSpokeTile {
  id: string;
  label: string;
  subtitle?: string;
  icon?: React.ReactNode;
  badge?: string | number;
  spokeContent?: React.ReactNode;
}
