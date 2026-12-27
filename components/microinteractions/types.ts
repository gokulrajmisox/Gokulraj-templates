import type { ReactNode } from "react";

export interface ToggleSquashProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  label: string;
  disabled?: boolean;
  id?: string;
  className?: string;
}

export interface HoldToDeleteProps {
  onConfirm: () => void;
  label?: string;
  confirmingLabel?: string;
  confirmedLabel?: string;
  holdMs?: number;
  disabled?: boolean;
  className?: string;
}

export interface GlidingTabItem {
  id: string;
  label: string;
  content?: ReactNode;
  disabled?: boolean;
}

export interface GlidingTabsProps {
  tabs: GlidingTabItem[];
  value?: string;
  defaultValue?: string;
  onChange?: (id: string) => void;
  ariaLabel?: string;
  className?: string;
}

export interface MenuFromButtonItem {
  id: string;
  label: string;
  onSelect: () => void;
  destructive?: boolean;
  disabled?: boolean;
}

export interface MenuFromButtonProps {
  triggerLabel: ReactNode;
  items: MenuFromButtonItem[];
  align?: "start" | "end";
  triggerAriaLabel?: string;
  className?: string;
}

export interface SkeletonHandoffProps {
  loading: boolean;
  skeleton: ReactNode;
  children: ReactNode;
  minHeight?: number | string;
  className?: string;
  ariaLabel?: string;
}

export type ButtonProgressState = "idle" | "progress" | "done" | "error";

export interface ButtonToProgressProps {
  label: string;
  progressLabel?: string;
  doneLabel?: string;
  errorLabel?: string;
  progress?: number;
  state?: ButtonProgressState;
  onAction?: () => void;
  onReset?: () => void;
  disabled?: boolean;
  className?: string;
}

export interface SearchUnrollProps {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  onSubmit?: (value: string) => void;
  placeholder?: string;
  ariaLabel?: string;
  defaultOpen?: boolean;
  className?: string;
}

export interface DragTiltCardProps {
  children: ReactNode;
  maxTiltDeg?: number;
  maxDragPx?: number;
  className?: string;
  ariaLabel?: string;
}

export interface ElasticPullProps {
  children: ReactNode;
  onRefresh?: () => void | Promise<void>;
  thresholdPx?: number;
  maxPullPx?: number;
  pullLabel?: string;
  releaseLabel?: string;
  refreshingLabel?: string;
  className?: string;
}

export interface LiquidHeartProps {
  pressed?: boolean;
  defaultPressed?: boolean;
  onChange?: (pressed: boolean) => void;
  count?: number;
  label?: string;
  disabled?: boolean;
  className?: string;
}
