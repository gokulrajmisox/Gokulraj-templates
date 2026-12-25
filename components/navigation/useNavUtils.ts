"use client";

/**
 * Gokulraj Templates — Shared Navigation Accessibility & Motion Hooks
 *
 * Original MIT implementation. Zero external dependencies.
 * Provides controllable open state, focus trapping, Escape handling,
 * reduced-motion detection, and scroll progress / scrollspy tracking.
 */

import { useCallback, useEffect, useRef, useState } from "react";
import type { NavLink } from "./types";

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
].join(",");

export function useControllableOpen(
  controlled: boolean | undefined,
  defaultOpen = false,
  onOpenChange?: (next: boolean) => void
): [boolean, (next: boolean | ((prev: boolean) => boolean)) => void] {
  const [internal, setInternal] = useState(defaultOpen);
  const isControlled = controlled !== undefined;
  const open = isControlled ? controlled : internal;

  const setOpen = useCallback(
    (next: boolean | ((prev: boolean) => boolean)) => {
      const value = typeof next === "function" ? (next as (prev: boolean) => boolean)(open) : next;
      if (!isControlled) setInternal(value);
      onOpenChange?.(value);
    },
    [isControlled, onOpenChange, open]
  );

  return [open, setOpen];
}

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    if (mq.addEventListener) {
      mq.addEventListener("change", update);
      return () => mq.removeEventListener("change", update);
    }
    mq.addListener(update);
    return () => mq.removeListener(update);
  }, []);

  return reduced;
}

/**
 * Traps Tab/Shift+Tab inside `containerRef` while `active` is true,
 * handles Escape to close, and restores focus to the previously focused
 * element (or `returnFocusRef`) when closed.
 */
export function useMenuFocusTrap<T extends HTMLElement>(
  active: boolean,
  containerRef: React.RefObject<T | null>,
  onClose: () => void,
  returnFocusRef?: React.RefObject<HTMLElement | null>
): void {
  const prevFocusedRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!active || typeof document === "undefined") return;
    prevFocusedRef.current = document.activeElement as HTMLElement | null;

    const frame = window.requestAnimationFrame(() => {
      const container = containerRef.current;
      if (!container) return;
      const focusables = getFocusable(container);
      if (focusables.length > 0) {
        focusables[0].focus({ preventScroll: true });
      } else {
        container.focus({ preventScroll: true });
      }
    });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab") return;
      const container = containerRef.current;
      if (!container) return;
      const focusables = getFocusable(container);
      if (focusables.length === 0) {
        event.preventDefault();
        return;
      }
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const activeEl = document.activeElement as HTMLElement | null;

      if (event.shiftKey) {
        if (!activeEl || activeEl === first || !container.contains(activeEl)) {
          event.preventDefault();
          last.focus();
        }
      } else if (!activeEl || activeEl === last || !container.contains(activeEl)) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener("keydown", onKeyDown);
      const restoreTarget = returnFocusRef?.current ?? prevFocusedRef.current;
      if (restoreTarget && typeof restoreTarget.focus === "function" && document.contains(restoreTarget)) {
        restoreTarget.focus({ preventScroll: true });
      }
    };
  }, [active, containerRef, onClose, returnFocusRef]);
}

function getFocusable(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
    (el) => !el.hasAttribute("disabled") && el.getAttribute("aria-hidden") !== "true" && el.offsetParent !== null
  );
}

/**
 * Tracks page scroll progress [0..1], scrolled threshold boolean,
 * and active section index via IntersectionObserver or scroll position.
 */
export function useScrollSpy(
  links: NavLink[],
  threshold = 64,
  scrollContainerRef?: React.RefObject<HTMLElement | null>
): { scrolled: boolean; progress: number; activeIndex: number } {
  const [state, setState] = useState({ scrolled: false, progress: 0, activeIndex: 0 });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const container = scrollContainerRef?.current ?? null;
    let ticking = false;

    const sectionIds = links.map((l) => l.sectionId ?? (l.href.startsWith("#") ? l.href.slice(1) : ""));

    const compute = () => {
      ticking = false;
      const scrollTop = container ? container.scrollTop : window.scrollY;
      const scrollHeight = container ? container.scrollHeight - container.clientHeight : document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollHeight > 0 ? Math.min(1, Math.max(0, scrollTop / scrollHeight)) : 0;
      const scrolled = scrollTop > threshold;

      let activeIndex = 0;
      const probeY = container ? container.getBoundingClientRect().top + 140 : 160;
      for (let i = 0; i < sectionIds.length; i++) {
        const id = sectionIds[i];
        if (!id) continue;
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY) activeIndex = i;
      }

      setState((prev) =>
        prev.scrolled === scrolled &&
        Math.abs(prev.progress - progress) < 0.002 &&
        prev.activeIndex === activeIndex
          ? prev
          : { scrolled, progress, activeIndex }
      );
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(compute);
    };

    compute();
    const target: EventTarget = container ?? window;
    target.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      target.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [links, threshold, scrollContainerRef]);

  return state;
}

/** Locks document body scroll while an overlay nav is open. */
export function useBodyScrollLock(locked: boolean): void {
  useEffect(() => {
    if (!locked || typeof document === "undefined") return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [locked]);
}
