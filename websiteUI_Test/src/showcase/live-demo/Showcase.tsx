import { useEffect, useRef, useState } from 'react'
import './styles.css'

type AgentId = 'A' | 'B'
type TargetId = 'button' | 'color' | 'spacing'

interface Step {
  id: number
  agent: AgentId
  target: TargetId
  startMs: number
  nextText: string
  editText: string
  applyAtMs: number
}

const MOVE_MS = 600
const EDIT_MS = 600
const DONE_MS = 700
const STEP_MS = MOVE_MS + EDIT_MS + DONE_MS

const TARGET_POS: Record<TargetId, { x: number; y: number }> = {
  button: { x: 0.17, y: 0.3 },
  color: { x: 0.5, y: 0.3 },
  spacing: { x: 0.83, y: 0.3 },
}

const HOME_POS: Record<AgentId, { x: number; y: number }> = {
  A: { x: 0.05, y: 0.88 },
  B: { x: 0.95, y: 0.88 },
}

const STEPS: Step[] = [
  { id: 1, agent: 'A', target: 'button', startMs: 0, nextText: 'Next: change button label to Added', editText: 'Editing: button label', applyAtMs: 1200 },
  { id: 2, agent: 'B', target: 'color', startMs: 400, nextText: 'Next: swap accent token to green', editText: 'Editing: accent token', applyAtMs: 1600 },
  { id: 3, agent: 'A', target: 'spacing', startMs: 1900, nextText: 'Next: switch spacing to compact', editText: 'Editing: spacing', applyAtMs: 3100 },
  { id: 4, agent: 'B', target: 'button', startMs: 2300, nextText: 'Next: restore button label', editText: 'Editing: button label', applyAtMs: 3500 },
  { id: 5, agent: 'A', target: 'color', startMs: 3800, nextText: 'Next: swap accent token to amber', editText: 'Editing: accent token', applyAtMs: 5000 },
  { id: 6, agent: 'B', target: 'spacing', startMs: 4200, nextText: 'Next: switch spacing back to comfortable', editText: 'Editing: spacing', applyAtMs: 5400 },
]

const TOTAL_MS = 4200 + STEP_MS

const AGENT_NAME: Record<AgentId, string> = { A: 'Builder A', B: 'Builder B' }

function buttonLabelAt(t: number): string {
  let label = 'Add to cart'
  if (t >= 1200) label = 'Added'
  if (t >= 3500) label = 'Add to cart'
  return label
}

function accentAt(t: number): { hex: string; name: string } {
  let accent = { hex: '#2457E7', name: 'Cobalt' }
  if (t >= 1600) accent = { hex: '#15803D', name: 'Green' }
  if (t >= 5000) accent = { hex: '#B45309', name: 'Amber' }
  return accent
}

function spacingAt(t: number): { label: string; px: number } {
  let spacing = { label: 'Comfortable', px: 24 }
  if (t >= 3100) spacing = { label: 'Compact', px: 12 }
  if (t >= 5400) spacing = { label: 'Comfortable', px: 24 }
  return spacing
}

type CursorPhase = 'idle' | 'moving' | 'editing' | 'done'

interface AgentState {
  pos: { x: number; y: number }
  bubble: string
  phase: CursorPhase
  editingTarget: TargetId | null
}

function agentStateAt(agent: AgentId, t: number): AgentState {
  const mine = STEPS.filter((step) => step.agent === agent)
  const current = mine.find((step) => t >= step.startMs && t < step.startMs + STEP_MS)
  if (current) {
    const rel = t - current.startMs
    const phase: CursorPhase =
      rel < MOVE_MS ? 'moving' : rel < MOVE_MS + EDIT_MS ? 'editing' : 'done'
    return {
      pos: TARGET_POS[current.target],
      bubble:
        phase === 'moving'
          ? current.nextText
          : phase === 'editing'
            ? current.editText
            : 'Done',
      phase,
      editingTarget: phase === 'editing' ? current.target : null,
    }
  }
  const finished = mine.filter((step) => t >= step.startMs + STEP_MS)
  const last = finished[finished.length - 1]
  return {
    pos: last ? TARGET_POS[last.target] : HOME_POS[agent],
    bubble: last ? 'Done' : 'Waiting for a task',
    phase: 'idle',
    editingTarget: null,
  }
}

function stepStatus(step: Step, t: number): 'done' | 'active' | 'pending' {
  if (t >= step.startMs + STEP_MS) return 'done'
  if (t >= step.startMs) return 'active'
  return 'pending'
}

function editingAgentFor(target: TargetId, a: AgentState, b: AgentState): AgentId | null {
  if (a.editingTarget === target) return 'A'
  if (b.editingTarget === target) return 'B'
  return null
}

