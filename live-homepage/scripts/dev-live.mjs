#!/usr/bin/env node
// Runs Vite and the auto-pull watcher together for `npm run dev`.
// Vite serves the page with hot reload. live-watch pulls new commits
// from GitHub every 2s, and Vite hot-reloads the changed files.
// The page never refreshes.
// If the watcher itself exits, it is restarted (up to 5 times) instead of
// killing the dev server, so a transient watcher crash does not take the
// page down with it. If Vite exits, everything stops.
import { spawn } from 'node:child_process'

const children = []
let watcherRestarts = 0

function runVite() {
  const child = spawn('npx', ['vite'], { stdio: 'inherit', shell: process.platform === 'win32' })
  child.on('exit', (code) => {
    console.log(`[dev-live] vite exited with code ${code}`)
    process.exit(code ?? 0)
  })
  children.push(child)
}

function runWatcher() {
  const child = spawn('node', ['scripts/live-watch.mjs'], { stdio: 'inherit', shell: process.platform === 'win32' })
  child.on('exit', (code) => {
    if (watcherRestarts < 5) {
      watcherRestarts += 1
      console.log(`[dev-live] live-watch exited with code ${code}, restarting (${watcherRestarts}/5)…`)
      setTimeout(runWatcher, 1000)
    } else {
      console.log(`[dev-live] live-watch exited with code ${code} after 5 restarts, stopping`)
      process.exit(code ?? 0)
    }
  })
  children.push(child)
}

runVite()
runWatcher()

function shutdown() {
  for (const child of children) child.kill('SIGTERM')
  process.exit(0)
}
process.on('SIGINT', shutdown)
process.on('SIGTERM', shutdown)
