# Ishita Kedia Portfolio — Claude Code Guide

## Commands
```bash
npm run dev      # development server → http://localhost:3000
npm run build    # production build (run this to validate before any deploy)
npm run lint     # ESLint
```

## Project Structure
```
app/
  globals.css       # design tokens (@theme), keyframes, base styles — edit here, NOT inline
  layout.tsx        # Google Fonts (Sora + DM Sans), page metadata
  page.tsx          # assembles all sections in order

components/         # one file per section, all "use client"
  Navbar.tsx
  Hero.tsx
  About.tsx
  Experience.tsx
  Projects.tsx
  Photography.tsx
  Education.tsx
  Contact.tsx

hooks/
  useParallax.ts        # scroll-linked translateY offset for background images
  useScrollAnimation.ts # IntersectionObserver fade-in-up on section enter

public/
  profile.jpg     # headshot (portrait, object-top)
  hero.jpg        # Petronas Towers — hero background
  contact-bg.jpg  # Eiffel Tower — contact section background
  photo1.jpg      # Eiffel Tower (converted from .heic)
  photo2.jpg      # Petronas Towers
  photo3.jpg      # Victorian building, Mumbai
```

## Tech Stack
- **Next.js 16** with App Router (no `src/` directory)
- **Tailwind CSS v4** — configuration lives in `app/globals.css` inside `@theme {}`, not in a `tailwind.config.js`
- **TypeScript** — strict mode, path alias `@/*` maps to project root

## Design System

### Colors (defined in `globals.css @theme`)
| Token             | Value                  | Usage                        |
|-------------------|------------------------|------------------------------|
| `background`      | hsl(220 15% 7%)        | Page background, deep charcoal |
| `card`            | hsl(220 14% 10%)       | Section cards                |
| `border`          | hsl(220 10% 18%)       | Card borders, dividers       |
| `primary`         | hsl(217 100% 65%)      | Accent blue — labels, stats, highlights |
| `muted`           | hsl(220 8% 55%)        | Body copy, secondary text    |
| `foreground`      | hsl(220 10% 92%)       | Headings, primary text       |

Use Tailwind utilities: `bg-background`, `text-primary`, `border-border`, etc.
Opacity modifiers work via CSS color-mix: `text-foreground/75`, `border-primary/30`.

### Typography
- **Headings**: `font-heading` (Sora) — use `tracking-tight`, large weights (600–800)
- **Body**: `font-body` (DM Sans) — use `leading-relaxed`, weights 300–500
- **Labels**: `font-body text-[11px] tracking-[0.35em] uppercase text-primary`

### Animations
- `animate-fade-in` — opacity 0→1, 0.8s ease-out forwards
- `animate-fade-in-up` — opacity 0 + translateY(30px) → full, 0.8s ease-out forwards
- Apply `opacity-0` alongside the class; use inline `animationDelay` for staggering:
  ```tsx
  <p className="opacity-0 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
  ```

### Layout
- Max content width: `max-w-[1100px] mx-auto px-6`
- Section vertical padding: `py-32`
- Cards: `bg-card rounded-2xl border border-border`
- Alternating section background: add `section-band` class (defined in globals.css)

## Hooks

### `useParallax(speed)`
- `speed` = fraction of scroll offset applied to the element (0.3–0.4 typical)
- Returns `{ ref, offset }` — attach `ref` to the wrapper div, apply `style={{ transform: \`translateY(\${offset}px) scale(1.15)\` }}`
- Always pair with `will-change-transform` and `overflow-hidden` on the parent

### `useScrollAnimation(threshold)`
- `threshold` = IntersectionObserver threshold (0.1–0.2)
- Returns `{ ref, isVisible }` — toggle between `opacity-0 translate-y-8` and `opacity-100 translate-y-0` with `transition-all duration-1000`
- Fires once (observer disconnects after first trigger)

## Content — Key Facts
- **Name**: Ishita Kedia
- **Email**: Ishita.kedia@hec.edu
- **LinkedIn**: linkedin.com/in/ishita-kedia/
- **Tagline**: "Turning behavioral insights into scalable growth."
- **About headline**: "I blend *consumer intuition* with performance analytics to build brands people remember."
- **Stats**: 5+ years · 30+ brands · €6M+ budgets
- **Companies**: Unilever (2022–25), Fractal Analytics (2020–22), Kloth Circularity (2025)
- **Education**: HEC Paris + Yale SOM MBA (2025–27), DTU India B.Tech (2016–20)

## Conventions
- Every component file starts with `"use client"` — all sections use hooks
- Data arrays (EXPERIENCES, PROJECTS, etc.) are `as const` at the top of each component file — edit content there
- Images use `next/image` with `fill` + `object-cover`; portrait image uses `object-top`
- No external animation library — all effects use CSS transitions, Tailwind utilities, and the two custom hooks
- Do not add a `tailwind.config.js` — all Tailwind customisation belongs in `globals.css @theme`
