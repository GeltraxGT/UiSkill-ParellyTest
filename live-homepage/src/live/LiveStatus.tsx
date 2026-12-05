import { useEffect, useState } from 'react'
import type { LiveAgent, LiveEvent, LiveState } from './types'
import './status.css'

const POLL_MS = 500
const STALE_MS = 45_000

/** One fetch shared by the status bar, the intro panel and the feed. */
export function useLiveState(): LiveState | null {
  const [state, setState] = useState<LiveState | null>(null)
  useEffect(() => {
    let stopped = false
    async function poll() {
      try {
        const res = await fetch(`/live-state.json?t=${Date.now()}`, { cache: 'no-store' })
        if (!res.ok) return
        const next = (await res.json()) as LiveState
        if (!stopped) setState(next)
      } catch {
        // Live state is best-effort. A failed poll keeps the last state.
      }
    }
    void poll()
    const timer = window.setInterval(() => void poll(), POLL_MS)
    return () => {
      stopped = true
      window.clearInterval(timer)
    }
  }, [])
  return state
}

const PLANNED_SECTIONS = [
  { label: 'Hero', agentId: 'builder-a' },
  { label: 'Gallery', agentId: 'builder-b' },
  { label: 'Nav+Stories', agentId: 'builder-c' },
  { label: 'Components', agentId: 'builder-d' },
] as const

type SectionState = 'done' | 'working' | 'pending'

function sectionState(agent: LiveAgent | undefined): SectionState {
  if (!agent) return 'pending'
  if (agent.phase === 'done') return 'done'
  if (agent.phase === 'moving' || agent.phase === 'editing') return 'working'
  return 'pending'
}

const STATUS_WORD: Record<string, string> = {
  waiting: 'Waiting',
  building: 'Building live',
  done: 'Done',
}

export function LiveStatus({ state }: { state: LiveState | null }) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(timer)
  }, [])

  const status = state?.status ?? 'waiting'
  const updatedAt = state ? Date.parse(state.updatedAt) : NaN
  const ageS = Number.isFinite(updatedAt) ? Math.max(0, Math.floor((now - updatedAt) / 1000)) : null
  const agents = state?.agents ?? []
  const anyWorking = agents.some((a) => a.phase === 'moving' || a.phase === 'editing')
  const stale = status === 'building' && anyWorking && ageS !== null && ageS * 1000 > STALE_MS
  const allSettled = status === 'building' && agents.length > 0 && !anyWorking

  return (
    <div className="ls-bar" role="status" aria-label="Live build status">
      <div className="ls-status">
        <span className={`ls-dot ls-dot--${status}`} aria-hidden="true" />
        <span className="ls-word">{STATUS_WORD[status] ?? status}</span>
        {state?.note ? <span className="ls-note">{state.note}</span> : null}
      </div>
      <div className="ls-chips" aria-label="Agents working">
        {agents.length === 0 ? (
          <span className="ls-chip ls-chip--empty">No agents reporting yet</span>
        ) : (
          agents.map((a) => (
            <span key={a.id} className="ls-chip">
              <span className="ls-agent-dot" style={{ background: a.color }} aria-hidden="true" />
              <span className="ls-agent-name">{a.name}</span>
              <span className="ls-agent-task">{a.task}</span>
              <span className={`ls-pill ls-pill--${a.phase}`}>{a.phase}</span>
            </span>
          ))
        )}
      </div>
      <div className="ls-chips" aria-label="Planned sections">
        {PLANNED_SECTIONS.map((s) => {
          const agent = agents.find((a) => a.id === s.agentId)
          const st = sectionState(agent)
          return (
            <span key={s.agentId} className="ls-chip">
              <span className="ls-section-label">{s.label}</span>
              <span className={`ls-pill ls-pill--${st}`}>{st}</span>
            </span>
          )
        })}
      </div>
      {stale ? (
        <p className="ls-warning" role="alert">
          No updates for {ageS}s while agents are still working — the build may be
          paused between steps. Check the terminal for &lsquo;skipping pull&rsquo;.
        </p>
      ) : allSettled ? (
        <div className="ls-note">All agents done — waiting for the checker and final push.</div>
      ) : null}
    </div>
  )
}

export function BuildFeed({ state }: { state: LiveState | null }) {
  const events: LiveEvent[] = state?.events ?? []
  const newestFirst = [...events].reverse()
  return (
    <section className="ls-feed" aria-label="Build feed">
      <h2>Build feed</h2>
      {state === null ? (
        <p className="ls-feed-empty">Loading the build feed…</p>
      ) : newestFirst.length === 0 ? (
        <p className="ls-feed-empty">No build events yet — agents will log here as they work.</p>
      ) : (
        <ol className="ls-events">
          {newestFirst.map((e, i) => (
            <li key={`${e.time}-${e.agent}-${i}`} className="ls-event">
              <span className={`ls-kind ls-kind--${e.kind}`}>{e.kind}</span>
              <span className="ls-event-text">{e.text}</span>
              <span className="ls-event-meta">
                {e.agent} · {e.time}
              </span>
            </li>
          ))}
        </ol>
      )}
    </section>
  )
}
