# PhoneGallery — 21 parent UI skills, one iPhone each

NOT a live build. Build each demo fully, check it with two checkers, push
per builder batch.

## The page

A dark gallery page with a grid of iPhone 13 Pro frames (the user's uploaded
transparent PNG, `public/phone/iphone-frame.png`, 941×1672). Each phone
holds one parent UI skill's take on the SAME product screen — the Aqua
Trail 750 water bottle — so the design, not the content, is what differs
side by side.

Frame math (same as the Phone project): display rect left 12.75%, top 4.43%,
width 74.39%, height 90.67%, radius 48px. `src/gallery/GalleryPhone.tsx`
scales the 390×844 demo to the measured width with a ResizeObserver.

## Builder contract

- You own ONLY your demo folders under `src/demos/<skill-id>/`. Each folder
  has `Demo.tsx` (default export, no props) + `styles.css` (import it from
  Demo.tsx) + `meta.ts` (`{id, name, note}` — update `note` to the real
  one-line design idea).
- Every demo shows the SAME scenario so the phones compare: the Aqua
  Trail 750 bottle (from `src/shop/data.ts`, `productById('trail-750')`),
  rendered with the shared `BottleArt` visual. Each demo MUST include: the
  product name, the price, and a call-to-action button. Everything else is
  your skill's language: layout, type, color, spacing, components, motion.
- Read your skill's SKILL.md in full first, then design IN its language —
  not a generic card with the skill's name on it. Then read impeccable
  (`~/workspace/ui-skills/impeccable/skill/SKILL.src.md`) and use it to
  clarify the design: remove what does not earn its place, tighten spacing
  and hierarchy, and say in your report what impeccable changed.
- Do NOT edit `src/App.tsx`, `src/index.css`, `src/main.tsx`,
  `src/gallery/*`, `src/shop/*`, `package.json`, `vite.config.ts`,
  `index.html`, or any other demo folder. No new packages. No GitHub push.
  No subagents.
- Shared helpers: `src/shop/BottleArt.tsx` (CSS bottle, label only at size
  >= 150), `src/shop/data.ts` (8 products, `productById`, `formatPrice`),
  `src/shop/cn.ts`. lucide-react icons. Astryx / OpenSourceUI / shadcn
  components where your skill calls for them.
- Motion: transform and opacity only, entrance scale 0.9–0.97 with opacity 0,
  user-initiated motion under 300ms, exact transition properties (never
  `transition: all`), `prefers-reduced-motion` respected.
- Accessibility: minimum 11pt text, 44pt touch targets, labelled controls,
  visible focus, contrast at least 4.5:1.
- Verify before reporting: `npm run build` in PhoneGallery/ PLUS a direct
  typecheck of each Demo.tsx and an esbuild + react-dom/server render of
  each demo with the product name, price, and CTA present. State what you
  checked.
