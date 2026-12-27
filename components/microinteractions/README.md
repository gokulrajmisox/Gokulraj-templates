# Named Micro-Interactions (`components/microinteractions/`)

Zero-dependency, accessible React + TypeScript implementations of the **10 named stateful micro-interactions** specified in [`frontend-craft-director` Section 36](https://github.com/gokulrajmisox/frontend-craft-director/blob/main/references/named-design-motion-rules.md).

> **Relationship to `components/micro-interactions/`:**
> The older hyphenated [`../micro-interactions/`](../micro-interactions/MicroInteractions.tsx) folder holds general interaction primitives (`ToggleSwitch`, `CheckboxStrike`, `LikeBurst`, `RippleSurface`, `TextScramble`, `SplitTextReveal`, `ScrollReveal`, `StaggerGroup`, `ProgressIndicator`, `CustomTooltip`, `MorphIconToggle`, `ImageDisplacement`, `DragDropZone`).
> This folder (`components/microinteractions/`) holds the **10 explicitly named stateful physics interactions** with zero duplicate exports.

Live interactive demo: [`../../previews/microinteractions.html`](../../previews/microinteractions.html)

## Included Components (10)

| Component | Named Interaction | Key Props | Accessibility & Reduced Motion |
|---|---|---|---|
| `ToggleSquash` | Knob stretches mid-travel and settles round | `checked`, `defaultChecked`, `onChange`, `label`, `disabled` | `role="switch"`, `aria-checked`, expanded `44px+` hit area; instant slide under reduced motion |
| `HoldToDelete` | Progress fills while held; reverses cleanly on release | `onConfirm`, `label`, `confirmingLabel`, `confirmedLabel`, `holdMs` | Pointer + `Space`/`Enter` hold, `Esc` cancel, `aria-live="polite"` |
| `GlidingTabs` | Leading edge leaves first, trailing edge catches up | `tabs`, `value`, `defaultValue`, `onChange`, `ariaLabel` | `role="tablist"` / `tab` / `tabpanel`, arrow/Home/End roving focus with instant keyboard jump |
| `MenuFromButton` | Expands from exact trigger `transform-origin` | `triggerLabel`, `items`, `align`, `triggerAriaLabel` | `aria-haspopup="menu"`, `aria-expanded`, `Esc` closes & restores focus |
| `SkeletonHandoff` | Shimmer placeholder cross-morphs in same grid cell | `loading`, `skeleton`, `children`, `minHeight` | `aria-busy`, zero CLS layout jump; instant swap under reduced motion |
| `ButtonToProgress` | Button becomes its own progress bar, then done/error action | `label`, `progress`, `state`, `onAction`, `onReset` | `role="progressbar"`, `~2px` blur icon crossfade, `tabular-nums`, disabled while busy |
| `SearchUnroll` | Compact `44px` search icon expands into input field | `value`, `onChange`, `onSubmit`, `placeholder`, `defaultOpen` | `<form role="search">`, `aria-expanded`, `Esc` clears or collapses & restores focus |
| `DragTiltCard` | Rotates/tilts from drag velocity, settles back naturally | `children`, `maxTiltDeg`, `maxDragPx`, `ariaLabel` | Pointer/touch safe, `will-change` only while dragging, zero tilt under reduced motion |
| `ElasticPull` | Overscroll stretches with resistance, snaps back elastically | `children`, `onRefresh`, `thresholdPx`, `maxPullPx` | `aria-live="polite"`, `touch-action: pan-y`, clamped instant feedback under reduced motion |
| `LiquidHeart` | Liquid upward fill with subtle splash cue, settles calm | `pressed`, `defaultPressed`, `onChange`, `count`, `label` | `aria-pressed`, `>=44px` tap target, instant toggle under reduced motion |

## Motion & Easing Standards

- All normal UI transitions stay under `300ms` (continuous hold/drag/elastic gestures follow user input).
- `:active` scales tactile buttons to `0.97`.
- Entrances begin at `scale(0.95) + opacity: 0` (never `scale(0)`).
- Hover rules are wrapped in `@media (hover: hover) and (pointer: fine)` and animate child labels/glyphs where flicker could occur.
- Compact UI enter/exit uses custom `ease-out` (`--gk-mi-ease-enter`); on-screen movement uses `ease-in-out` (`--gk-mi-ease-move`).
- Every component requires only `react` (zero extra runtime dependencies) and includes `"use client";` for Next.js App Router compatibility.

## Usage Example

```tsx
import {
  ToggleSquash,
  HoldToDelete,
  GlidingTabs,
  MenuFromButton,
  SkeletonHandoff,
  SkeletonBlock,
  ButtonToProgress,
  SearchUnroll,
  DragTiltCard,
  ElasticPull,
  LiquidHeart,
} from "./components/microinteractions";

export function ExampleControls() {
  return (
    <div style={{ display: "grid", gap: 24 }}>
      <ToggleSquash label="Email digests" defaultChecked />
      <HoldToDelete label="Hold to remove" onConfirm={() => console.log("removed")} />
      <GlidingTabs
        tabs={[
          { id: "overview", label: "Overview", content: <p>Daily summary.</p> },
          { id: "activity", label: "Activity", content: <p>Recent events.</p> },
        ]}
      />
      <MenuFromButton
        triggerLabel="Actions"
        items={[
          { id: "share", label: "Copy link", onSelect: () => {} },
          { id: "archive", label: "Archive", onSelect: () => {}, destructive: true },
        ]}
      />
      <SkeletonHandoff loading={false} skeleton={<SkeletonBlock height={48} />}>
        <p>Loaded cleanly without layout jump.</p>
      </SkeletonHandoff>
      <ButtonToProgress label="Export" state="idle" onAction={() => {}} />
      <SearchUnroll placeholder="Search catalog…" />
      <DragTiltCard ariaLabel="Draggable preview card">
        <div>Drag softly to feel velocity tilt.</div>
      </DragTiltCard>
      <ElasticPull onRefresh={async () => {}}>
        <div>Pull down to refresh.</div>
      </ElasticPull>
      <LiquidHeart defaultPressed={false} count={42} />
    </div>
  );
}
```

## Theme Tokens

Override any `--gk-mi-*` CSS variable on `:root` or a wrapper container (`--gk-mi-bg`, `--gk-mi-surface`, `--gk-mi-ink`, `--gk-mi-muted`, `--gk-mi-line`, `--gk-mi-accent`, `--gk-mi-danger`, `--gk-mi-success`, `--gk-mi-heart`).
