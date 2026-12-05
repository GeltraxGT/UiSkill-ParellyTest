# Builder contract

- You own exactly one folder: `src/showcase/<skill-id>/`.
- In it, write `Showcase.tsx` (default export, a React component) and
  `meta.ts` (title, blurb, bestExample, matching `types.ts`).
- You may add a `styles.css` in your folder and import it from your
  `Showcase.tsx` only. Do not edit `src/index.css` or any other folder.
- Do NOT edit `src/App.tsx`, `src/showcase/registry.ts`, `package.json`,
  `vite.config.ts`, or `index.html`. The parent wires your section into
  the registry after the checker goes green.
- Read your parent skill's `SKILL.md` in full before coding, and follow
  its rules. Name the skill file you read and the rule you applied.
- Motion rules for every section: transform and opacity only, entrance
  starts at scale 0.9-0.97 with opacity 0, user-initiated motion under
  300ms, exact properties in transitions (never `transition: all`),
  reduced-motion respected via the shared `.reduce-motion` handling in
  `src/index.css`.
- Verify with `npm run build` in `websiteUI_Test/` before you report done.
  A section that has only been written, not built, is UNVERIFIED.
