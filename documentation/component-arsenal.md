# Interactive UI Component Arsenal

Searchable source of truth: [`../components/catalog.json`](../components/catalog.json) (`236` entries).
Interactive browser gallery: [`../previews/index.html`](../previews/index.html) · Craft UX Showcase: [`../previews/craft-ux-arsenal.html`](../previews/craft-ux-arsenal.html) · Detail Layer &amp; 3D Worlds Showcase: [`../previews/detail-and-3d-worlds.html`](../previews/detail-and-3d-worlds.html).

## Collections

- **Scroll-Driven 3D (`components/scroll-3d/`)** ([`../components/scroll-3d/README.md`](../components/scroll-3d/README.md)) — `ScrollCameraScene`, `StationsScene`, `VelocityGrid`, `RefractiveHero` (4 fallback tiers, verified Three.js `MeshPhysicalMaterial` presets, off-screen & hidden-tab pause, HTML LCP-first).
- **Bounded 3D World Website Templates (`templates/3d-experiences/worlds/`)** ([`../templates/3d-experiences/worlds/README.md`](../templates/3d-experiences/worlds/README.md)) — `WorldShell`, `IslandPortfolio`, `CitySitemap`, `MuseumHall`, `LandscapeDiorama` (`ENTER WORLD` gate, persistent 2D chrome, discrete moods, 10 droppable layers, full DOM parity).
- **Premium Detail Layer Addendum (`components/detail-layer/`, `components/cursors/CursorAddendum.tsx`, `components/page-transitions/PixelWaveTransition.tsx` & `SafeViewTransition.ts`, `components/specimens/MicroInteractionAddendum.tsx`)** — `StickyStack`, `ExpandingPanel`, `PinnedSwap`, `SectionEdge`, `WordOpacityManifesto`, `InnerImageParallax`, `ColumnWrapGallery`, `FloatingOverText`, `DataSpeedLayer`, `ScrollProgressBar` (`scaleX`), `PinnedCarousel`, `CountUpStat`, `EntranceVariant`, `SvgMaskReveal`, `TypeAsMaskHero`, `PixelStepReveal`, `KeyholeIntro`, `PixelWaveTransition`, `startSafeViewTransition`, 7 whitelisted Cursor Addendum patterns, and Micro-Interactions + Inbox Suite.
- **Footer Module (7 Last-Impression Patterns)** ([`../components/footers/`](../components/footers/README.md)) — `HiddenDashboardFooter`, `IllustratedSceneFooter`, `ParticleLogoFooter`, `LiftUpWordmarkFooter`, `ZoomOutRevealFooter`, `WebGLCursorLightFooter` (DPR cap + static fallback), and `SelfOpeningMenuFooter` (never traps focus).
- **Waiting / Loader Module (16 Code-Drawn Specimens)** ([`../components/loaders/`](../components/loaders/README.md)) — Pure CSS/SVG specimens (`CometRingLoader` through `NewtonsCradleLoader`) with `useDelayedVisibility` `<300ms` flash guard, `aria-busy`, polite live status, and static reduced-motion fallback.
- **Transition, Button Feedback & Object-Metaphor Specimens** ([`../components/specimens/`](../components/specimens/README.md)) — 9 Named Transitions (`DarkModeWipe`, `TextDecode`, `DragLiftList`, `AvatarFanOut`, `ToastStack`, `SwipeActionRow`, `CheckmarkDraw`, `CarouselDepth`, `DeleteCollapseList`), grouped button feedback taxonomy, and 7 showcase-only `ObjectMetaphorToggle` switches.
- **Premium Detail Layer (7 Finishing Layers)** (`../components/detail-layer/`) — `SectionFlowBridge`, `ViewTransitionLink`, `DepthParallaxLayer`, `ChoreographedReveal`, `CursorReactiveSurface`, `MediaEntranceFrame`.
- **Performance & Optimistic UI Patterns** (`../components/performance/`) — `OptimisticList`, `OptimisticForm` (visible rollback + retry), `LazyAspectMedia` (zero-CLS + LQIP), `SkeletonContentHandoff`.
- **Ethical Product-Psychology Patterns (20 Principles)** ([`../components/psychology/`](../components/psychology/README.md)) — `EthicalPricingTiers`, `HeadStartOnboarding`, `EthicalRetentionHub` with mandatory ethical guardrails.
- **Strict-UX Commerce & Product-Variant Hero Templates** — `OrderTrackingTemplate`, `AccountListTemplate`, 8-decision `EditorialProductPage` (Subtraction Audit), and 5 Product-Variant Heroes ([`../templates/landing-pages/variant-heroes/README.md`](../templates/landing-pages/variant-heroes/README.md) with copy-paste prompts).
- **Named Micro-Interactions (FCD Section 36)** ([`../components/microinteractions/`](../components/microinteractions/README.md)) — 10 zero-dependency stateful controls (`ToggleSquash`, `HoldToDelete`, `GlidingTabs`, `MenuFromButton`, `SkeletonHandoff`, `ButtonToProgress`, `SearchUnroll`, `DragTiltCard`, `ElasticPull`, `LiquidHeart`). Live preview: [`../previews/microinteractions.html`](../previews/microinteractions.html).
- **Named Design & Motion Reference Templates** — [`UnslopHero`](../templates/landing-pages/unslop-hero/README.md) ([preview](../previews/unslop-hero.html)) and [`AppHierarchyDashboard`](../templates/dashboards/app-hierarchy-dashboard/README.md) ([preview](../previews/app-hierarchy-dashboard.html)).
- **Global Halftone Rendering System** ([`../components/halftone/`](../components/halftone/README.md)) — Authentic WebGL GLSL fragment shaders + Canvas 2D pixel fallback supporting `am`, `fm`, `cmyk`, `duotone`, `monochrome`, `gradient`, and `threshold` (ink grain, bleed, plate registration, transparent PNGs). Live preview: [`../previews/halftone.html`](../previews/halftone.html).
- **Custom Cursor System** ([`../components/cursors/GokulrajCursor.tsx`](../components/cursors/GokulrajCursor.tsx)) — All 14 modes on ONE pointer listener & ONE `requestAnimationFrame` loop. Auto-disabled on touch devices and `prefers-reduced-motion`; preserves native cursor over form inputs.
- **Premium Button Collection** ([`../components/buttons/GokulrajButtons.tsx`](../components/buttons/GokulrajButtons.tsx) + `buttons.css`) — All 18 variants (`magnetic`, `liquid`, `gooey`, `animated-border`, `gradient-border`, `text-swap`, `arrow-reveal`, `icon-transition`, `particle-burst`, `circular`, `morphing`, `split`, `toggle`, `loading`, `tactile-3d`, `elastic`, `cursor-follow`, `svg-animated`) with hover, active, `:focus-visible`, disabled, and loading states.
- **Interactive Card Collection** ([`../components/cards/GokulrajCards.tsx`](../components/cards/GokulrajCards.tsx) + `cards.css`) — All 18 glass-free editorial card types including tilt, perspective, image-reveal, spotlight, magnetic, flip, expandable, stacking, scroll-driven, parallax, product showcase, portfolio, pricing, timeline, profile, hover video, and before/after reveal.
- **Micro-interaction Collection** ([`../components/micro-interactions/MicroInteractions.tsx`](../components/micro-interactions/MicroInteractions.tsx) + `micro.css`) — General primitives: toggles, checkbox strike, like burst, ripple surface, text scramble, split text, scroll reveal, stagger group, progress indicator, tooltip, morphing icon, image displacement, and drag-and-drop zone.
- **Navigation Patterns (Module 1)** ([`../components/navigation/`](../components/navigation/README.md)) — 9 original patterns incl. `MorphNav` (merged frosted-glass two-phase morph) and `SmartHeader` (default e-commerce header). Live preview: [`../previews/navigation.html`](../previews/navigation.html).
- **Page Transitions (Module 2)** ([`../components/page-transitions/`](../components/page-transitions/README.md)) — 7 interruptible patterns + `usePageTransition`. Live preview: [`../previews/page-transitions.html`](../previews/page-transitions.html).
- **App Tab Bars (Module 3)** ([`../components/tab-bar/`](../components/tab-bar/README.md)) — 10 touch-first patterns (`>= 44px` targets, safe-area insets). Live preview: [`../previews/tab-bar.html`](../previews/tab-bar.html).
- **Named App Primitives (Module 4)** ([`../components/primitives/`](../components/primitives/README.md)) — 12 accessible parts (`PickerWheel`, `Tooltip`, `RatingStars`, `Accordion`, `SearchBar`, `ActionSheet`, `AvatarStack`, `Switch`, `Breadcrumbs`, `Slider`, `Modal`, `ContextMenu`). Live preview: [`../previews/primitives.html`](../previews/primitives.html).
- **Showcase Animations (Module 5)** ([`../components/showcase/`](../components/showcase/README.md)) — 5 high-craft patterns (`FloatingCardGallery`, `UnderwaterRepel`, `PortfolioBinder`, `ProjectWall3D`, `CardCluster3D`). Live preview: [`../previews/showcase.html`](../previews/showcase.html).
- **E-commerce Conversion Patterns (Module 9)** ([`../components/ecommerce/`](../components/ecommerce/README.md)) — 12 conversion patterns (`StickyActionBar`, `OnePrimaryButton`, `TotalPriceUpfront`, `LivePreview`, `ForgivingSearch`, `LabeledIcons`, `InlineValidationField`, `AddressAutocomplete`, `SmartDefaults`, `RecentlyViewed`, `SizeAdvisor`, `PremiumProductPage`). Live preview: [`../previews/ecommerce.html`](../previews/ecommerce.html).
- **Dashboard `DataTable` (Module 10)** ([`../components/data-table/`](../components/data-table/README.md)) — 5 clarity rules baked in. Live preview: [`../previews/data-table.html`](../previews/data-table.html).
- **3D & Asset Ecosystem** — `ScrollCameraRig`, `SmartModelViewer`, `SmartModel`, `AssetVaultBrowser`, `SmartImage`, and `image-fallback/engine.ts`.
- **Category Guides** — `forms/`, `overlays/`, `dashboards/`, `typography/`, `3d-interactions/`.

## Mandatory Discovery & Adoption Workflow

Never just skim component names and rebuild generic UI from scratch:

1. Search the live catalog (`components/catalog.json`):
   ```bash
   node scripts/search-registry.mjs --arsenal --category buttons
   node scripts/search-registry.mjs --arsenal --query "spotlight"
   ```
2. Retrieve actual source files and inspect dependencies/variants:
   ```bash
   node scripts/fetch-resource.mjs --component <catalog-id> --dest ./src/components
   ```
3. Customize colors, typography, dimensions, easing tokens (`--gk-ease-enter`, `--gk-ease-exit`, `--gk-ease-move`), and motion behavior to match the project's art direction.
4. Run the evidence-based pre-delivery audit:
   ```bash
   npm run audit -- <path-to-site-or-html>
   ```
