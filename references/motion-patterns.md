# Motion & Scroll Patterns

## Inventory Snapshot

- **131 templates** include animation libraries (`GSAP`, `Framer Motion`, `Lenis`, `Locomotive Scroll`, `Barba.js`, `Swiper`).

## Discovery Queries

```bash
# GSAP + Lenis smooth scroll choreography
node scripts/search-registry.mjs --stack gsap,lenis --limit 10

# Framer Motion component and page transitions
node scripts/search-registry.mjs --stack framer-motion --limit 10

# Barba.js page transition setups
node scripts/search-registry.mjs --stack barba --limit 10
```

## Engineering Guidelines

- Use one smooth-scroll engine per app (Lenis OR Locomotive Scroll).
- Scope GSAP ScrollTrigger instances with `gsap.context()` / `useGSAP()` and clean up on unmount.
- Prefer GPU-composited transforms and `clip-path` reveals over animating layout geometry.
- Respect `prefers-reduced-motion` by providing instant/static state fallbacks.
