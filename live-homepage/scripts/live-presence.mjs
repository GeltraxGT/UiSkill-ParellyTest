#!/usr/bin/env node
// CLI agents use to report their live position and intent.
// Usage:
//   node scripts/live-presence.mjs --id builder-a --name "Builder A" \
//     --color "#2563eb" --x 0.42 --y 0.31 \
//     --task "Building the hero" --next "Add the headline" --phase moving
// Updates only this agent's entry in public/live-state.json, bumps
// version, stamps updatedAt. Run from the live-homepage directory.
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const root = path.dirname(fileURLToPath(import.meta.url))
const statePath = path.join(root, '..', 'public', 'live-state.json')

const args = {}
for (let i = 2; i < process.argv.length; i += 2) {
  const key = process.argv[i].replace(/^--/, '')
  args[key] = process.argv[i + 1]
}

const id = args.id
if (!id) {
  console.error('live-presence: --id is required')
  process.exit(1)
}

const state = JSON.parse(readFileSync(statePath, 'utf-8'))
const agents = Array.isArray(state.agents) ? state.agents : []
const existing = agents.find((a) => a.id === id) ?? { id }
const updated = {
  ...existing,
  id,
  name: args.name ?? existing.name ?? id,
  color: args.color ?? existing.color ?? '#2563eb',
  x: args.x !== undefined ? Number(args.x) : (existing.x ?? 0.5),
  y: args.y !== undefined ? Number(args.y) : (existing.y ?? 0.5),
  task: args.task ?? existing.task ?? '',
  next: args.next ?? existing.next ?? '',
  phase: args.phase ?? existing.phase ?? 'idle',
}
const out = {
  ...state,
  version: (state.version ?? 0) + 1,
  updatedAt: new Date().toISOString(),
  status: args.status ?? state.status ?? 'building',
  agents: [...agents.filter((a) => a.id !== id), updated],
}
writeFileSync(statePath, JSON.stringify(out, null, 2) + '\n')
console.log(`live-presence: ${id} -> (${updated.x}, ${updated.y}) "${updated.task}" / Next: ${updated.next}`)
