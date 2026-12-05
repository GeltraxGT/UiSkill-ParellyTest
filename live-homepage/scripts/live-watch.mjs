#!/usr/bin/env node
// Auto-pull watcher for the live build.
// Every 2s when healthy: fetch origin, and if origin/main moved ahead and
// the TRACKED tree is clean, fast-forward pull. Vite sees the changed files
// and hot-reloads them. The page updates without a refresh.
// Untracked files never block a pull. node_modules, dist and
// package-lock.json are untracked, so a fresh `npm install` must not stop
// pulls. Only real edits to tracked files block one.
// Never force-pulls, never stashes, never overwrites local changes.
// Logs only on state change: start, a pull, a first skip, a first error.
// Fetch failures back off 2s, 5s, 10s, 30s and keep trying.
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const run = promisify(execFile)
const POLL_MS = 2000
const BACKOFF_MS = [2000, 5000, 10000, 30000]

function log(...args) {
  console.log(`[live-watch ${new Date().toLocaleTimeString()}]`, ...args)
}

async function git(...args) {
  const { stdout } = await run('git', args, { timeout: 20000 })
  return stdout.trim()
}

// Exit code of a git command. `git diff --quiet` exits 0 when clean and 1
// when dirty, which promisified execFile reports as a rejection.
async function gitCode(...args) {
  try {
    await run('git', args, { timeout: 20000 })
    return 0
  } catch (err) {
    if (typeof err.code === 'number') return err.code
    throw err
  }
}

// True when no TRACKED file is modified, staged, or deleted. Untracked
// files are ignored on purpose: node_modules, dist and package-lock.json
// must never block a pull.
export async function isTrackedTreeClean() {
  const unstaged = await gitCode('diff', '--quiet')
  if (unstaged !== 0) return false
  const staged = await gitCode('diff', '--cached', '--quiet')
  return staged === 0
}

async function tick(state) {
  await git('fetch', 'origin', '--quiet')
  const head = await git('rev-parse', 'HEAD')
  const remote = await git('rev-parse', 'origin/main')
  if (head === remote) {
    state.dirtyLogged = false
    return POLL_MS
  }
  if (!(await isTrackedTreeClean())) {
    if (!state.dirtyLogged) {
      log('remote moved, but tracked files have local changes — skipping pull (commit or stash them first)')
      state.dirtyLogged = true
    }
    return POLL_MS
  }
  state.dirtyLogged = false
  const behind = await git('rev-list', '--count', 'HEAD..origin/main')
  await git('pull', '--ff-only', 'origin', 'main')
  log(`pulled ${behind} commit(s) from origin/main. Vite will hot-reload the changed files.`)
  return POLL_MS
}

function start() {
  const state = { failures: 0, lastError: '', dirtyLogged: false }
  log('watching origin/main every 2s. Ctrl+C to stop.')
  async function step() {
    let delay = POLL_MS
    try {
      delay = await tick(state)
      // Full tick succeeded. Clear the failure state so a later, new
      // failure logs again and the backoff restarts from 2s.
      state.failures = 0
      state.lastError = ''
    } catch (err) {
      const detail = (err.stderr || '').toString().trim().split('\n')[0]
      const line = detail
        ? `${err.message.split('\n')[0]}: ${detail}`
        : err.message.split('\n')[0]
      if (line !== state.lastError) {
        log('check failed:', line, '— retrying with backoff')
        state.lastError = line
      }
      state.failures += 1
      delay = BACKOFF_MS[Math.min(state.failures - 1, BACKOFF_MS.length - 1)]
    }
    setTimeout(step, delay)
  }
  void step()
}

if (path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  start()
}
