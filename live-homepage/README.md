# Live Homepage — built live, in front of you

A blank page that gets built live by parallel agents while you watch.
You run it locally, say "start", and the agents build the homepage
section by section. Every change lands without a page refresh, and every
agent shows up as a live pointer with a bubble naming what it is doing
next.

## Run it

```bash
git pull
cd live-homepage
npm install
npm run dev
```

`npm run dev` starts two things together:

1. **Vite** — serves the page and hot-reloads every file change, no refresh.
2. **live-watch** — every 2 seconds it checks GitHub for new commits and
   pulls them when the working tree is clean. A pull makes Vite hot-reload
   the changed files, so the page updates live.

Then tell Jelly "start". The agents build, push, and your page updates.

## How live works

- **Code changes** travel through GitHub: agents push, `live-watch`
  pulls, Vite hot-reloads. Expect a few seconds from push to pixels.
- **Pointers** travel through `public/live-state.json`, also in the repo.
  Agents update it as they work (see `scripts/live-presence.mjs`). The
  page fetches it every 500ms and the pointers glide to their new
  positions at 60fps by interpolating between updates, so motion stays
  smooth instead of jumping every half second.
- **No refresh, ever.** File edits hot-reload. Pointer positions are
  interpolated in the browser. The page never reloads.

## If the watcher says skipping pull

The watcher pulls only when your TRACKED files are clean. Untracked
files never block a pull: `node_modules/`, `dist/`, `package-lock.json`
and `.DS_Store` are ignored (see `.gitignore`).

If it says "tracked files have local changes", you edited a tracked
file locally. Either commit it or run `git stash` in the repo root, and
the next check pulls.

One-time recovery: this fix itself cannot be auto-pulled by the OLD
watcher, because the old watcher is the broken one. Run once, in the
repo root:

```bash
git pull
cd live-homepage
npm run dev
```

That gets the new watcher, and from then on pulls happen on their own.

## Images

`public/images/` holds the four background pictures for the homepage:

- `aqueduct-purple.jpg` — purple viaduct at dusk
- `colonnade-red.jpg` — red classical colonnade
- `athena-bw.jpg` — black and white Athena bust
- `colosseum-red.jpg` — red Colosseum

## Skills used

- `local-apple-design-skill` — HIG: typography, Liquid Glass, lists.
- `local-opensourceui` — copied components, paper/ink language.
- `local-pstack` — the agent workflow: parallel builders, checker, deployer.

## Files

- `src/App.tsx` — blank page shell. Sections land in `<main id="live-root">`.
- `src/live/PresenceLayer.tsx` — live agent pointers + bubbles.
- `src/live/types.ts` — the `live-state.json` shape.
- `scripts/dev-live.mjs` — runs Vite + live-watch together.
- `scripts/live-watch.mjs` — auto-pull every 2 seconds.
- `scripts/live-presence.mjs` — CLI agents use to report where they are.
