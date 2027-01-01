# Waiting / Loader Module (`components/loaders/`)

Sixteen code-drawn CSS/SVG waiting specimens (zero GIFs) governed by [`frontend-craft-director` Section 38.10](https://github.com/gokulrajmisox/frontend-craft-director/blob/main/references/commerce-craft-and-psychology.md#10-waiting--loader-module-16-code-drawn-specimens).

## Specimens

`CometRingLoader`, `ElasticDotsLoader`, `LiquidFillLoader`, `OdometerLoader`, `SkeletonSweepLoader`, `HalftoneBlobLoader`, `TiltedOrbitLoader`, `PulseBarsLoader`, `CheckMorphLoader`, `ButtonMorphLoader`, `HourglassFlipLoader`, `InfinityTraceLoader`, `CardShuffleLoader`, `GridRippleLoader`, `ThinkingTextLoader`, `NewtonsCradleLoader`.

## Built-In UX Guardrails

- **`useDelayedVisibility(loading, 300)`** prevents spinner flash on waits under `~300ms`.
- **`role="status"`, `aria-live="polite"`, `aria-busy`** on every loading region.
- **Reduced motion:** stops all loops and shows a calm static status indicator.
