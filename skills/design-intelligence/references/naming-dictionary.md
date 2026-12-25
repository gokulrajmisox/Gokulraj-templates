# Component Naming Dictionary (Modules 1–5)

Map vague requests (*"make it feel premium"*, *"smooth mobile app menu"*, *"better page switch"*) straight to exact named components in this repository.

## Module 1 — Navigation (`components/navigation/`)
- **`FullScreenNav`** — Ask for it when an editorial/studio site wants a dramatic full-screen menu that drops down while shifting/scaling the page underneath.
- **`MorphingNav`** — Ask for it when a desktop navbar has rich dropdowns and you want one floating panel that smoothly resizes/glides between triggers.
- **`ExpandingNotchNav`** — Ask for it when reading-heavy or storytelling pages need a compact top pill that expands on scroll with scrollspy + progress.
- **`TopDrawerNav`** — Ask for it when you need a calm, high-contrast top drawer with a darkening backdrop and staggered links.
- **`PageSwitcherNav`** — Ask for it when a portfolio or multi-view app benefits from visually picking pages as preview cards instead of text links.
- **`ExpandingBarNav`** — Ask for it when a flagship product page needs an Apple-style sticky bar whose title & CTA glide smoothly via FLIP on scroll.
- **`BottomFloatingNav`** — Ask for it when mobile-first or minimalist sites want a floating bottom pill that morphs into the close (`×`) button.
- **`SmartHeader`** — **Default e-commerce header.** Ask for it when shoppers need maximum product visibility on scroll down and instant header return (`<500ms`) on scroll up.

## Module 2 — Page Transitions (`components/page-transitions/`)
- **`BendingImages`** — Ask for it when next pages should slide up with subtle editorial perspective bend.
- **`ScribbleReveal`** — Ask for it when a creative/expressive brand wants a hand-drawn SVG stroke wipe between routes.
- **`ClipReveal`** — Ask for it when transitioning from an overview into a feature page expanding from an inset box to full screen.
- **`FadeSweep`** — Ask for it when you want a restrained dark gradient curtain sweep between pages.
- **`ColorStack`** — Ask for it when old pages should shrink/fade down while new pages rise cleanly like stacked sheets.
- **`DiagonalClipReveal`** — Ask for it when you want an energetic diagonal wipe with a blur-to-sharp entrance.
- **`LogoCover`** — Ask for it when a flagship brand wants its wordmark to briefly anchor the transition cover.

## Module 3 — App Tab Bars (`components/tab-bar/`)
- **`ShrinkingTabBar`** — Ask for it when mobile feeds need extra vertical space while scrolling down.
- **`FloatingPillTabBar`** — Ask for it when an app wants a clean detached floating dock.
- **`GrowingMenuTabBar`** — Ask for it when a bottom tab bar should expand upward into secondary actions.
- **`SwipeTabs`** — Ask for it when users should swipe sideways directly between tab views.
- **`AnimatedIconTabs`** — Ask for it when tapping bottom tabs should give crisp icon anticipation/pop feedback.
- **`BottomSearchBar`** — Ask for it when search is a primary thumb-zone mobile action.
- **`PushDrawer`** — Ask for it when a side menu should physically push the active screen aside.
- **`HoldForShortcuts`** — Ask for it when power users benefit from long-press contextual shortcuts on tabs.
- **`CollapsingTitle`** — Ask for it when iOS-style large page titles should shrink cleanly into a compact top bar on scroll.
- **`SwipeBackAnywhere`** — Ask for it when mobile detail screens should support right-swipe back navigation from anywhere.

## Module 4 — Named App Primitives (`components/primitives/`)
- **`PickerWheel`** — Ask for it when selecting a single value (size, time, option) with tactile scroll-snap momentum.
- **`Tooltip`** — Ask for it when an icon or concise control needs hover + keyboard hint copy.
- **`RatingStars`** — Ask for it when capturing or displaying genuine star ratings with accessible radio semantics.
- **`Accordion`** — Ask for it when grouping FAQs, specs, or expandable details cleanly.
- **`SearchBar`** — Ask for it when a page needs a clean accessible search field with clear action.
- **`ActionSheet`** — Ask for it when presenting contextual mobile-style choices (share, duplicate, destructive delete).
- **`AvatarStack`** — Ask for it when displaying overlapping team/member avatars with overflow count.
- **`Switch`** — Ask for it when toggling a binary setting on/off immediately.
- **`Breadcrumbs`** — Ask for it when users need clear hierarchy orientation in docs or stores.
- **`Slider`** — Ask for it when adjusting a continuous numeric range with tabular readout.
- **`Modal`** — Ask for it when focusing user attention on a single self-contained dialog task.
- **`ContextMenu`** — Ask for it when exposing secondary power actions on right-click or `Shift+F10`.

## Module 5 — Showcase Animations (`components/showcase/`)
- **`FloatingCardGallery`** — Ask for it when a portfolio hero should choreograph scattered cards → rotating ring → tilted wall.
- **`UnderwaterRepel`** — Ask for it when an editorial card or banner benefits from subtle pointer ripple feedback (static fallback on reduced-motion).
- **`PortfolioBinder`** — Ask for it when presenting curated case studies like a tabbed physical binder.
- **`ProjectWall3D`** — Ask for it when a dark showcase index should tilt and glide smoothly with cursor inertia.
- **`CardCluster3D`** — Ask for it when featuring 3–5 hero items in a slow-rotating cursor-responsive 3D cluster.

## Module 9 — E-commerce Conversion Patterns (`components/ecommerce/`)
- **`StickyActionBar`** — Ask for it when a product page should keep price and primary CTA reachable while scrolling.
- **`OnePrimaryButton`** — Ask for it when a view has competing CTAs and needs one dominant action with busy-lock and pulse confirm.
- **`TotalPriceUpfront`** — Ask for it when showing full price including shipping, tax, fees, and discounts before checkout.
- **`LivePreview`** — Ask for it when shoppers customize finish swatches or monograms with instant visual feedback.
- **`ForgivingSearch`** — Ask for it when store search must tolerate typos, map synonyms, and never hit a dead end.
- **`LabeledIcons`** — Ask for it when commerce icon actions need visible text labels for clarity.
- **`InlineValidationField`** — Ask for it when a form field should validate on blur and re-check on type only after an error.
- **`AddressAutocomplete`** — Ask for it when checkout needs structured address suggestions with a manual entry fallback.
- **`SmartDefaults`** — Ask for it when returning shoppers can skip retyping known details (Parkinson's law).
- **`RecentlyViewed`** — Ask for it when displaying a horizontal product rail with a `~32%` Closure peek on the next card.
- **`SizeAdvisor`** — Ask for it when recommending garment sizes privately on device with fit-match `%` and chart fallback.
- **`PremiumProductPage`** — Ask for it when building a restrained high-perceived-value product page free of badge clutter and fake urgency.

## Module 10 — Dashboard Data Table (`components/data-table/`)
- **`DataTable`** — Ask for it when displaying structured records with thin row dividers only, right-aligned `tabular-nums`, dot status pills, hidden `⋯` row actions, and quiet uppercase headers.
