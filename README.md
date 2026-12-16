# Rajputana Grand Palace

<div align="center">

[![Next.js](https://img.shields.io/badge/Next.js-16.2.10-000000?style=flat&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2.4-61DAFB?style=flat&logo=react)](https://react.dev/)
[![GSAP](https://img.shields.io/badge/GSAP-3.15-88CE02?style=flat&logo=greensock)](https://gsap.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat&logo=tailwindcss)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat&logo=typescript)](https://www.typescriptlang.org/)
[![Lenis](https://img.shields.io/badge/Lenis-1.3.25-000000?style=flat)](https://lenis.darkroom.engineering/)
[![License](https://img.shields.io/badge/license-MIT-blue?style=flat)]()

A luxury heritage hotel & cafe website — a cinematic single-page interactive experience. The visitor enters through a scroll-driven image sequence (600 frames rendered on Canvas) before the page unlocks into a full GSAP-animated landing page with Lenis smooth scrolling.

[Features](#features)  •  [Architecture](#architecture-overview)  •  [Tech Stack](#tech-stack)  •  [Getting Started](#getting-started)  •  [Project Structure](#project-structure)

</div>

---

## Features

- **Cinematic Hero** — Scroll-locked 600-frame WebP sequence rendered on Canvas 2D with smooth lerp interpolation
- **Mouse Parallax** — Subtle depth effect on the image sequence driven by pointer position
- **GSAP ScrollTrigger** — Char-by-char text reveals, fade-ins, scale-ins, and clip-path reveals across 9 content sections
- **Lenis Smooth Scrolling** — Butter-smooth scrolling with ScrollTrigger integration, activated after hero completion
- **Glassmorphism UI** — Backdrop-blur navbar, magnetic "Click to Enter" button, frosted reservation form
- **Rajasthani-Inspired Palette** — Deep charcoal, warm ivory, muted royal gold — intentionally desaturated for a timeless feel
- **Fully Responsive** — Adaptive grid layouts from mobile to 4K, DPR-aware Canvas rendering
- **Performance Optimized** — Frame preloading (±30 cache window), lazy-loaded images, memory-managed texture eviction

---

## Architecture Overview

The site is a single-page application (`app/page.tsx`, `'use client'`) with no routing. The experience is split into two phases:

| Phase | Description |
|---|---|
| **Hero** | Scroll-locked cinematic intro driven by a Canvas-rendered image sequence |
| **Landing** | Normal scrolling (via Lenis) through 9 content sections, each with GSAP ScrollTrigger animations |

A `useLenis` hook manages smooth scrolling, kept stopped during the hero and started after completion via the `onComplete` callback.

---

## Hero Experience

### Scroll-Lock Mechanism

When the user clicks "Click to Enter", the body scroll position is captured and the page is locked via:

```ts
scrollYRef.current = window.scrollY
document.body.style.position = 'fixed'
document.body.style.top = `-${scrollYRef.current}px`
document.body.style.width = '100%'
```

This is more reliable than `overflow: hidden` because it prevents the browser from accumulating scroll intent or allowing rubber-band overscroll.

### Frame Sequence Engine

`FramePlayer.tsx` renders the 600-frame WebP sequence on a 2D Canvas context:

- **Lerp-based interpolation**: `displayRef.current` is lerped toward `targetRef.current` at `LERP_SPEED = 0.06` per frame, producing smooth camera-like motion even when scroll input is choppy.
- **Preload manager**: Frames within ±30 of the current position are preloaded into a `Map<number, HTMLImageElement>` cache. Frames beyond 80 positions away are evicted to control memory (~55KB per frame x 60 cached = ~3.3MB).
- **Mouse parallax**: Pointer position drives a GSAP-tweened offset applied to `drawImage()` source coordinates (`PARALLAX_FACTOR = 0.02`), creating a subtle depth effect.
- **DPR-aware**: Canvas dimensions are multiplied by `devicePixelRatio` and CSS-sized to viewport for crisp rendering on Retina displays.
- **Cover fill**: Each frame is drawn with `drawImage()` cropping to maintain aspect-ratio fill, equivalent to `object-fit: cover`.

Phase states: `idle` (overlay visible) -> `playing` (sequence active) -> `outro` (fade transition) -> `done` (scroll unlocked).

### Completion Flow

Completion is detected from the **displayed** frame, not the **target** frame:

```ts
// FramePlayer.tsx — inside requestAnimationFrame render()
if (!completedRef.current && displayRef.current >= COMPLETION_THRESHOLD) {
  completedRef.current = true
  onLastFrameRef.current?.()
}
```

`COMPLETION_THRESHOLD = 598` (TOTAL_FRAMES - 2). This ensures the user has visually seen ~99.7% of the sequence before anything happens. When `onLastFrameReached` fires, Hero transitions to `outro`:

1. GSAP fades the title and scroll-hint to `opacity: 0` over 500ms.
2. After 800ms, the body position is restored, phase moves to `done`, and `onComplete()` is called.

### Scroll Unlock

In the `done` phase, body styles are cleared and scroll position is restored:

```ts
document.body.style.position = ''
document.body.style.top = ''
document.body.style.width = ''
window.scrollTo(0, scrollYRef.current)
```

The parent page then starts Lenis after 100ms (`setTimeout(() => startLenis(), 100)`), enabling smooth-scroll for the content sections.

---

## Section Design

### Section Layout

Each section follows a consistent structure via `SectionLayout.tsx`:

```
SectionLayout (overflow-hidden, dual radial gradient overlays)
  +-- max-w-7xl mx-auto px-6 lg:px-12
       +-- SectionHeading
       |    +-- label ( — Label, uppercase, gold/50, 10px tracking)
       |    +-- title (char-by-char GSAP reveal, rotateX: -20 -> 0)
       |    +-- description (fade reveal, y: 15 -> 0)
       +-- Content (FadeIn sub-components, ImageShowcase, custom grids)
```

Sections alternate backgrounds:
- `charcoal` (`#111111`) — default
- `alt` (`#1A1A1A`) — heritage, cafe, experiences, testimonials
- `walnut` (`#1A1512`) — dining section

Every section is separated by a `Divider` — a full-width gradient line from `transparent` through `rgba(200, 169, 106, 0.06)` back to `transparent`.

### Animations

| Component | Animation | GSAP Trigger |
|---|---|---|
| `SectionHeading` title | Char-by-char: `y: 50 -> 0`, `rotateX: -20 -> 0`, `opacity: 0 -> 1`, stagger 0.015s | `ScrollTrigger top 80%` |
| `SectionHeading` label/desc | Fade in: `y: 15 -> 0`, stagger 0.1s | `ScrollTrigger top 80%` |
| `FadeIn` wrapper | `y: 24 -> 0`, `opacity: 0 -> 1`, customizable delay | `ScrollTrigger top 88%` |
| `ImageShowcase` | Scale from 1.15 -> 1 + `clipPath: inset(0 100% 0 0) -> inset(0 0% 0 0)` | `ScrollTrigger top 85%` |
| `StatItem` stagger | `y: 30 -> 0`, stagger 0.12s | manual GSAP in `HeritageSection` |
| `GalleryGrid` | `scale: 0.92 -> 1`, stagger 0.05s | manual GSAP |
| Suite cards | `hover:-translate-y-1` lift, image `hover:scale-105` | CSS |
| All external images | `loading="lazy"` | browser native |

All GSAP timelines use `toggleActions: 'play none none reverse'` so re-scrolling up plays animations in reverse.

### Section Layouts

| Section | Layout Pattern |
|---|---|
| **About** | 2-column grid: text left (heading + 3 detail cards), image right (4:5 portrait with decorative gold inset box) |
| **Heritage** | Center heading, 3-column stat grid with gold dividers, full-width 21:9 architecture image |
| **Suites** | 3-column card grid (md:2, lg:3). Each card: image (4:3), subtitle, title, description, feature tags, price bar |
| **Cafe** | 5-column split: 2 cols for chef profile + vertical image, 3 cols for menu item list |
| **Dining** | Walnut background. 2-column: image left, menu cards right. Gold-tinted cards with price alignment |
| **Experiences** | 5-column card grid (md:2, lg:3, xl:5). Icon + title + description per card. Lift on hover |
| **Gallery** | 4-column masonry: 2 spanning items (2x2), 1 spanning double-width. Staggered scale-in |
| **Testimonials** | 3-column card grid. Star ratings, italic quotes, author + location |
| **Reservation** | Centered glassmorphism form. 2-col + 3-col input grid. Gold submit button |
| **Footer** | 12-col grid: brand (5), nav (2), contact (2), newsletter (3). Gold social icons. Subscribe input |

### Typography & Color

| Token | Value | Usage |
|---|---|---|
| Serif font | `Playfair Display` | Display headings |
| Sans font | `Inter` | Body, navigation, labels |
| `charcoal` | `#111111` | Primary background |
| `charcoal-alt` | `#1A1A1A` | Alternate section background |
| `ivory` | `#F7F4EE` | Primary text (at 85% opacity) |
| `gold` | `#C8A96A` | Primary accent — muted royal gold |
| `gold-light` | `#D4B87A` | Hover states, highlights |
| `sandstone` | `#DCC8A1` | Secondary accent |
| `walnut` | `#4A3425` | Dining section background |
| `bronze` | `#8B7355` | Muted decorative elements |
| `stone` | `#A89F91` | Disabled/muted text |
| `stone-dark` | `#6B6560` | Low-priority text |

The palette draws from Rajasthani heritage: **Deep Charcoal** as the canvas (like midnight stone), **Warm Ivory** for readable text (cream of marble), **Royal Gold** for accents (sunlight on gilded domes). Every color value is intentionally desaturated to feel timeless rather than flashy.

### Navigation

Glassmorphism navbar (`Navigation.tsx`) fixed at the top:
- Hidden during hero phase (`opacity: 0`, `translateY(-40px)`)
- Slides down with GSAP `power3.out` after hero unlock
- `backdrop-blur-xl` with `rgba(17, 17, 17, 0.75)` background
- Gold border-bottom at `0.06` opacity
- Hover underline animation on nav links
- Logo: "Rajputana" serif with gold first letter
- Mobile hamburger menu button (visible below `md`)

### Hero Overlay

- Magnetic "Click to Enter" button: tracks pointer position with GSAP at 0.12x offset, spring-back on pointer leave
- Gradient overlay: `rgba(17, 17, 17, 0.7)` with `backdrop-filter: blur(4px)`
- Brand text in palette colors during sequence playback
- Gold-tinted scroll hints and outro text

### Interactive Elements

| Element | Behavior |
|---|---|
| Buttons | Gold border on hover, smooth `duration-500` transition |
| Cards | `hover:-translate-y-1` lift, image `hover:scale-105`, gold border on hover |
| Navigation links | Gold underline on hover, `transition-all duration-300` |
| Gallery items | `hover:scale-105` zoom, staggered scale-in reveal |
| Footer social icons | Circular borders, hover: gold tint |
| Testimonial stars | Gold for filled, `rgba(247,244,238,0.04)` for empty |

### Sections

1. **About** — Palace image + heritage detail cards (Legacy of Honour, Royal Court, Modern Renaissance).
2. **Heritage** — Stats grid (2,000 artisans / 15 years / 1887) + full-width architecture image.
3. **Suites** — 3 room cards with image, features, and pricing (Maharaja Suite, Royal Chamber, Garden Pavilion).
4. **Cafe** — Chef profile + menu list (Saffron Latte, Rose Petal Croissant, Maharaja's Blend, Pistachio Baklava).
5. **Dining** — Royal Thali and Heritage Tasting menus with gold-accented cards.
6. **Experiences** — 5-column grid: Royal Spa, Infinity Pool, Heritage Walk, Sunset Sitar, Royal Celebrations.
7. **Gallery** — 2x4 masonry grid with spanning items, hover zoom.
8. **Testimonials** — 3 testimonial cards with star ratings, fade-in stagger.
9. **Reservation** — Glassmorphism form with gold button.
10. **Footer** — Logo, nav links, contact (address/phone/email/Instagram), copyright.

---

## Tech Stack

| Category | Technology | Purpose |
|---|---|---|
| **Framework** | Next.js 16.2.10 | App Router, static prerendering |
| **UI** | React 19.2.4 | Server & Client Components |
| **Animation** | GSAP 3.15 | ScrollTrigger, text reveals, parallax, timeline animations |
| **Scrolling** | Lenis 1.3.25 | Smooth scrolling after hero unlock |
| **Styling** | Tailwind CSS 4 | Utility-first styling, `@theme` design tokens |
| **Graphics** | Canvas 2D API | Image sequence renderer (no WebGL/Three.js) |
| **Language** | TypeScript 5 | Type safety throughout |

---

## Project Structure

```
src/
+-- app/
|   +-- globals.css          # Tailwind v4 theme, design tokens, keyframes
|   +-- layout.tsx           # Root layout, Google Fonts, metadata
|   +-- page.tsx             # Single page: Hero + 9 sections + footer
+-- components/
|   +-- Hero/
|   |   +-- FramePlayer.tsx  # Canvas renderer, preloader, lerper, parallax
|   |   +-- Hero.tsx         # State machine, magnetic button, wheel handler, scroll lock
|   +-- Navigation.tsx       # Glassmorphism navbar with hide/show after hero
|   +-- SectionLayout.tsx    # Section wrapper, heading, FadeIn, ImageShowcase, Divider
|   +-- ui/                  # Legacy UI components (not currently used)
|       +-- GlassCard.tsx
|       +-- ScrollReveal.tsx
|       +-- SectionHeading.tsx
|       +-- TextReveal.tsx
+-- data/
|   +-- hotel.ts             # All content data (rooms, cafe, dining, etc.)
+-- hooks/
|   +-- useLenis.ts          # Lenis lifecycle + ScrollTrigger integration
|   +-- useMousePosition.ts  # Pointer tracking hook
+-- lib/
    +-- utils.ts             # lerp, clamp, mapRange, cn helpers
public/
+-- frames/
|   +-- frame0001.webp
|   +-- ...
|   +-- frame0600.webp       # 600 WebP frames from hotel.mp4
+-- hotel.mp4                # Source video (2.1 MB)
```

---

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Lint
npm run lint
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Build & Lint

```bash
npm run build    # Compiles, type-checks, and generates static pages
npm run lint     # ESLint with React hooks rules
```

The current build produces:

```
Route (app)
+-- o /
+-- o /_not-found

o  (Static)  prerendered as static content
```

---

## Key Design Decisions

1. **Canvas over `<video>`**: A 600-frame WebP sequence on Canvas gives pixel-level control over frame progression, reverse playback, and smooth lerp interpolation. No browser video decoding quirks.

2. **`position: fixed` over `overflow: hidden`**: Fixed positioning fully prevents any scroll accumulation during lock. `overflow: hidden` can allow rubber-band overscroll on some platforms and may let the browser queue scroll events.

3. **Completion from displayed frame**: Detecting completion in the RAF loop (when `displayRef.current` reaches the threshold) rather than from the target frame eliminates the lerp-lag discrepancy that caused premature unlocking.

4. **Lenis after hero**: Lenis is kept stopped during the hero so it doesn't compete with the manual wheel handler. It starts 100ms after unlock with a brief delay for ScrollTrigger recalculation.

5. **Magnetic button effect**: The "Click to Enter" button uses a `pointermove` event listener that tracks cursor position relative to the button center and applies GSAP `x`/`y` transforms at 0.12x multiplier. On `pointerleave`, the button springs back with `power2.out` easing.

6. **Glassmorphism navbar**: Fixed navbar uses `rgba(17, 17, 17, 0.75)` with `backdrop-filter: blur(20px)` and a gold-tinted border. It starts hidden (`translateY(-40px)`, `opacity: 0`) during the hero, then slides down via GSAP after unlock.

7. **Color palette redesign**: Replaced Tailwind defaults with a custom Rajasthani-inspired palette: Deep Charcoal (`#111111`) for backgrounds, Warm Ivory (`#F7F4EE`) for text, Royal Gold (`#C8A96A`) for accents. All colors intentionally desaturated for a timeless, premium feel.

8. **External CDN images**: Unsplash URLs provide high-resolution luxury-theme images without bloating the repo. The `next.config.ts` remote pattern allows easy migration to `next/image` if needed.

---

<div align="center">

Built with Next.js, React, GSAP, Lenis & Tailwind CSS

</div>