export default function Showcase() {
  const [elapsed, setElapsed] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [speed, setSpeed] = useState(1)
  const [reduced, setReduced] = useState(false)
  const [size, setSize] = useState({ w: 640, h: 380 })
  const stageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(query.matches)
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches)
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    const el = stageRef.current
    if (!el) return
    const measure = () => setSize({ w: el.clientWidth, h: el.clientHeight })
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  useEffect(() => {
    if (!playing) return undefined
    const id = window.setInterval(() => {
      setElapsed((prev) => Math.min(prev + 50 * speed, TOTAL_MS))
    }, 50)
    return () => window.clearInterval(id)
  }, [playing, speed])

  useEffect(() => {
    if (elapsed >= TOTAL_MS) setPlaying(false)
  }, [elapsed])

  const finished = elapsed >= TOTAL_MS
  const stateA = agentStateAt('A', elapsed)
  const stateB = agentStateAt('B', elapsed)
  const label = buttonLabelAt(elapsed)
  const accent = accentAt(elapsed)
  const spacing = spacingAt(elapsed)

  function play() {
    if (finished) setElapsed(0)
    setPlaying(true)
  }

  function replay() {
    setElapsed(0)
    setPlaying(true)
  }

  function renderCursor(agent: AgentId, state: AgentState) {
    const color = agent === 'A' ? '#2563eb' : '#15803d'
    return (
      <div
        className={`lv-cursor lv-cursor-${agent.toLowerCase()}`}
        style={{
          transform: `translate(${state.pos.x * size.w}px, ${state.pos.y * size.h}px)`,
          transitionDuration: reduced ? '0ms' : `${MOVE_MS / speed}ms`,
        }}
        aria-hidden="true"
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill={color}>
          <path d="M1 1 L1 16 L5 12.4 L7.6 18 L10 17 L7.4 11.4 L13 11.4 Z" stroke="#fff" strokeWidth="1" />
        </svg>
        <span className="lv-tag">{AGENT_NAME[agent]}</span>
        <span className="lv-bubble">{state.bubble}</span>
      </div>
    )
  }

  return (
    <div className="lv-wrap" data-reduced={reduced}>
      <p className="lv-note">
        Simulated demo. Scripted cursors, no real WebSocket, no real file edits.
        Two agents edit the same stage in parallel while their bubbles name the
        next change. Frequency tier: rare, first-time explanation. Purpose:
        explanation. Cursor glides run 600ms because ambient pointer movement
        is not a user-initiated press.
      </p>
      <div className="lv-controls">
        <button type="button" className="lv-button" onClick={play} disabled={playing}>
          Play
        </button>
        <button type="button" className="lv-button" onClick={() => setPlaying(false)} disabled={!playing}>
          Pause
        </button>
        <button type="button" className="lv-button" onClick={replay}>
          Replay
        </button>
        <button
          type="button"
          className="lv-button"
          aria-pressed={speed === 2}
          onClick={() => setSpeed((value) => (value === 1 ? 2 : 1))}
        >
          Speed: {speed}x
        </button>
        <button
          type="button"
          className="lv-switch"
          role="switch"
          aria-checked={reduced}
          onClick={() => setReduced((value) => !value)}
        >
          <span className="lv-switch-track" aria-hidden="true">
            <span className="lv-switch-knob" />
          </span>
          Reduce motion
        </button>
      </div>
      <p className="lv-note" aria-live="polite">
        {finished
          ? 'Finished. Both agents applied all 6 steps. Press Replay to run it again.'
          : playing
            ? 'Playing. Both cursors are moving and editing at the same time.'
            : 'Paused. The timeline is frozen where it stopped.'}
      </p>
      <div className="lv-stage" ref={stageRef}>
        <div className="lv-cards">
          <div
            className="lv-card"
            data-editing={editingAgentFor('button', stateA, stateB) ?? ''}
          >
            <h3>Button</h3>
            <span className="lv-demo-button" aria-hidden="true">
              {label}
            </span>
            <p className="lv-caption">Label: {label}</p>
          </div>
          <div
            className="lv-card"
            data-editing={editingAgentFor('color', stateA, stateB) ?? ''}
          >
            <h3>Color token</h3>
            <div
              className="lv-swatch"
              style={{ backgroundColor: accent.hex }}
              role="img"
              aria-label={`Accent swatch, ${accent.name} ${accent.hex}`}
            />
            <p className="lv-caption">
              Accent: {accent.name} {accent.hex}
            </p>
          </div>
          <div
            className="lv-card"
            data-editing={editingAgentFor('spacing', stateA, stateB) ?? ''}
          >
            <h3>Spacing</h3>
            <div className="lv-padbox" style={{ padding: `${spacing.px}px` }}>
              <div className="lv-padbox-inner">Padded content</div>
            </div>
            <p className="lv-caption">
              Padding: {spacing.px}px, {spacing.label}
            </p>
          </div>
        </div>
        {renderCursor('A', stateA)}
        {renderCursor('B', stateB)}
      </div>
      <ol className="lv-steps">
        {STEPS.map((step) => (
          <li
            key={step.id}
            className="lv-step"
            data-status={stepStatus(step, elapsed)}
          >
            <span
              className="lv-dot"
              style={{ backgroundColor: step.agent === 'A' ? '#2563eb' : '#15803d' }}
              aria-hidden="true"
            />
            <span>
              Step {step.id}, {AGENT_NAME[step.agent]}: {step.nextText.replace('Next: ', '')}
            </span>
            <span className="lv-step-state">{stepStatus(step, elapsed)}</span>
          </li>
        ))}
      </ol>
      <p className="lv-sr-only" role="status">
        {AGENT_NAME.A}: {stateA.bubble}. {AGENT_NAME.B}: {stateB.bubble}.
      </p>
    </div>
  )
}
