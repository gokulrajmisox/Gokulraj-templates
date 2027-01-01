"use client";

import { useEffect, useState } from "react";

/**
 * Delays showing a loader by `delayMs` (default 300ms) so fast responses
 * never produce an irritating spinner flash.
 */
export function useDelayedVisibility(active: boolean, delayMs = 300): boolean {
  const [visible, setVisible] = useState(active && delayMs <= 0);

  useEffect(() => {
    if (!active) {
      setVisible(false);
      return;
    }
    if (delayMs <= 0) {
      setVisible(true);
      return;
    }
    const timer = window.setTimeout(() => setVisible(true), delayMs);
    return () => window.clearTimeout(timer);
  }, [active, delayMs]);

  return visible;
}
