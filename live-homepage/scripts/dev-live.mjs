#!/usr/bin/env node
// Runs Vite and the auto-pull watcher together for `npm run dev`.
// Vite serves the page with hot reload. live-watch pulls new commits
// from GitHub every 2s, and Vite hot-reloads the changed files.
// The page never refreshes.
import { spawn } from 'node:child_process'

const children = []
function run(name, command, args) {
  const child = spawn(command, args, { stdio: 'inherit', shell: process.platform === 'win32' })
  child.on('exit', (code) => {
    console.log(`[dev-live] ${name} exited with code ${code}`)
    process.exit(code ?? 0)
  })
  children.push(child)
}

run('vite', 'npx', ['vite'])
run('live-watch', 'node', ['scripts/live-watch.mjs'])

function shutdown() {
  for (const child of children) child.kill('SIGTERM')
  process.exit(0)
}
process.on('SIGINT', shutdown)
process.on('SIGTERM', shutdown)
