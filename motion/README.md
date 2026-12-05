# Motion — built live

Four images turned into motion pieces, built live by 4 agents working in
parallel, with their pointers on screen. Same live system as live-homepage,
with the fixed watcher from day one.

## The 4 pieces

- **Motion A — Aqueduct, slow drift.** Purple aqueduct, slow Ken Burns drift,
  headline wrapping around the arches.
- **Motion B — Colonnade, marquee wrap.** Red colonnade, looping text marquee
  that wraps the columns.
- **Motion C — Athena, reveal.** Black-and-white Athena, clip-path reveal and
  letters staggering in.
- **Motion D — Colosseum, zoom and spin.** Red Colosseum, scroll-driven zoom,
  spinning rings, headline exploding into words.

Skills: motion_design, local-animate, local-12-principles-of-animation,
local-pstack.

## Run it live

```bash
git pull
cd motion
npm install
npm run dev
```

Open http://localhost:5173 and keep it running. Say "start" and the agents
begin — sections appear as they are pushed, no refresh.

## How live works

`npm run dev` runs Vite plus `scripts/live-watch.mjs`. The watcher polls
`git fetch origin` every 2s; if `origin/main` moved ahead and no TRACKED
files changed locally, it fast-forward pulls and Vite hot-reloads the page.
Untracked files (node_modules, dist, package-lock.json) never block a pull.
Pointers travel through `public/live-state.json`, polled every 500ms and
glided at 60fps. Agents report with `node scripts/live-presence.mjs`.

Honest limit: code changes take a few seconds (git poll). True millisecond
push needs a direct live server, not built.
