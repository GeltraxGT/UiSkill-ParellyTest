# Phone — Aqua water bottle shop inside a real iPhone 13 Pro frame

NOT a live build. Build each screen fully, check it with two checkers, push
that screen, then start the next. No live-state, no watcher, no pointers.

## The frame

`public/phone/iphone-frame.png` is the user's uploaded transparent iPhone
frame (941×1672). The display rect was measured from the image: left 120,
top 74, right 820, bottom 1590 (700×1516, aspect 0.462 = 390/844). As
fractions of the frame: left 12.75%, top 4.43%, width 74.39%, height 90.67%.
`src/phone/PhoneShell.tsx` positions the screen there and scales the
390×844 shop to the measured width with a ResizeObserver. Do not change the
frame math without re-measuring the PNG.

## The shop

Aqua — premium water bottles. 8 products in `src/shop/data.ts`. Shared:
`src/shop/types.ts` (Screen, Product, CartItem), `src/shop/cart.tsx`
(CartProvider + useCart: items, count, subtotal, add, remove, setQty,
clear), `src/shop/BottleArt.tsx` (the CSS bottle visual every screen uses —
no external images). Navigation: `go({name:'home'|'catalog'|'product'|'cart'|'checkout', ...})`
passed as the `go` prop; the tab bar in App.tsx switches home / catalog /
cart and shows the cart count badge.

## Builder contract

- You own ONLY your screen folder under `src/screens/<name>/`. Write
  `Screen.tsx` (default export, props as in the placeholder) + your own
  `styles.css`. Import it from your Screen.tsx.
- Do NOT edit `src/App.tsx`, `src/index.css`, `src/main.tsx`,
  `src/phone/*`, `src/shop/*`, `package.json`, `vite.config.ts`,
  `index.html`, or any other screen folder.
- No new packages. No GitHub push. No subagents.
- Skills: local-apple-design-skill (HIG: type, layout, buttons, lists),
  local-astryx (real Astryx components where they fit),
  local-opensourceui (copied components, verbatim except the cn repoint),
  shadcn (lucide-react icons + shadcn-style button/input variants — the
  `cn` helper lives in `src/shop/cn.ts` when you need it).
- Motion: transform and opacity only, entrance scale 0.9–0.97 with opacity 0,
  user-initiated motion under 300ms, exact transition properties (never
  `transition: all`), `prefers-reduced-motion` respected.
- Accessibility: minimum 11pt text, 44pt touch targets, labelled controls,
  visible focus, contrast at least 4.5:1.
- Verify before reporting: `npm run build` in Phone/ PLUS a direct
  typecheck and an esbuild + react-dom/server render of your Screen with
  key content present. State what you checked.

## Screens (build order, one push per screen)

1. Home — hero, featured bottles, categories, bottom nav entry points.
2. Catalog — grid of all 8 bottles, category filter, sort.
3. Product detail — big bottle, color/size pickers, qty, Add to cart.
4. Cart + Checkout — line items with qty steppers, subtotal, checkout form
   (mock), order placed state.
