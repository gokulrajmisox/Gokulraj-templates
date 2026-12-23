# Comprehensive Report — All Projects
> Complete analysis of **88 projects** covering tech stack, animations, and best use cases  
> Ranked from best to simplest within each category  
---

## Table of Contents
1. [Category 1 — Awwwards Clones](#cat1) — 20 projects
2. [Category 2 — Apple / Product](#cat2) — 7 projects
3. [Category 3 — Fashion & Agency](#cat3) — 6 projects
4. [Category 4 — Gaming](#cat4) — 4 projects
5. [Category 5 — Hidden Gems](#cat5) — 20 projects
6. [Category 6 — Modern SaaS](#cat6) — 20 projects
7. [Category 7 — Latest Batch](#cat7) — 11 projects
8. [Full Comparison Table](#compare)
9. [Selection Recommendations](#recommend)

---

<a name="cat1"></a>
## Category 1 — Awwwards Clones
### `01-awwwards-clones/`

---

### #1 — Zentry (Awwwards SOTM)
**Folder:** `zentry-awwwards-sotm`  
**Original Site:** zentry.com  
**Rating:** ⭐⭐⭐⭐⭐

#### Stack
| Technology | Version |
|------------|---------|
| React | 18.3.1 |
| Vite | 5.4.10 |
| GSAP + @gsap/react | 3.12.5 |
| ScrollTrigger | Bundled with GSAP |
| Tailwind CSS | 3.4.14 |
| react-use | 17.5.1 |
| clsx | 2.1.1 |

#### Standout Animations
- **Clip-path polygon animations** — Irregular polygon shapes morphing on scroll, e.g.: `polygon(14% 0, 72% 0, 88% 90%, 0 95%)`
- **3D perspective on images** — Images tilt along X and Y axes dynamically based on cursor position
- **Video switching with scale transition** — Smooth animated transitions between background videos
- **AnimatedTitle** — Individual character stagger reveals
- **ScrollTrigger scrub** — Tightly scroll-linked motion control
- **useGSAP hook** — Full integration with the React lifecycle

#### Unique Highlights
- Multi-video system (5 videos) managed via React state
- The Hero feels like a video game rather than a standard landing page
- The expanding clip-path creates a portal effect where video emerges from screen to screen
- Floating image effects that give elements a weightless feel

#### Folder Structure
```
src/
  components/
    Hero.jsx         ← Core component (clip-path + video)
    AnimatedTitle.jsx
    Features.jsx
    Story.jsx
    About.jsx
    Contact.jsx
    VideoPreview.jsx
    Navbar.jsx, Button.jsx, Footer.jsx
```

#### Difficulty: **Advanced**  
#### Best For: Gaming sites, entertainment, luxury products, agency showcases

---

### #2 — Fizzi 3D Soda
**Folder:** `fizzi-3d-soda`  
**Rating:** ⭐⭐⭐⭐⭐

#### Stack
| Technology | Version |
|------------|---------|
| Next.js | 14.2.4 |
| TypeScript | 5.4.5 |
| Three.js | r169 |
| @react-three/fiber | 8.17.10 |
| @react-three/drei | 9.114.4 |
| GSAP + @gsap/react | 3.12.5 |
| Zustand | 5.0.1 |
| Prismic CMS | — |
| Tailwind CSS | 3.4.13 |
| r3f-perf | 7.2.2 |

#### Standout Animations
- **3D soda can model** fully reactive to page scroll
- **WebGL shaders** for particle effects and material animations
- **GSAP + Three.js objects** — Direct animation of 3D object properties
- **Lenis scroll** integrated with the 3D scene
- **Zustand** for camera and 3D model state management

#### Unique Highlights
- Arguably the standout 3D asset in the entire collection — moves and catches light realistically
- Prismic CMS integration allows 3D content to be managed from a headless CMS
- Real-time performance monitoring via `r3f-perf`
- **The only project in the collection selling an actual 3D product backed by a CMS**

#### Folder Structure
```
src/
  app/                    ← Next.js App Router
  components/
  slices/                 ← Prismic slice components
customtypes/              ← Prismic content models
public/
  3d-models/              ← GLB files
resources/                ← Prismic assets
```

#### Difficulty: **Expert**  
#### Best For: 3D e-commerce, product visualization, brand experiences, SaaS landing pages

---

### #3 — CyberFiction Canvas Scroll
**Folder:** `cyberfiction-canvas-scroll`  
**Rating:** ⭐⭐⭐⭐⭐

#### Stack
- Vanilla JavaScript (no framework)
- Three.js (CDN)
- GSAP 3.11.5 + ScrollTrigger
- Locomotive Scroll 3.5.4

#### Standout Animations
- **Canvas frame-by-frame animation** — 160+ PNG images scrubbed via scroll like a video
- **Custom GLSL water ripple shader** — Simulates realistic fluid dynamics
- **Wave physics simulation** inside the shader:
  - `pVel -= 0.005 * delta * pressure` simulating pressure and velocity
  - Mouse-based pressure injection
- **Render-to-texture feedback loop** — `WebGLRenderTarget`
- **Locomotive + ScrollTrigger proxy** for smooth scroll synchronization

#### Unique Highlights
- Physically inspired fluid simulation rather than a simple visual overlay
- 160+ PNG canvas frames forming a seamless animated sequence
- **The most technically challenging WebGL code in the entire collection**

#### Folder Structure
```
components/
  app.js               ← Three.js + shader implementation
  css/
assets/
  images/
    bg_male/           ← 160+ PNG animation frames
```

#### Difficulty: **Advanced**  
#### Best For: Creative sites, NFTs, metaverse, experimental art

---

### #4 — Gentlerain AI WebGL
**Folder:** `gentlerain-ai-webgl`  
**Rating:** ⭐⭐⭐⭐

#### Stack
- Vanilla HTML/CSS/JS
- Three.js r128 (CDN)
- GSAP 3.13.0 + ScrollTrigger
- Lenis 1.3.10
- Lottie (CDN)

#### Standout Animations
- **Canvas texture generation** — Renders text onto a canvas and converts it into a Three.js texture
- **WebGL wave distortion** applied to typography
- **Lottie animations** for section transitions
- **Parallax text tags** using `data-value` to control parallax speed
- **OrthographicCamera** instead of `PerspectiveCamera` — a distinct technical approach

#### Unique Highlights
- Authentic Awwwards winner recreation
- Smooth, hover-reactive ripple effect
- Simpler codebase than CyberFiction with comparable visual impact
- Performs smoothly on mobile devices

#### Folder Structure
```
img/
Fonts/
script.js
style.css
index.html
```

#### Difficulty: **Intermediate-Advanced**  
#### Best For: SaaS, AI tools, tech startups, educational platforms

---

### #5 — Ochi Design Clone
**Folder:** `ochi-design`  
**Rating:** ⭐⭐⭐⭐

#### Stack
| Technology | Version |
|------------|---------|
| Next.js | 14.1.4 |
| TypeScript | 5 |
| GSAP | 3.12.5 |
| Framer Motion | 11.0.25 |
| Locomotive Scroll | 5.0.0-beta.8 |
| react-intersection-observer | 9.8.1 |
| Tailwind CSS | 3.3.0 |
| Sharp | 0.33.3 |

#### Standout Animations
- **Interactive "Eyes" component** — SVG eyes tracking the cursor using `Math.atan2` trigonometry
- **3D perspective transforms** based on mouse coordinates
- **Marquee animations** — Continuous horizontal text loops
- **Curve transitions** between sections
- **Framer Motion AnimatePresence** for page transitions
- **Intersection Observer** for trigger-based animations

#### Unique Highlights
- The cursor-tracking Eyes component is one of the best micro-interactions in the collection
- **The only project combining Framer Motion and GSAP together**
- Full TypeScript + Next.js setup = production-ready

#### Folder Structure
```
app/
components/
  Eyes.tsx             ← Cursor-tracking SVG eyes
  Curve/               ← Section transition curves
  Marquee.tsx
  PlayVideo.tsx
animation/
motion/
constants/
```

#### Difficulty: **Intermediate-Advanced**  
#### Best For: Design studios, creative portfolios, modern SaaS

---

### #6 — Rejouice Agency
**Folder:** `rejouice-agency`  
**Rating:** ⭐⭐⭐⭐

#### Stack
- Vanilla HTML/JS
- GSAP 3.12.5 + ScrollTrigger
- Locomotive Scroll 3.5.4
- jQuery 3.7.0
- Remix Icon 4.2.0
- Lettering.js + Textillate.js

#### Standout Animations
- **Locomotive Scroll + GSAP proxy** for full smooth scrolling
- **ScrollTrigger scrub** (3–4 seconds) for ultra-smooth, weighted transitions
- **Textillate** for character-by-character text animations
- **Infinite marquee** for portfolio showcases
- **Custom cursor follower** tracking pointer movement
- **Loader animation** with staggered entrances

#### Unique Highlights
- Cleanly separated JS modules: `loco.js`, `txtanimations.js`, `cursorFollower.js`
- The 4-second scrub duration creates a distinct luxury feel
- Refined custom cursor interaction

#### Folder Structure
```
js/
  loco.js
  txtanimations.js
  cursorFollower.js
stylesheets/
  page1-6.css
  loader.css
  txtwrapper.css
```

#### Difficulty: **Intermediate**  
#### Best For: Creative agencies, brand portfolios, marketing sites

---

### #7 — Capsule Moyra
**Folder:** `capsule-moyra`  
**Rating:** ⭐⭐⭐⭐

#### Stack
| Technology | Version |
|------------|---------|
| React | 19.1.0 |
| Vite | 6.3.5 |
| GSAP + SplitText | 3.13.0 |
| Lenis | 1.0.42 |
| Tailwind CSS | 4.1.8 |
| React Router DOM | 7.6.1 |

#### Standout Animations
- **GSAP SplitText plugin** — Splits text into characters, words, and lines
- **ClipPath mask reveals** synced with ScrollTrigger
- **Scroll progress bars** driven by varied easing curves
- **Scrub animations** mapped directly to scroll position
- **Height morphing** on elements during scroll
- **Double marquee** moving in opposing directions

#### Unique Highlights
- Leverages GSAP's SplitText plugin (rarely used across the other repos)
- Clip-path reveals make content appear to emerge from behind physical masks
- **True Awwwards-winning experience**

#### Difficulty: **Intermediate-Advanced**  
#### Best For: Outdoor/nature brands, design agencies, experience platforms

---

### #8 — Magma Canvas Scroll
**Folder:** `magma-canvas-scroll`  
**Rating:** ⭐⭐⭐⭐

#### Stack
- Vanilla HTML/JS
- GSAP 3.12.2 + ScrollTrigger
- Locomotive Scroll 3.5.4
- Swiper 10
- Lettering.js + Textillate.js + Animate.css

#### Standout Animations
- **Scroll-driven frame playback** — 150+ PNG canvas frames scrubbed by scroll
- **Canvas frame sequencing** — Similar concept to CyberFiction, showcasing a 3D building
- **Rotating percentage indicators** — Animated progress rings
- **Swiper carousel** for the "Featured In" section
- **SVG path animations** powered by GSAP

#### Unique Highlights
- Smoothly orbits around an architectural building as you scroll
- Frame sequencing creates the illusion of navigating a live 3D environment

#### Difficulty: **Intermediate-Advanced**  
#### Best For: Real estate, architecture, luxury properties, Web3

---

### #9 — Two Good Co
**Folder:** `two-good-co`  
**Rating:** ⭐⭐⭐

#### Stack
- Vanilla HTML/JS
- GSAP 3.12.2 + ScrollTrigger
- Locomotive Scroll 3.5.4
- Remix Icon 3.5.0

#### Standout Animations
- **Custom cursor** that drags/follows product images — a standout interaction
- **Dynamic background colors** shifting per section via `data-color` attributes
- **SVG dual-circle** logo animation
- **Multi-layer parallax** across imagery
- **Video synchronization** with scroll position
- **Smooth color transitions** between sections

#### Unique Highlights
- One of the most fun cursor-image interactions in the collection
- Scroll-triggered background color shifting is clean, lightweight, and visually striking

#### Difficulty: **Intermediate**  
#### Best For: E-commerce, nonprofits, lifestyle brands, product galleries

---

### #10 — Truus Awwwards
**Folder:** `truus-awwwards`  
**Rating:** ⭐⭐⭐

#### Stack
- Next.js 15.2.8
- React 19.0.0
- GSAP 3.12.5
- Lenis 1.1.14

#### Standout Animations
- Lenis smooth scroll
- Clean, foundational GSAP animations
- Cursor tracking

#### Unique Highlights
- The simplest Next.js project in the collection — ideal starting point
- Awwwards-winning aesthetic despite minimal complexity
- SSR-ready out of the box

#### Difficulty: **Beginner-Intermediate**  
#### Best For: Next.js starters, SSR sites, minimal animation systems

---

### #11 — Splyt Awwwards
**Folder:** `splyt-awwwards`  
**Rating:** ⭐⭐⭐

#### Stack
- React 19.1.1 + TypeScript
- Vite 7.1.7
- GSAP 3.13.0 + ScrollSmoother
- React Router DOM 7.9.3
- Tailwind CSS 4.1.13

#### Standout Animations
- **ScrollSmoother** (GSAP plugin) — faster and tighter than Locomotive Scroll
- **Video pinning** — locks videos in place while scrolling
- **Preloader** with fade and blur transitions
- Custom **FlavorSlider** component

#### Unique Highlights
- Replaces Locomotive with GSAP ScrollSmoother for superior performance
- Distinct flavor showcase sections with custom slider
- Polished preloader sequence

#### Difficulty: **Intermediate**  
#### Best For: Beverage/food brands, product promotions, multi-section scroll stories

---

### #12 — Rejouice Clone 2
**Folder:** `rejouice-clone-2`  
**Rating:** ⭐⭐⭐

#### Stack
- Vanilla HTML/JS
- GSAP 3.12.5 + ScrollTrigger
- Locomotive Scroll 3.5.4
- Swiper 11
- Remix Icons

#### Standout Animations
- Character-by-character text reveal (via HTML spans)
- Custom cursor with dynamic scale/opacity states
- Interactive menu featuring video previews
- Clip-path menu reveal animations

#### Difficulty: **Intermediate**  
#### Best For: Agency sites, brand reveals, typography-focused layouts

---

### #13 — Awwward WebGL Rebuild
**Folder:** `awwward-webgl-rebuild`  
**Rating:** ⭐⭐⭐⭐

#### Stack
- Vanilla JS
- GSAP 3.8.0
- Curtains.js 8.1.3 (WebGL text/image distortion)
- Barba.js 2.9.7 (AJAX page transitions)
- Locomotive Scroll 4.1.3
- Parcel Bundler 1.12.5

#### Standout Animations
- **Curtains.js WebGL text distortion** — Text and images warped via GLSL shaders
- **Barba.js AJAX page transitions** — Seamless route changes without full reloads
- **Image preloading queue** executed before animations trigger
- **Custom GLSL shaders** for vertex and fragment effects

#### Unique Highlights
- **The only project utilizing Curtains.js**
- Barba.js transitions deliver SPA-like fluidity combined with WebGL distortion
- ⚠️ Note: Legacy `parcel-bundler` requires Node v20 or lower

#### Difficulty: **Advanced**  
#### Best For: Creative portfolios, art/photography, WebGL experiments

---

### #14 — Lightship RV
**Folder:** `lightship-rv`  
**Rating:** ⭐⭐⭐

#### Stack
- Vanilla HTML/JS
- GSAP 3.8.0 + ScrollTrigger
- Locomotive Scroll 4.1.3
- 180+ PNG frame sequence

#### Standout Animations
- **180 PNG frame sequence** scrubbed on scroll — plays like a crisp video
- **Blur filter transitions** on entrance
- **MP4 videos** bridging section transitions
- **Pinned hero** with multi-layered parallax depth

#### Unique Highlights
- Powerful frame-sequencing technique for product storytelling
- Mirrors Apple's signature hardware showcase approach

#### Difficulty: **Intermediate**  
#### Best For: Automotive, RV/travel, premium hardware showcases

---

<a name="cat2"></a>
## Category 2 — Apple / Product
### `02-apple-product/`

---

### #15 — iPhone 15 Pro
**Folder:** `iphone-15-pro`  
**Rating:** ⭐⭐⭐⭐⭐

#### Stack
| Technology | Version |
|------------|---------|
| React | 18.2.0 |
| Three.js | 0.162.0 |
| @react-three/fiber | 8.15.19 |
| @react-three/drei | 9.101.0 |
| GSAP + @gsap/react | 3.12.5 |
| Sentry | 7.106.0 |
| Tailwind CSS | 3.4.1 |

#### Standout Animations
- **react-three-fiber** for declarative 3D rendering
- **3D iPhone model** rotating and responding to scroll & user input
- **Responsive video sources** — dynamically switches assets for mobile
- **Sentry profiler** for production performance monitoring
- **useGSAP hook** for clean React lifecycle integration

#### Unique Highlights
- Highest production code quality in the Apple/Product category
- Built-in Sentry integration — **truly production-ready**
- Smooth 3D model loading with progress tracking
- Nearly identical feel to Apple's official product launch page

#### Difficulty: **Advanced**  
#### Best For: Product launches, hardware showcases, e-commerce hero sections

---

### #16 — MacBook 3D Landing
**Folder:** `macbook-3d-landing`  
**Rating:** ⭐⭐⭐⭐⭐

#### Stack
| Technology | Version |
|------------|---------|
| React | 19.1.1 |
| Three.js | 0.180.0 |
| @react-three/fiber | 9.3.0 |
| @react-three/drei | 10.7.6 |
| GSAP + @gsap/react | 3.13.0 |
| Zustand | 5.0.8 |
| Tailwind CSS | 4.1.13 |

#### Standout Animations
- **Multiple 3D MacBook models** — Live switching between 14" and 16" variants
- **StudioLights component** for realistic studio lighting
- **GLB file streaming** managed with `LoadingManager`
- **Scroll-driven 3D camera movements** tracking scroll progression
- **Dynamic material transitions** updated in real time

#### Unique Highlights
- Deepest 3D detail in the category — the MacBook lid smoothly opens as you scroll
- **Newest core stack in the collection** — React 19 + Three.js 0.180
- Clean Zustand store managing active 3D model state

#### Difficulty: **Advanced**  
#### Best For: Tech hardware, luxury e-commerce, Apple-style product showcases

---

### #17 — AirPods Pro
**Folder:** `airpods-pro`  
**Rating:** ⭐⭐⭐

#### Stack
- Vanilla HTML/CSS/JS
- ScrollMagic
- Canvas API
- Ion Icons

#### Standout Animations
- Canvas rendering of 3D AirPods frame sequences
- ScrollMagic scenes with timeline scrubbing
- Sticky navigation bar

#### Difficulty: **Intermediate**  
#### Best For: Product demos, Apple-style pages, vanilla JS fundamentals

---

### #18 — Glass 3D Landing
**Folder:** `glass-3d-landing`  
**Rating:** ⭐⭐⭐⭐⭐

#### Stack
| Technology | Version |
|------------|---------|
| Solid.js | 1.8.15 |
| Three.js | 0.161.0 |
| GSAP | 3.12.5 |
| Simplex Noise | 4.0.1 |
| Tailwind CSS | 3.4.1 |
| Vite | 5.1.4 |

#### Standout Animations
- **Prismatic glass refraction materials** — 3D glass realistically refracting light
- **SimplexNoise vertex deformations** — organic, fluid geometry morphing
- **5 colored point lights** creating rich atmospheric lighting
- **ACESFilmic tone mapping** for cinematic color grading
- **FogExp2** for subtle atmospheric depth
- **Mouse parallax** shifting the 3D scene
- **Magnetic cursor** component

#### Unique Highlights
- **The only project built with Solid.js** rather than React
- Distinct 3D glassmorphism aesthetic unmatched by standard CSS blur
- SimplexNoise yields organic, living motion instead of rigid keyframes

#### Difficulty: **Advanced**  
#### Best For: Premium SaaS, luxury brands, immersive experiences, experimental UI

---

<a name="cat3"></a>
## Category 3 — Fashion & Agency
### `03-fashion-agency/`

---

### #19 — Adidas Awwwards
**Folder:** `adidas-awwwards`  
**Rating:** ⭐⭐⭐⭐⭐

#### Stack
| Technology | Version |
|------------|---------|
| Next.js | 15.5.2 (Turbopack) |
| React | 19.1.0 |
| Three.js | 0.180.0 |
| @react-three/fiber | 9.3.0 |
| @react-three/drei | 10.7.4 |
| GSAP + @gsap/react | 3.13.0 |
| Maath | 0.10.8 |
| TypeScript | 5 |
| Tailwind CSS | 4 |

#### Standout Animations
- **3D shirt models** with dynamic texture/material swapping (gray, white, sport)
- **Baked lighting textures** in WebP — high fidelity with fast load times
- **Scroll-driven scene transitions** across distinct visual environments
- **Audio integration** — sound design synced to scrolling
- **Smudge + glass overlay textures**
- **Maath library** for smooth 3D math dampening

#### Unique Highlights
- **Audio + 3D + Scroll** — a complete multi-sensory web experience
- Textures dynamically swap on scroll rather than just rotating the mesh
- **Next.js 15.5.2 with Turbopack** — fastest build pipeline in the collection
- WebP textures replacing heavy PNGs for superior performance

#### Difficulty: **Advanced**  
#### Best For: Fashion e-commerce, 3D product configurators, flagship brand experiences

---

### #20 — Wibe Fashion Studio
**Folder:** `wibe-fashion-studio`  
**Rating:** ⭐⭐⭐⭐

#### Stack
- React 19.2.5 + Vite 8.0.10
- GSAP 3.15.0
- Locomotive Scroll 4.1.4 + React wrapper
- Framer Motion 12.38.0
- Styled Components 6.4.1
- React Router DOM 7.14.2

#### Standout Animations
- Full **Locomotive Scroll + React** integration
- **AnimatePresence** page transitions
- Continuous **marquee section**
- Background **video loops** inside the shop section
- **Parallax image reveals** throughout the about section

#### Unique Highlights
- **Best pure fashion landing page** in the collection
- Styled Components provides clean, flexible theming
- Ultra-smooth "New Arrivals" carousel
- Well-structured, easily customizable codebase

#### Difficulty: **Intermediate**  
#### Best For: Fashion labels, lifestyle e-commerce, boutique storefronts

---

### #21 — York and Dante
**Folder:** `york-and-dante`  
**Rating:** ⭐⭐⭐⭐⭐

#### Stack
| Technology | Version |
|------------|---------|
| React | 17.0.0 |
| TypeScript | 4.1.2 |
| Vite | 2.1.3 |
| GSAP | 3.9.1 |
| Locomotive Scroll | 4.1.4 |
| Splitting | 1.0.6 |
| ImagesLoaded | 4.1.4 |
| React Fast Marquee | 1.1.2 |
| Sass | 1.32.8 |

#### Standout Animations
- **Splitting library** — granular text splitting by char, word, line, and grid
- **Character scrambling animation** — random glyphs resolve into target text
- **Preloader with animated percentage counter**
- Full-screen overlay **menu animations**
- Staggered banner word reveals
- Gallery parallax depth
- Dedicated **alphabets animation** component for title sequences

#### Unique Highlights
- Character scrambling immediately draws attention
- **Most modular animation architecture** (`intro.ts`, `preloader.ts`, `reveal-text.ts`, etc.)
- Clean SCSS modules — top-tier CSS organization
- Well-crafted custom hooks: `useIntersectionObserver`, `useStateRef`, `useWindowWidth`

#### Difficulty: **Advanced**  
#### Best For: Luxury fashion, editorial portfolios, gallery-heavy designs

---

### #22 — Norrav Studio
**Folder:** `norrav-studio`  
**Rating:** ⭐⭐⭐⭐

#### Stack
- Next.js 15.4.6 + Turbopack
- React 19.1.0
- GSAP 3.13.0
- Lenis 1.0.42
- Motion 12.23.12
- Tailwind CSS 4
- TypeScript 5

#### Standout Animations
- **Lenis smooth scroll** wrapped in a `ScrollProvider` context
- **Animated stat counters**
- **Cursor-following hand SVG** icon
- Client logo ticker/marquee
- Custom `useUserActivity` hook tracking scroll and pointer state

#### Difficulty: **Advanced**  
#### Best For: Creative studios, design agencies, modern portfolios

---

### #23 — Crue Creative
**Folder:** `crue-creative`  
**Rating:** ⭐⭐⭐

#### Stack
- React 17.0.2
- GSAP 3.9.1
- Framer Motion 6.2.8
- Locomotive Scroll 4.1.4
- Styled Components 5.3.3

#### Standout Animations
- Locomotive Scroll + GSAP ScrollTrigger proxy
- AnimatePresence route transitions
- Video background hero
- 3-second delayed loader sequence

#### Difficulty: **Intermediate**  
#### Best For: Creative agencies, portfolios, fashion showcases

---

### #24 — Lagunitas 3D
**Folder:** `lagunitas-3d`  
**Rating:** ⭐⭐⭐

#### Stack
- Vanilla HTML/JS
- GSAP 3.11.2 + ScrollTrigger
- Locomotive Scroll 3.5.4
- RemixIcon

#### Standout Animations
- Floating and rotating beer bottle synced to scroll
- Layered parallax imagery
- Product-centric scroll narrative

#### Difficulty: **Intermediate**  
#### Best For: Beverage/food marketing, product storytelling

---

<a name="cat4"></a>
## Category 4 — Gaming
### `04-gaming/`

---

### #25 — Gaming Website GSAP
**Folder:** `gaming-website-gsap`  
**Rating:** ⭐⭐⭐⭐⭐

#### Stack
| Technology | Version |
|------------|---------|
| React | 19.2.4 |
| TypeScript | 6.0.2 |
| Vite | 8.0.0 |
| GSAP + @gsap/react | 3.14.2 |
| Tailwind CSS | 4.1.18 |
| React Icons | 5.3.0 |
| React Use | 17.5.1 |

#### Standout Animations
- **Hero video carousel** with GSAP scale transitions (4 hero videos)
- **5 feature videos** with preloading and loading state handling
- **AnimatedTitle** with character-level stagger effects
- **RoundedCorners** component using SVG clipping
- **Ambient audio loop** tied into the experience
- Pinned ScrollTrigger sections

#### Unique Highlights
- **TypeScript 6.0.2** — newest TypeScript version in the collection
- Bleeding-edge tooling: Vite 8.0.0 + Tailwind 4.1.18
- Combining 4 hero videos + 5 feature videos yields a cinematic feel
- Creative SVG clip-path rounded corners

#### Difficulty: **Intermediate**  
#### Best For: Gaming platforms, esports, entertainment, video-heavy SaaS

---

### #26 — Zentry Gaming Clone
**Folder:** `zentry-gaming-clone`  
**Rating:** ⭐⭐⭐⭐

#### Stack
- React 19.0.0 + Vite 6.2.0
- GSAP 3.12.7 + @gsap/react
- Tailwind CSS 3.4.17
- React Use + React Icons

#### Standout Animations
- **Text scrambling/glitch effects** on headlines
- **Gallery image grid** with staggered reveal animations
- Parallax story section
- Video carousel with animated previews

#### Unique Highlights
- Distinct cyberpunk aesthetic via text glitching
- More approachable codebase than #25 — great for learning

#### Difficulty: **Intermediate**  
#### Best For: Gaming, cyberpunk aesthetics, esports, modern web apps

---

<a name="cat5"></a>
## Category 5 — Hidden Gems
### `05-hidden-gems/`

---

### #27 — WebGL Barba Transitions
**Folder:** `webgl-barba-transitions`  
**Rating:** ⭐⭐⭐⭐⭐

#### Stack
| Technology | Version |
|------------|---------|
| Three.js | 0.131.3 |
| Barba.js | 2.9.7 |
| GSAP | 3.7.1 |
| ASSScroll | 2.0.2 |
| Dat.GUI | 0.7.7 |
| Parcel (GLSL support) | 2.0.0-rc.0 |

#### Standout Animations
- **Custom GLSL vertex + fragment shaders** powering page transitions
- **Barba.js AJAX routing** — seamless navigation without reloads
- **Persistent Three.js 3D scene** maintained across route transitions
- **ASSScroll** — virtualized smooth scrolling for peak performance
- **Dat.GUI** controls for live parameter tweaking during development
- Fluid image morphing and distortion effects

#### Unique Highlights
- **The only project pairing hand-written GLSL shaders with Barba.js**
- The continuous 3D scene bridges every page transition seamlessly
- Uses ASSScroll — a lesser-known but ultra-smooth alternative to Locomotive
- ⚠️ Note: Parcel setup requires Node v20 or lower

#### Difficulty: **Advanced**  
#### Best For: Flagship portfolios, creative agencies, WebGL experiments

---

### #28 — Awwward Rebuild 2
**Folder:** `awwward-rebuild-2`  
**Rating:** ⭐⭐⭐⭐

#### Stack
- Vanilla JS + SCSS
- GSAP 3.8.0
- Locomotive Scroll 4.1.3
- Curtains.js 8.1.3
- Three.js 0.135.0
- Draggabilly 2.3.0
- ImagesLoaded 4.1.4

#### Standout Animations
- **Curtains.js WebGL** distortion on hover and scroll
- **Draggabilly** physics-based drag interactions across the gallery
- **Modular SCSS architecture** — best CSS structure among vanilla builds
- **ImagesLoaded callbacks** ensuring accurate animation sequencing
- Staggered gallery grid reveals

#### Unique Highlights
- Tactile drag interactions differentiate the gallery from standard scrolling sites
- SCSS nested structure + Parcel mirrors modern workflows in a vanilla setup

#### Difficulty: **Advanced**  
#### Best For: Art galleries, photography portfolios, luxury e-commerce

---

### #29 — Scroll It Blender
**Folder:** `scroll-it-blender`  
**Rating:** ⭐⭐⭐⭐

#### Stack
- Vanilla HTML + Canvas API
- Vite 4.0.0
- GSAP 3.11.3 + ScrollTrigger

#### Standout Animations
- **179 WebP frame sequence** exported directly from Blender
- Lightweight, fast **Canvas 2D rendering**
- **ScrollTrigger snap** for frame-accurate playback
- GSAP animating frame index directly as an object property

#### Unique Highlights
- **The only project showcasing Blender renders as a WebP frame sequence**
- Remarkably concise codebase (~50 lines) with stunning visual output
- WebP format loads significantly faster than PNG sequences

#### Difficulty: **Intermediate**  
#### Best For: 3D animation playback, hardware demos, scroll-driven storytelling

---

### #30 — Jesko Jets Scroll
**Folder:** `jesko-jets-scroll`  
**Rating:** ⭐⭐⭐

#### Stack
- Next.js 16.1.1 + React 19.2.3
- GSAP 3.14.2 + @gsap/react
- Framer Motion 12.23.26
- Lenis 1.3.17
- Lucide React
- Tailwind CSS 4

#### Standout Animations
- App-wide smooth scrolling via `LenisProvider` context
- Layered parallax sky and cloud backgrounds
- Floating element components
- Next.js 16 with React Compiler enabled

#### Difficulty: **Intermediate-Advanced**  
#### Best For: Luxury automotive, aviation, premium brand websites

---

### #31 — Fanta Beverage
**Folder:** `fanta-beverage`  
**Rating:** ⭐⭐⭐

#### Stack
- Vanilla HTML/CSS/JS
- GSAP 3.12.2 + ScrollTrigger
- RemixIcon

#### Standout Animations
- Floating bottle, oranges, and leaves choreography
- Scroll-driven product reveal sections
- Bold color-themed section transitions

#### Difficulty: **Beginner-Intermediate**  
#### Best For: Beverage marketing, vanilla JS learning, simple scroll animations

---

<a name="compare"></a>
## Full Comparison Table (Core Collection)

| # | Project | Framework | 3D | Animation | Scroll Tech | Difficulty | Rating |
|---|---------|-----------|-----|-----------|-------------|------------|--------|
| 1 | Zentry SOTM | React+Vite | CSS 3D | GSAP+ST | GSAP | Advanced | ⭐⭐⭐⭐⭐ |
| 2 | Fizzi 3D Soda | Next.js | Three.js/R3F | GSAP | Lenis | Expert | ⭐⭐⭐⭐⭐ |
| 3 | CyberFiction | Vanilla | Canvas/WebGL | GSAP+ST | Locomotive | Advanced | ⭐⭐⭐⭐⭐ |
| 4 | Gentlerain | Vanilla | Three.js | GSAP | Lenis | Int-Adv | ⭐⭐⭐⭐ |
| 5 | Ochi Design | Next.js | CSS 3D | GSAP+Framer | Locomotive | Int-Adv | ⭐⭐⭐⭐ |
| 6 | Rejouice | Vanilla | — | GSAP+ST | Locomotive | Int | ⭐⭐⭐⭐ |
| 7 | Capsule Moyra | React | — | GSAP+Split | Lenis | Int-Adv | ⭐⭐⭐⭐ |
| 8 | Magma Canvas | Vanilla | Canvas | GSAP+ST | Locomotive | Int-Adv | ⭐⭐⭐⭐ |
| 9 | Two Good Co | Vanilla | — | GSAP+ST | Locomotive | Int | ⭐⭐⭐ |
| 10 | Truus | Next.js | — | GSAP | Lenis | Beg-Int | ⭐⭐⭐ |
| 11 | Splyt | React+TS | — | GSAP+SS | ScrollSmoother | Int | ⭐⭐⭐ |
| 12 | Rejouice 2 | Vanilla | — | GSAP+ST | Locomotive | Int | ⭐⭐⭐ |
| 13 | WebGL Rebuild | Vanilla | Curtains.js | GSAP | Locomotive | Advanced | ⭐⭐⭐⭐ |
| 14 | Lightship | Vanilla | Canvas frames | GSAP | Locomotive | Int | ⭐⭐⭐ |
| 15 | iPhone 15 Pro | React | Three.js/R3F | GSAP | — | Advanced | ⭐⭐⭐⭐⭐ |
| 16 | MacBook 3D | React | Three.js/R3F | GSAP | — | Advanced | ⭐⭐⭐⭐⭐ |
| 17 | AirPods Pro | Vanilla | Canvas | ScrollMagic | — | Int | ⭐⭐⭐ |
| 18 | Glass 3D | Solid.js | Three.js | GSAP | — | Advanced | ⭐⭐⭐⭐⭐ |
| 19 | Adidas | Next.js | Three.js/R3F | GSAP | — | Advanced | ⭐⭐⭐⭐⭐ |
| 20 | Wibe Fashion | React | — | GSAP+Framer | Locomotive | Int | ⭐⭐⭐⭐ |
| 21 | York & Dante | React+TS | — | GSAP+Split | Locomotive | Advanced | ⭐⭐⭐⭐⭐ |
| 22 | Norrav Studio | Next.js | — | GSAP+Motion | Lenis | Advanced | ⭐⭐⭐⭐ |
| 23 | Crue Creative | React | — | GSAP+Framer | Locomotive | Int | ⭐⭐⭐ |
| 24 | Lagunitas 3D | Vanilla | CSS | GSAP+ST | Locomotive | Int | ⭐⭐⭐ |
| 25 | Gaming GSAP | React+TS | — | GSAP+ST | ScrollTrigger | Int | ⭐⭐⭐⭐⭐ |
| 26 | Zentry Gaming | React | — | GSAP+ST | ScrollTrigger | Int | ⭐⭐⭐⭐ |
| 27 | WebGL Barba | Vanilla | Three.js/GLSL | GSAP | ASSScroll | Advanced | ⭐⭐⭐⭐⭐ |
| 28 | Awwward Rebuild 2 | Vanilla | Curtains.js | GSAP | Locomotive | Advanced | ⭐⭐⭐⭐ |
| 29 | Scroll Blender | Vanilla | Canvas/Blender | GSAP+ST | — | Int | ⭐⭐⭐⭐ |
| 30 | Jesko Jets | Next.js | — | GSAP+Framer | Lenis | Int-Adv | ⭐⭐⭐ |
| 31 | Fanta | Vanilla | — | GSAP+ST | — | Beg-Int | ⭐⭐⭐ |

---

<a name="recommend"></a>
## Selection Recommendations by Goal

### Premium Agency / Studio Website
→ **Rejouice Agency** + **Ochi Design** + **York & Dante**

### 3D Product Showcase
→ **Fizzi 3D Soda** + **MacBook 3D** + **iPhone 15 Pro** + **Adidas Awwwards**

### Pure, Deep WebGL Experience
→ **WebGL Barba Transitions** + **Glass 3D Landing** + **CyberFiction**

### Gaming / Entertainment
→ **Gaming Website GSAP** + **Zentry SOTM** + **Zentry Gaming Clone**

### Fashion / Lifestyle
→ **Wibe Fashion Studio** + **York & Dante** + **Adidas Awwwards**

### Quick Start (Beginner-Friendly)
→ **Fanta Beverage** → **Two Good Co** → **Lagunitas** → **Rejouice 2**

### Top 5 Across This Section
1. **Zentry SOTM** — Most complete and inspiring
2. **Fizzi 3D Soda** — Best 3D product experience
3. **MacBook 3D Landing** — Highest-quality Three.js codebase
4. **WebGL Barba** — Rarest technical implementation
5. **York & Dante** — Best text animations and cleanest code architecture

---

<a name="cat6"></a>
## Category 6 — Modern SaaS / Startup
### `06-saas-modern/`

---

### #1 — Elementis Clone (SOTD)
**Folder:** `elementis-clone`  
**Rating:** ⭐⭐⭐⭐⭐  
**Stack:** Next.js 14, Framer Motion 11, GSAP 3, Tailwind CSS  
**Highlights:** Clone of the Awwwards SOTD Elementis website featuring fluid entrance animations, refined button hover states, and a complete modern layout.

---

### #2 — Elementis (Neovimmer Version)
**Folder:** `elementis-neovimmer`  
**Rating:** ⭐⭐⭐⭐⭐  
**Stack:** Next.js 16, Motion v12, Lenis 1.3, Tailwind v4  
**Highlights:** Upgraded build of the Elementis site running on cutting-edge tooling — Next.js 16, Tailwind v4, and Motion (the next generation of Framer Motion).

---

### #3 — Aurora Landing (Next.js)
**Folder:** `aurora-landing-nextjs`  
**Rating:** ⭐⭐⭐⭐⭐  
**Stack:** Next.js, Tailwind CSS, Framer Motion  
**Highlights:** Animated aurora/gradient mesh background, smooth reveal animations, and a sleek dark theme — ideal as a SaaS template.

---

### #4 — Raft SaaS Landing
**Folder:** `raft-saas-gsap`  
**Rating:** ⭐⭐⭐⭐  
**Stack:** Next.js, GSAP, Framer Motion, Styled Components  
**Highlights:** Premium dark-mode SaaS landing page combining GSAP timelines with crisp Framer Motion micro-interactions.

---

### #5 — Brainwave AI Landing
**Folder:** `brainwave-ai-landing`  
**Rating:** ⭐⭐⭐⭐  
**Stack:** React, Tailwind, Framer Motion  
**Highlights:** Modern AI SaaS landing page built around a sleek dark gradient aesthetic.

---

### #6 — Supadupa Clone
**Folder:** `supadupa-clone`  
**Rating:** ⭐⭐⭐⭐  
**Stack:** Next.js 14, GSAP, Lenis, Swiper, next-intl  
**Highlights:** SaaS landing page featuring smooth Lenis scrolling, Swiper carousels, and built-in internationalization (`i18n`).

---

### #7 — GitHub Clone (Framer)
**Folder:** `github-clone-framer`  
**Rating:** ⭐⭐⭐  
**Stack:** Next.js, Framer Motion, Tailwind  
**Highlights:** Recreation of the GitHub landing page enhanced with Framer Motion animations.

---

### #8 — Maxime Heckel Blog
**Folder:** `maxime-blog`  
**Rating:** ⭐⭐⭐⭐⭐  
**Stack:** Next.js 15, React Three Fiber, Three.js, Motion v12, `@ai-sdk`  
**Highlights:** Full-featured technical blog with interactive 3D WebGL backgrounds, AI SDK integration, and a cohesive design system.  
**Note:** Large-scale architecture requiring full environment setup (Supabase, etc.).

---

<a name="cat7"></a>
## Category 7 — Latest Batch
### `07-new-batch/`

---

### #1 — GTA VI Landing (JS Mastery)
**Folder:** `gta-vi-landing-jsm`  
**Rating:** ⭐⭐⭐⭐⭐  
**Stack:** React, GSAP ScrollTrigger, SplitText, Tailwind CSS  
**Port:** `3090`  
**Highlights:** Cinematic scroll-driven recreation of the GTA VI promotional site featuring scroll-synced video playback, SplitText reveals, parallax depth layers, and image masking. One of the most GSAP-packed projects on GitHub.

---

### #2 — LAZAREV Agency Clone
**Folder:** `lazarev-agency-clone`  
**Rating:** ⭐⭐⭐⭐⭐  
**Stack:** HTML, CSS, JS, GSAP, Locomotive Scroll  
**Port:** `3080`  
**Highlights:** Clone of the award-winning LAZAREV agency website with smooth scrolling, GSAP timelines, and cinematic background video.

---

### #3 — Obys Agency (Shery.js)
**Folder:** `obys-agency-sheryjs`  
**Rating:** ⭐⭐⭐⭐⭐  
**Stack:** HTML, CSS, JS, GSAP, Locomotive Scroll, Shery.js  
**Port:** `3081`  
**Highlights:** Clone of `obys.agency` utilizing Shery.js — a rare animation library tailored for magnetic effects and fluid visual distortions.

---

### #4 — Refokus Clone
**Folder:** `refokus-clone`  
**Rating:** ⭐⭐⭐⭐  
**Stack:** React, Vite, GSAP, Tailwind CSS  
**Port:** `3084`  
**Highlights:** Clean recreation of Refokus.com showcasing minimalist agency design paired with smooth scroll animations.

---

### #5 — Supahfunk WebGL Carousel
**Folder:** `supahfunk-webgl-carousel`  
**Rating:** ⭐⭐⭐⭐⭐  
**Stack:** React, OGL (WebGL), GLSL shaders, postprocessing  
**Port:** `3089`  
**Highlights:** WebGL carousel featuring GLSL scroll-distortion shaders — mirroring advanced Codrops demos using lightweight OGL instead of Three.js.

---

### #6 — Barba.js Page Transitions
**Folder:** `barba-page-transitions`  
**Rating:** ⭐⭐⭐⭐  
**Stack:** HTML, CSS, JavaScript, Barba.js, GSAP  
**Port:** `3082`  
**Highlights:** Clean demonstration of seamless AJAX page transitions powered by Barba.js and GSAP.

---

### #7 — Audio-Reactive Particles 3D
**Folder:** `audio-particles-3d`  
**Rating:** ⭐⭐⭐⭐⭐  
**Stack:** Vite, Three.js/WebGL, Web Audio API  
**Port:** `3086`  
**Highlights:** Real-time 3D particle system reacting dynamically to audio frequencies via the Web Audio API and Three.js/WebGL.

---

### #8 — Linear Homepage (GSAP)
**Folder:** `linear-homepage-gsap`  
**Rating:** ⭐⭐⭐⭐  
**Stack:** Next.js, GSAP, Tailwind CSS  
**Port:** `3087`  
**Highlights:** Dark, crisp recreation of the Linear.app homepage animated with GSAP.

---

### #9 — SolidJS 3D Glass Landing
**Folder:** `solidjs-glass-3d`  
**Rating:** ⭐⭐⭐⭐⭐  
**Stack:** Solid.js 1.8, Three.js r161, GSAP 3.12 + ScrollTrigger, simplex-noise  
**Port:** `3095`  
**Highlights:** Prismatic 3D glass refraction running on Solid.js — an unusually rare stack combination featuring a magnetic cursor and scroll choreography.

---

### #10 — Svelte Agency Template (GSAP)
**Folder:** `svelte-agency-gsap`  
**Rating:** ⭐⭐⭐⭐⭐  
**Stack:** Svelte 5, GSAP 3, Tailwind CSS v4  
**Port:** `3098`  
**Highlights:** Rare Svelte 5 creative agency template showcasing spatial typography, sticky GSAP grids, parallax marquees, and a glassy mobile nav.

---

### #11 — Apple Vision Pro (Canvas)
**Folder:** `apple-vision-pro-canvas`  
**Rating:** ⭐⭐⭐⭐  
**Stack:** HTML, CSS, JS, Canvas API, GSAP, Locomotive Scroll  
**Port:** `3083`  
**Highlights:** Apple Vision Pro page featuring frame-by-frame scroll-scrubbed Canvas animation similar to CyberFiction.

---

<a name="compare"></a>
## Master Comparison Table — Top 20 Projects

| Project | Category | Rating | Unique Technology | Difficulty |
|---------|----------|--------|-------------------|------------|
| GTA VI Landing (JSM) | 07 | ⭐⭐⭐⭐⭐ | Cinematic scroll + SplitText | Medium |
| Zentry SOTM | 01 | ⭐⭐⭐⭐⭐ | Clip-path polygons + R3F | Medium |
| Fizzi 3D Soda | 01 | ⭐⭐⭐⭐⭐ | 3D can + Prismic CMS | Hard |
| iPhone 15 (JSM) | 02 | ⭐⭐⭐⭐⭐ | WebGi 3D model + GSAP video | Hard |
| Supahfunk WebGL | 07 | ⭐⭐⭐⭐⭐ | OGL + custom GLSL shaders | Very Hard |
| Audio Particles 3D | 07 | ⭐⭐⭐⭐⭐ | Web Audio API + Three.js | Hard |
| SolidJS Glass 3D | 07 | ⭐⭐⭐⭐⭐ | Glass refraction + Solid.js | Hard |
| Svelte Agency | 07 | ⭐⭐⭐⭐⭐ | Svelte 5 + GSAP + Tailwind v4 | Medium |
| LAZAREV Clone | 07 | ⭐⭐⭐⭐⭐ | Locomotive + GSAP agency | Easy |
| Obys (Shery.js) | 07 | ⭐⭐⭐⭐⭐ | Shery.js magnetic effects | Easy |
| WebGL Barba | 05 | ⭐⭐⭐⭐⭐ | WebGL distortion page transitions | Hard |
| Bizarro WebGL Gallery | 05 | ⭐⭐⭐⭐⭐ | OGL infinite scroll gallery | Hard |
| MacBook GSAP (JSM) | 02 | ⭐⭐⭐⭐⭐ | Three.js + GSAP scroll | Hard |
| Elementis (Neovimmer) | 06 | ⭐⭐⭐⭐⭐ | Motion v12 + Next.js 16 | Medium |
| Aurora Landing | 06 | ⭐⭐⭐⭐⭐ | Animated gradient mesh | Easy |
| Bruno Folio 2019 | 05 | ⭐⭐⭐⭐⭐ | Cannon.js 3D physics | Hard |
| CyberFiction Canvas | 01 | ⭐⭐⭐⭐⭐ | Canvas frame scroll | Medium |
| R3F Atmos | 05 | ⭐⭐⭐⭐⭐ | R3F postprocessing Awwwards | Hard |
| Gentlerain WebGL | 01 | ⭐⭐⭐⭐⭐ | Three.js rain shader | Hard |
| Maxime Blog | 06 | ⭐⭐⭐⭐⭐ | R3F + AI SDK + full stack | Very Hard |

---

<a name="recommend"></a>
## Selection Recommendations

### Best WebGL Visuals
→ **Supahfunk WebGL Carousel** + **Bizarro WebGL Gallery** + **WebGL Barba Transitions**

### Strongest GSAP Implementations
→ **GTA VI Landing (JSM)** + **LAZAREV Clone** + **Obys Agency Sheryjs**

### Best 3D Product Showcases
→ **iPhone 15 JSM** + **MacBook GSAP JSM** + **Apple Vision Pro Canvas** + **SolidJS Glass 3D**

### Gaming / Entertainment
→ **Gaming Website GSAP** + **Zentry SOTM** + **Sanidhyy Game Website**

### Fashion / Lifestyle
→ **Wibe Fashion Studio** + **York & Dante** + **Adidas Awwwards**

### Modern SaaS / Startups
→ **Elementis Neovimmer** + **Aurora Landing** + **Raft SaaS GSAP**

### Quick Start (Beginner-Friendly)
→ **LAZAREV Clone** → **Obys Agency** → **Ajay GSAP Awwwards** → **Barba Transitions**

### Rare Tech Stacks You Won't Easily Find Elsewhere
1. **Svelte 5 + GSAP** → `svelte-agency-gsap` (very rare)
2. **SolidJS + Three.js** → `solidjs-glass-3d` (very rare)
3. **OGL + GLSL** → `supahfunk-webgl-carousel` + `bizarro-webgl-gallery`
4. **Audio-reactive WebGL** → `audio-particles-3d`
5. **Barba.js transitions** → `barba-page-transitions` + `webgl-barba-transitions`

### Overall Top 5 in the Entire Collection
1. **GTA VI Landing (JSM)** — Most complete cinematic scroll experience on GitHub
2. **Supahfunk WebGL Carousel** — Rarest WebGL carousel technique
3. **Bizarro WebGL Gallery** — Codrops-quality infinite gallery
4. **iPhone 15 JSM** — Best Apple product clone (5k+ stars)
5. **SolidJS Glass 3D** — Most striking 3D glass effect on a rare framework

---
