import type React from "react";

export interface BaseLoaderProps {
  /** Human-readable status announced via aria-live="polite" */
  label?: string;
  /** Whether the async operation is active (default true) */
  loading?: boolean;
  /** Delay in ms before rendering to prevent loader flash on <300ms waits (default 300; set 0 for showcase demos) */
  delayMs?: number;
  /** Size in px (default 44) */
  size?: number;
  className?: string;
  style?: React.CSSProperties;
}

export interface ProgressLoaderProps extends BaseLoaderProps {
  /** Determinate completion 0–100 */
  progress: number;
}

export interface ButtonMorphLoaderProps {
  idleLabel: string;
  loadingLabel?: string;
  doneLabel?: string;
  state: "idle" | "loading" | "done";
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
}

export interface ThinkingTextLoaderProps extends BaseLoaderProps {
  /** Honest pipeline phase descriptions shown sequentially */
  steps: string[];
  activeStep?: number;
}
