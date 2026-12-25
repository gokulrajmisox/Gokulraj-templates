# Navigation Components

Animated navbars, pill navs, docks, breadcrumbs, command palettes, and staggered mobile drawers — plus **7 zero-dependency original navigation patterns** with controlled/uncontrolled state, focus traps, Escape handling, `:focus-visible` rings, `prefers-reduced-motion`, and 375px responsive recomposition.

## Included Patterns (`components/navigation/`)

| Component | File | Pattern Summary |
|---|---|---|
| `FullScreenNav` | [`FullScreenNav.tsx`](FullScreenNav.tsx) | Menu drops open from the top; whole page shifts/scales down while links reveal with staggered clip-path + translateY motion. |
| `MorphingNav` | [`MorphingNav.tsx`](MorphingNav.tsx) | Shared-layout floating panel smoothly morphs width, height, and horizontal offset (`translate3d`) to fit each item's content. Recomposes to a vertical menu on mobile. |
| `ExpandingNotchNav` | [`ExpandingNotchNav.tsx`](ExpandingNotchNav.tsx) | Compact centered notch/pill that expands on scroll to reveal active scrollspy section and live reading progress bar; collapses back at top. |
| `TopDrawerNav` | [`TopDrawerNav.tsx`](TopDrawerNav.tsx) | Drawer slides down from the top edge while an animated backdrop darkens the page; links enter with staggered choreography. |
| `PageSwitcherNav` | [`PageSwitcherNav.tsx`](PageSwitcherNav.tsx) | Current page scales down and sibling pages appear beside it as live visual preview cards (click or ArrowLeft/ArrowRight + Enter). |
| `ExpandingBarNav` | [`ExpandingBarNav.tsx`](ExpandingBarNav.tsx) | Apple-style sticky bar where title + CTA glide smoothly via true FLIP transform animation as secondary links fade/slide in on scroll. |
| `BottomFloatingNav` | [`BottomFloatingNav.tsx`](BottomFloatingNav.tsx) | Floating bottom pill bar; on open, the bar itself morphs into the close (`×`) button while the menu grows upward above it (`safe-area-inset-bottom`). |
| `SmartHeader` | [`SmartHeader.tsx`](SmartHeader.tsx) | **Default e-commerce header:** hides cleanly on scroll down, returns instantly (`240ms`, `<500ms`) on scroll up, never disappears at top or while focused (`:focus-within`). |

Shared files: [`navigation.css`](navigation.css), [`types.ts`](types.ts), [`useNavUtils.ts`](useNavUtils.ts), and [`index.ts`](index.ts) barrel export.

Live interactive preview of all 7 patterns: [`../../previews/navigation.html`](../../previews/navigation.html).

## Recommended Usage

```tsx
import { FullScreenNav, ExpandingBarNav, BottomFloatingNav } from "@/components/navigation";

const links = [
  { label: "Work", href: "#work", description: "Selected case studies" },
  { label: "Studio", href: "#studio", description: "Our craft & team" },
  { label: "Contact", href: "#contact", description: "Start a project" },
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <FullScreenNav logo="Atelier" links={links} cta={{ label: "Inquire", href: "#contact" }}>
      {children}
    </FullScreenNav>
  );
}
```

## Theming CSS Variables

Override any token on your root element or wrapper to match the host brand palette and typography:

```css
:root {
  --gk-nav-bg: #ffffff;
  --gk-nav-surface: #f7f7f5;
  --gk-nav-fg: #111110;
  --gk-nav-fg-inverse: #ffffff;
  --gk-nav-muted: #5f5b53;
  --gk-nav-accent: #111110;
  --gk-nav-border: rgba(17, 17, 16, 0.14);
  --gk-nav-font: var(--font-sans);
  --gk-nav-display-font: var(--font-display);
}
```

## Recommended Verified Sources

shadcn/ui (`NavigationMenu`, `Breadcrumb`), React Bits (`Dock`, `PillNav`, `BubbleMenu`, `StaggeredMenu`, `FlowingMenu`), Animate UI (`Tabs`), 21st.dev.

## Integration Standard

- Preserve the host website identity and content.
- Install only the smallest required dependency set.
- Enforce keyboard navigation, visible `:focus-visible` rings, responsive recomposition, and `prefers-reduced-motion`.
