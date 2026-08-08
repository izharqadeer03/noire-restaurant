# NOIRÉ — An Experience Beyond Taste

A front-end showcase for a fictional fine-dining brand in New Delhi. Static by
design: no backend, no database, no auth, no CMS. Every effort goes into the
visual and interaction layer.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Stack

Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion · GSAP +
ScrollTrigger · Lenis · Three.js / React Three Fiber + Drei · Lucide.

## How it is put together

```
app/
  layout.tsx          fonts, metadata, provider stack, grain overlay
  page.tsx            section order — the whole page in one readable list
  globals.css         design tokens (@theme), editorial type scale, textures
components/
  providers/          Lenis smooth scroll, preloader-ready + modal state
  preloader/          entry sequence
  navigation/         sticky bar + mobile drawer
  hero/               fold: photography, type, 3D centrepiece
  three/              R3F cloche scene + its capability gate
  typography/         SplitLines (masked reveal), Eyebrow
  animations/         Reveal, RevealImage, Magnetic
  cursor/             custom cursor + context
  ui/                 Section (vertical rhythm), ActionButton
  sections/           one file per section of the page
  reservation/        demo modal
  footer/
lib/
  content.ts          all copy and section data
  images.ts           curated image keys → CDN urls
  hooks/              media queries, shared entrance
  gsap.ts             single plugin registration point
  scroll-state.ts     per-frame scroll/pointer snapshot for rAF consumers
```

Content is fully separated from presentation: `lib/content.ts` and
`lib/images.ts` hold every string and every photograph, so the whole site can be
re-skinned for another brand without touching a component.

## Notes on the interesting parts

**Motion system.** Lenis owns the scroll and drives `ScrollTrigger.update()`
from its own callback, with GSAP's ticker as the single clock — so smooth
scrolling, pinned sections and Framer transitions all advance on the same frame.
Sections use deliberately different techniques rather than one fade-up applied
everywhere: masked line reveals, clip-path wipes, a pinned horizontal take, a
pinned cut sequence, scroll-linked parallax, and a scroll-tracked rail.

**The 3D.** An oxblood-lacquer cloche over a dark ceramic plate — both lathed
from hand-authored profiles, lit by a bank of `Lightformer` rectangles baked once
(`frames={1}`). The vertical light strips are what give the lacquer its
highlights. A point light tracks the cursor for live specular; the cloche lifts
and rotates as the hero scrolls away. It is gated to tablet-and-up with motion
allowed, lazy loaded via `next/dynamic`, and its render loop is parked by an
`IntersectionObserver` when off-screen. Below that gate the hero uses the same
claret bloom as a CSS gradient.

**Reduced motion** is a real path, not an afterthought: Lenis is never
constructed, GSAP's `matchMedia` blocks do not run (the pinned sequences fall
back to honest stacked layouts), and the 3D never mounts. Crucially, every
animated element _resolves to its visible state_ rather than simply dropping its
animation props — the media query only answers after mount, so hidden markup has
already shipped and something has to actively clear it.

**Performance.** Three.js is code-split out of the first load. Measured during
scroll on a 144Hz display: median frame time 6.9ms, p95 7.1ms, across the 3D
hero, the pinned horizontal section and the parallax gallery.

**Accessibility.** Semantic landmarks and heading order, a skip link, visible
focus rings, a focus-trapped and Escape-dismissable modal, keyboard-operable
menu tabs and ingredient cards, `aria-*` on the custom tab list, alt text on
content imagery and `alt=""` on decorative photography.

## Imagery

Photography is loaded from Unsplash (free to use, no attribution required) via
`next/image`. Every id in `lib/images.ts` was individually checked for both
availability and tone. Swap the ids there to re-art-direct the site.

## Scope

Deliberately not built: authentication, admin, database, REST APIs, booking
backend, CMS, payments, accounts. The reservation form is a choreographed demo —
it transmits and stores nothing.
