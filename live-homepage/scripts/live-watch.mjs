#!/usr/bin/env node
// Auto-pull watcher for the live build.
// Every 2s: fetch origin, and if origin/main moved ahead and the working
// tree is clean, fast-forward pull. Vite sees the changed files and
// hot-reloads them — the page updates without a refresh.
// Never force-pulls, never stashes, never overwrites local changes:
// if the tree is dirty or the pull is not a fast-forward, it logs and skips.
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'

const run = promisify(execFile)
const POLL_MS = 2000

function log(...args) {
  console.log(`[live-watch ${new Date().toLocaleTimeString()}]`, ...args)
}

async function git(...args) {
  const { stdout } = await run('git', args, { timeout: 20000 })
  return stdout.trim()
}

async function tick() {
  try {
    await git('fetch', 'origin', '--quiet')
    const head = await git('rev-parse', 'HEAD')
    const remote = await git('rev-parse', 'origin/main')
    if (head === remote) return
    const status = await git('status', '--porcelain')
    if (status) {
      log('remote moved, but working tree has local changes — skipping pull (commit or stash them first)')
      return
    }
    const behind = await git('rev-list', '--count', 'HEAD..origin/main')
    log(`pulling ${behind} new commit(s) from origin/main…`)
    await git('pull', '--ff-only', 'origin', 'main')
    log('pulled. Vite will hot-reload the changed files.')
  } catch (err) {
    log('check failed:', err.message.split('\n')[0])
  }
}

log('watching origin/main every 2s. Ctrl+C to stop.')
void tick()
setInterval(() => void tick(), POLL_MS)
