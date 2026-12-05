# SkillUI Showcase — websiteUI_Test

A React + Vite showcase of 8 parent skills, each showing its best UI.

## What it does

One page, 8 sections, side by side:

- `local-skills` — typography, layout, color, accessibility, writing specimen
- `local-emil-design-eng` — press states, choreographed cards, toast
- `local-apple-design-skill` — iOS list, segmented control, Liquid Glass card
- `local-astryx` — real Astryx Button / Card / Badge, theme-neutral
- `local-opensourceui` — copied OpenSourceUI components, catalog slug named
- `local-12-principles-of-animation` — interactive 12-principles demos
- `local-animate` — hero entrance built from the curve/duration tables
- `motion_design` — staggered list, press states, reduced-motion switch

## How subagents work

1. **Builder A + Builder B, in parallel.** Two builders, two different
   skills at a time, each owning only its own folder under
   `src/showcase/<skill-id>/`. They never touch `App.tsx`, `registry.ts`,
   or each other's folder.
2. **Checker (3rd agent).** Reads each finished section, runs
   `npm run build`, checks it against its parent skill's rules and the
   motion rules in `src/showcase/README.md`. On errors it sends the
   section back to its builder with file and line findings. The loop
   repeats until the checker gives a green signal.
3. **Deployer (4th agent).** Only on the checker's green signal. It wires
   green sections into `src/showcase/registry.ts` and pushes the
   `websiteUI_Test` folder to `GeltraxGT/UiSkill-ParellyTest` with the
   GeltraxGT token API (same method as the README push, commit `711a9f25`).

## Run it

```bash
npm install
npm run build
npm run dev
```
