# Live layer — builder contract

This folder owns the live presence system. The homepage sections live
elsewhere; this layer only shows who is working and where.

## How an agent reports itself

Agents do NOT edit `public/live-state.json` by hand. They run:

```bash
node scripts/live-presence.mjs --id builder-a --name "Builder A" \
  --color "#2563eb" --x 0.42 --y 0.31 \
  --task "Building the hero" --next "Add the headline" --phase moving
```

`x` and `y` are 0..1 across the viewport. `phase` is one of
`moving`, `editing`, `done`, `idle`. The script updates the one agent's
entry, bumps `version`, and stamps `updatedAt`. Other agents' entries
are kept. A deployer push then carries the new state to every viewer.

## How the page shows it

`PresenceLayer` fetches `/live-state.json` every 500ms. Positions are
interpolated toward their targets every animation frame (lerp 0.18),
so pointers glide at 60fps instead of jumping every half second.
Motion is transform and opacity only. Under `prefers-reduced-motion`
the pointer snaps to its target instead of gliding.

## Rules

- Never remove another agent's entry. Only your own `--id`.
- Keep `task` short (what you are doing) and `next` short (what comes next).
- Set `phase` to `done` when your section is finished, then stop updating.
- Do not put secrets or file paths in task/next text.
