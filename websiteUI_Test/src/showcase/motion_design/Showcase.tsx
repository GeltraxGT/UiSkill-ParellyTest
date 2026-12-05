import { useEffect, useState } from 'react'
import './styles.css'

interface MotionItem {
  id: string
  label: string
  rule: string
  detail: string
}

const STAGGER_MS = 50

const ITEMS: MotionItem[] = [
  {
    id: 'press',
    label: 'Press feedback',
    rule: 'physics-active-state',
    detail: 'Every row is pressable and scales to 0.97 in 140ms, inside the 100 to 160ms press band.',
  },
  {
    id: 'entrance',
    label: 'Entrance',
    rule: 'easing-entrance-ease-out',
    detail: 'Items enter at scale 0.95 with opacity 0, on the strong ease-out curve. Never ease-in, never scale 0.',
  },
  {
    id: 'stagger',
    label: 'Stagger',
    rule: 'physics-no-excessive-stagger',
    detail: 'Items enter 50ms apart, inside the 30 to 80ms band. Interaction is never blocked while it plays.',
  },
  {
    id: 'timing',
    label: 'One duration per class',
    rule: 'timing-consistent',
    detail: 'All entrances share 200ms, all press feedback shares 140ms. Similar elements never use different timing.',
  },
  {
    id: 'focal',
    label: 'One focal point',
    rule: 'staging-one-focal-point',
    detail: 'Only the list moves. Nothing else on the page competes for attention while it enters.',
  },
  {
    id: 'reduced',
    label: 'Reduced motion',
    rule: 'gate-motion-tiers',
    detail: 'Tier 1 motion is removed, Tier 2 softens to a short fade, Tier 3 survives. Flip the switch to see it.',
  },
]

export default function Showcase() {
  const [run, setRun] = useState(0)
  const [reduced, setReduced] = useState(false)
  const [tried, setTried] = useState<Record<string, boolean>>({})

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(query.matches)
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches)
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  function toggleTried(id: string) {
    setTried((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const triedCount = ITEMS.filter((item) => tried[item.id]).length

  return (
    <div className="md-wrap" data-reduced={reduced}>
      <p className="md-note">
        A staggered list, press states, and a reduced-motion switch. Frequency
        tier: occasional. Purpose: feedback and explanation. Every motion uses
        transform and opacity only.
      </p>
      <div className="md-controls">
        <button
          type="button"
          className="md-button"
          onClick={() => setRun((value) => value + 1)}
        >
          Replay stagger
        </button>
        <button
          type="button"
          className="md-switch"
          role="switch"
          aria-checked={reduced}
          onClick={() => setReduced((value) => !value)}
        >
          <span className="md-switch-track" aria-hidden="true">
            <span className="md-switch-knob" />
          </span>
          Reduce motion
        </button>
      </div>
      <p className="md-note" aria-live="polite">
        {reduced
          ? 'Motion is reduced. Items appear instantly at their end state, the 50ms stagger is gone, and press feedback is an instant color change with no scale. Tier 1 motion is removed, Tier 2 softens to a short fade, Tier 3 survives.'
          : `Motion is on. ${ITEMS.length} items enter 50ms apart with ease-out. Press a row and it scales to 0.97 in 140ms. Flip the switch to see the reduced path.`}
      </p>
      <ul className="md-list" key={run}>
        {ITEMS.map((item, index) => (
          <li
            key={item.id}
            className="md-item"
            style={{ animationDelay: reduced ? '0ms' : `${index * STAGGER_MS}ms` }}
          >
            <button
              type="button"
              className="md-row"
              data-tried={tried[item.id] ?? false}
              aria-pressed={tried[item.id] ?? false}
              onClick={() => toggleTried(item.id)}
            >
              <span className="md-row-index" aria-hidden="true">
                {index + 1}
              </span>
              <span className="md-row-body">
                <span className="md-row-label">{item.label}</span>
                <span className="md-row-detail">{item.detail}</span>
              </span>
              <code className="md-rule">{item.rule}</code>
              <span className="md-check" aria-hidden="true">
                {tried[item.id] ? '✓' : ''}
              </span>
            </button>
          </li>
        ))}
      </ul>
      <p className="md-note">
        {triedCount} of {ITEMS.length} rows tried. Rules applied:
        timing-under-300ms, timing-consistent, easing-entrance-ease-out,
        physics-active-state, physics-no-excessive-stagger,
        staging-one-focal-point, gate-motion-tiers.
      </p>
    </div>
  )
}
