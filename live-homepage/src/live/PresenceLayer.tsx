import { useEffect, useRef, useState } from 'react'
import type { LiveAgent, LiveState } from './types'
import './presence.css'

interface ShownAgent extends LiveAgent {
  cx: number
  cy: number
}

const POLL_MS = 500
const LERP = 0.18

/** One agent pointer. Exported so tests can render a single pointer without polling. */
export function PresencePointer({ a }: { a: ShownAgent }) {
  return (
    <div
      className={`presence-pointer presence-pointer--${a.phase}`}
      style={{ transform: `translate3d(${a.cx * 100}vw, ${a.cy * 100}vh, 0)` }}
    >
      <svg className="presence-arrow" width="20" height="20" viewBox="0 0 20 20">
        <path d="M2 1 L2 17 L6.5 12.5 L9.5 19 L12 17.8 L9 11.5 L15 11.5 Z" fill={a.color} stroke="#fff" strokeWidth="1" />
      </svg>
      {a.phase === 'editing' ? (
        <span className="presence-spin" style={{ color: a.color }} aria-hidden="true" />
      ) : null}
      {a.phase === 'done' ? (
        <span className="presence-done" aria-hidden="true">✓</span>
      ) : null}
      <span className="presence-name" style={{ background: a.color }}>{a.name}</span>
      <span className="presence-bubble">
        <span className="presence-task">{a.task}</span>
        {a.phase === 'editing' ? (
          <span className="presence-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        ) : null}
        {a.next ? <span className="presence-next">Next: {a.next}</span> : null}
      </span>
    </div>
  )
}

export default function PresenceLayer() {
  const [agents, setAgents] = useState<ShownAgent[]>([])
  const [status, setStatus] = useState('')
  const targets = useRef<Map<string, LiveAgent>>(new Map())
  const shown = useRef<Map<string, ShownAgent>>(new Map())
  const reduced = useRef(false)

  useEffect(() => {
    reduced.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let stopped = false

    async function poll() {
      try {
        const res = await fetch(`/live-state.json?t=${Date.now()}`, { cache: 'no-store' })
        if (!res.ok) return
        const state = (await res.json()) as LiveState
        if (stopped) return
        setStatus(state.status)
        const next = new Map<string, LiveAgent>()
        for (const a of state.agents) next.set(a.id, a)
        targets.current = next
      } catch {
        // Live state is best-effort. A failed poll just keeps old positions.
      }
    }

    void poll()
    const timer = window.setInterval(() => void poll(), POLL_MS)

    let raf = 0
    function tick() {
      const map = shown.current
      for (const [id, target] of targets.current) {
        const cur = map.get(id)
        if (!cur) {
          map.set(id, { ...target, cx: target.x, cy: target.y })
        } else if (reduced.current) {
          cur.cx = target.x
          cur.cy = target.y
          Object.assign(cur, target)
        } else {
          cur.cx += (target.x - cur.cx) * LERP
          cur.cy += (target.y - cur.cy) * LERP
          cur.task = target.task
          cur.next = target.next
          cur.phase = target.phase
          cur.name = target.name
          cur.color = target.color
        }
      }
      for (const id of [...map.keys()]) {
        if (!targets.current.has(id)) map.delete(id)
      }
      // Publish a new array only when something is on screen, so React
      // re-renders at most once per frame while pointers move.
      setAgents([...map.values()])
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    return () => {
      stopped = true
      window.clearInterval(timer)
      cancelAnimationFrame(raf)
    }
  }, [])

  if (agents.length === 0) return null

  return (
    <div className="presence" aria-hidden="true">
      {agents.map((a) => (
        <PresencePointer key={a.id} a={a} />
      ))}
      <div className="presence-status">
        <span className={`presence-dot presence-dot--${status || 'waiting'}`} />
        Live build: {status || 'waiting'} — {agents.length} agent{agents.length === 1 ? '' : 's'} working
      </div>
    </div>
  )
}
