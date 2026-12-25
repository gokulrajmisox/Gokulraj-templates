# Page Transitions (7 Original Patterns)

Interruptible, GPU-friendly React + TypeScript page transitions with zero runtime dependencies. Works identically with **Next.js App Router** (`routeKey={pathname}`) and **plain React state routing** (`routeKey={view}`). Instant swap under `prefers-reduced-motion: reduce`.

| Component | File | Motion Choreography |
|---|---|---|
| `BendingImages` | [`BendingImages.tsx`](BendingImages.tsx) | Next page slides up from underneath with subtle vertical bend settling flat. |
| `ScribbleReveal` | [`ScribbleReveal.tsx`](ScribbleReveal.tsx) | SVG stroke scribbles over the screen, then scribbles out revealing next page. |
| `ClipReveal` | [`ClipReveal.tsx`](ClipReveal.tsx) | Old page lifts up while new page opens from a centered inset box to full screen. |
| `FadeSweep` | [`FadeSweep.tsx`](FadeSweep.tsx) | Soft dark gradient curtain sweeps horizontally across the viewport. |
| `ColorStack` | [`ColorStack.tsx`](ColorStack.tsx) | Old page shrinks/fades down while new page rises cleanly from bottom. |
| `DiagonalClipReveal` | [`DiagonalClipReveal.tsx`](DiagonalClipReveal.tsx) | Diagonal `clip-path: polygon(...)` reveal paired with blur-to-sharp entrance. |
| `LogoCover` | [`LogoCover.tsx`](LogoCover.tsx) | Solid cover rises from bottom with animated brand mark, then lifts away. |

Live preview: [`../../previews/page-transitions.html`](../../previews/page-transitions.html).

```tsx
"use client";
import { usePathname } from "next/navigation";
import { ClipReveal } from "@/components/page-transitions";

export function TransitionShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return <ClipReveal routeKey={pathname}>{children}</ClipReveal>;
}
```
