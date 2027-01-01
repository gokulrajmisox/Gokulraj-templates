/**
 * Gokulraj Templates — SafeViewTransition (`components/page-transitions/`)
 *
 * View Transitions API wrapper enforcing every mandatory production guardrail:
 *   - ~250ms default cross-fade
 *   - Guards `t.ready.catch(() => {})` so aborted transitions never throw unhandled errors
 *   - Reverses direction cleanly on back navigation (`data-nav-dir="back"`)
 *   - Restores scroll position on back navigation (scrolls top on forward push)
 *   - Moves keyboard focus to destination landmark/heading
 *   - NEVER gates navigation completion on animation finish
 *   - Instant clean update under `prefers-reduced-motion: reduce` or unsupported browsers
 *
 * NOTE on repeated cards: NEVER duplicate `view-transition-name` across mounted DOM nodes
 * (silently aborts the entire transition). Use `view-transition-name: match-element` with
 * `view-transition-class` instead.
 */

export type PageTransitionArchetype =
  | "curtain"          // portfolio
  | "slide-over"       // product
  | "shared-element"   // card -> detail
  | "circle"           // checkout
  | "staggered-column" // section switch
  | "scale-and-fade"   // calm default
  | "title-takeover"   // blog / editorial
  | "diagonal";        // product reveal

export interface SafeViewTransitionOptions {
  direction?: "forward" | "back";
  archetype?: PageTransitionArchetype;
  /** Optional scrollY to restore on back navigation */
  restoreScrollY?: number;
  /** Optional CSS selector for destination heading/landmark to receive focus */
  focusTargetSelector?: string;
}

interface ViewTransitionLike {
  ready: Promise<void>;
  finished: Promise<void>;
}

export function startSafeViewTransition(
  updateDom: () => void | Promise<void>,
  options: SafeViewTransitionOptions = {}
): void {
  const {
    direction = "forward",
    archetype = "scale-and-fade",
    restoreScrollY,
    focusTargetSelector = "main h1, main",
  } = options;

  const finalizeAccessibility = () => {
    if (typeof window !== "undefined") {
      if (direction === "back" && typeof restoreScrollY === "number") {
        window.scrollTo({ top: restoreScrollY, behavior: "instant" as ScrollBehavior });
      } else if (direction === "forward") {
        window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      }
    }
    if (typeof document !== "undefined" && focusTargetSelector) {
      const target = document.querySelector<HTMLElement>(focusTargetSelector);
      if (target) {
        if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
      }
    }
  };

  if (typeof document === "undefined") {
    void updateDom();
    return;
  }

  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const doc = document as Document & {
    startViewTransition?: (cb: () => void | Promise<void>) => ViewTransitionLike;
  };

  document.documentElement.dataset.navDir = direction;
  document.documentElement.dataset.ptArchetype = archetype;

  if (reduced || typeof doc.startViewTransition !== "function") {
    Promise.resolve(updateDom()).then(finalizeAccessibility);
    return;
  }

  try {
    const t = doc.startViewTransition(() => {
      const result = updateDom();
      return Promise.resolve(result).then(finalizeAccessibility);
    });
    // Mandatory guard against aborted/skipped transitions
    t.ready.catch(() => {});
    t.finished.catch(() => {});
  } catch {
    Promise.resolve(updateDom()).then(finalizeAccessibility);
  }
}
