"use client";

/**
 * Gokulraj Templates — Interruptible Page Transition State Machine
 *
 * Cancels pending timers cleanly whenever `routeKey` changes mid-transition,
 * so rapid navigation never leaves a blank screen or stuck overlay.
 * Respects prefers-reduced-motion (instant swap).
 */

import { useEffect, useRef, useState } from "react";
import type React from "react";
import type { PageTransitionPhase } from "./types";

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export interface TransitionSnapshot {
  phase: PageTransitionPhase;
  currentKey: string;
  currentNode: React.ReactNode;
  previousNode: React.ReactNode | null;
  active: boolean;
}

export function usePageTransition(
  routeKey: string,
  children: React.ReactNode,
  midpointMs: number,
  totalMs: number,
  onTransitionEnd?: (key: string) => void
): TransitionSnapshot {
  const [state, setState] = useState<TransitionSnapshot>({
    phase: "idle",
    currentKey: routeKey,
    currentNode: children,
    previousNode: null,
    active: false,
  });

  const runIdRef = useRef(0);
  const timersRef = useRef<number[]>([]);
  const lastNodeRef = useRef<React.ReactNode>(children);
  const lastKeyRef = useRef<string>(routeKey);

  const clearTimers = () => {
    for (const id of timersRef.current) window.clearTimeout(id);
    timersRef.current = [];
  };

  useEffect(() => {
    if (routeKey === lastKeyRef.current) {
      lastNodeRef.current = children;
      setState((prev) => ({ ...prev, currentNode: children }));
      return;
    }

    const prevNode = lastNodeRef.current;
    lastKeyRef.current = routeKey;
    lastNodeRef.current = children;
    clearTimers();
    const runId = ++runIdRef.current;

    if (prefersReducedMotion()) {
      setState({
        phase: "idle",
        currentKey: routeKey,
        currentNode: children,
        previousNode: null,
        active: false,
      });
      onTransitionEnd?.(routeKey);
      return;
    }

    setState({
      phase: "exit",
      currentKey: routeKey,
      currentNode: children,
      previousNode: prevNode,
      active: true,
    });

    const t1 = window.setTimeout(() => {
      if (runId !== runIdRef.current) return;
      setState((prev) => ({ ...prev, phase: "enter" }));
    }, midpointMs);

    const t2 = window.setTimeout(() => {
      if (runId !== runIdRef.current) return;
      setState({
        phase: "idle",
        currentKey: routeKey,
        currentNode: children,
        previousNode: null,
        active: false,
      });
      onTransitionEnd?.(routeKey);
    }, totalMs);

    timersRef.current = [t1, t2];
    return clearTimers;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [routeKey, midpointMs, totalMs]);

  return state;
}
