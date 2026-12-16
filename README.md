# Rajputana Grand Palace

*Where Royalty Finds Its Home — Jaipur, Est. 1887*

An interactive web experience for **Rajputana Grand Palace**, a luxury heritage hotel, patisserie, and dining destination set along Amber Road in Jaipur. Instead of opening directly onto a standard marketing page, visitors first enter through a scroll-scrubbed 600-frame palace sequence rendered on HTML5 Canvas before unlocking the full editorial showcase.

---

## How the Experience Unfolds

### 1. The Threshold (`Hero` & `FramePlayer`)
- Visitors arrive on a dark, veiled entry screen featuring a magnetic **"Click to Enter"** trigger (`src/components/Hero/Hero.tsx`).
- Entering pins the viewport (`position: fixed` scroll lock) and hands wheel input directly to `FramePlayer` (`src/components/Hero/FramePlayer.tsx`), which scrubs across `public/frames/frame0001.webp` – `frame0600.webp` on a DPR-scaled 2D canvas.
- Motion is smoothed with linear interpolation (`LERP_SPEED = 0.06`) and subtle pointer-driven horizontal parallax (`PARALLAX_FACTOR = 0.02`), while a sliding ±30-frame cache preloads nearby frames and evicts frames beyond 80 positions.
- Once the displayed frame reaches the final threshold (`598`), the title fades out, the scroll lock clears, and smooth scrolling wakes up.

### 2. The Palace Showcase (`src/app/page.tsx`)
After unlock, `useLenis` (`src/hooks/useLenis.ts`) pairs **Lenis** smooth scrolling with **GSAP ScrollTrigger** across the page's editorial chapters, framed by the fixed glassmorphic `Navigation` bar (`src/components/Navigation.tsx`):

- **Welcome & Heritage** — Palace story, artisan milestones (`2,000` artisans, `15` years, `1887`), and Indo-Saracenic Revival architecture.
- **Royal Suites** — *Maharaja Suite*, *Royal Chamber*, and *Garden Pavilion* with nightly tariffs and bespoke amenities.
- **The Marble Arch Café** — Signature creations (*Saffron Latte*, *Rose Petal Croissant*, *Maharaja's Blend*, *Pistachio Baklava*) curated by Executive Pastry Chef Ananya Rathore.
- **The Golden Thali Experience** — 24-course *Royal Thali* and 18-course *Heritage Tasting* menus on a warm walnut backdrop.
- **Experiences, Gallery & Testimonials** — Stepwell spa, Aravalli infinity pool, heritage walks, sunset sitar performances, masonry gallery, and guest notes.
- **Enquiry & Concierge Footer** — Frosted reservation enquiry form and Jaipur landmark distances.

---

## Visual Language

Defined via Tailwind CSS v4 `@theme` tokens in `src/app/globals.css` and Google Fonts in `src/app/layout.tsx`:

- **Typography:** `Playfair Display` for display headlines; `Inter` for body copy, navigation, and metadata.
- **Color Palette:** Deep Charcoal (`#111111` / `#1A1A1A`) and Walnut (`#4A3425`) grounds, Warm Ivory (`#F7F4EE`) copy, and desaturated Royal Gold (`#C8A96A`) accents.

---

## Inside the Codebase

- `src/app/page.tsx` — Single-page composition orchestrating the Hero handoff, ScrollTrigger sections, gallery, reservation form, and footer.
- `src/components/Hero/` — `Hero.tsx` (phase state machine: `idle` → `playing` → `outro` → `done`) and `FramePlayer.tsx` (Canvas 2D frame engine).
- `src/components/SectionLayout.tsx` — Reusable section wrapper (`charcoal`, `alt`, `walnut`), character-reveal headings, clip-path image reveals, and gradient dividers.
- `src/components/Navigation.tsx` — Fixed header hidden during the hero sequence and revealed on completion.
- `src/data/hotel.ts` — Centralized copy, suite details, café & dining menus, experiences, awards, testimonials, and contact info.
- `src/hooks/` — `useLenis.ts` (Lenis + ScrollTrigger sync) and `useMousePosition.ts`.
- `public/frames/` — 600 WebP frames extracted from `public/hotel.mp4`.

---

## Running Locally

Requires Node.js and npm. Built with **Next.js 16.2**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **GSAP**, and **Lenis**.

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

To verify production compilation and linting:

```bash
npm run build
npm run lint
```

> **Note:** Section photography is served from `images.unsplash.com` (configured in `next.config.ts`), and all hotel copy and pricing live in `src/data/hotel.ts` for easy updates.
