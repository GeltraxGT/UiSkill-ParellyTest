import { useState } from 'react'
import './styles.css'

type CurveId = 'ease-out' | 'ease-in-out'

interface HeroElement {
  key: string
  label: string
  durationMs: number
  staggerMs: number
  purpose: string
}

// One typed table drives both the hero and the spec table below, so the
// values the user reads are the values the animation runs.
const ELEMENTS: HeroElement[] = [
  { key: 'headline', label: 'Headline', durationMs: 250, staggerMs: 0, purpose: 'Explanation' },
  { key: 'support', label: 'Supporting text', durationMs: 250, staggerMs: 50, purpose: 'Explanation' },
  { key: 'cta', label: 'Primary button', durationMs: 200, staggerMs: 100, purpose: 'Feedback' },
]

const CURVES: Record<CurveId, { label: string; value: string; tableRow: string }> = {
  'ease-out': {
    label: 'Ease-out',
    value: 'cubic-bezier(0.23, 1, 0.32, 1)',
    tableRow: 'Entering or exiting',
  },
  'ease-in-out': {
    label: 'Ease-in-out',
    value: 'cubic-bezier(0.77, 0, 0.175, 1)',
    tableRow: 'Moving / morphing on screen',
  },
}

export default function Showcase() {
  const [run, setRun] = useState(0)
  const [curve, setCurve] = useState<CurveId>('ease-out')

  function replay() {
    setRun((r) => r + 1)
  }

  return (
    <div className="an-wrap">
      <p className="an-gate">
        Gate: rare / first-time tier, purpose <strong>explanation</strong> —
        this entrance demonstrates how the motion works, it is not decoration
        on data the user reads. No spring curve is offered: a spring needs a
        motion library and none is installed, and inventing a cubic-bezier
        would break the skill rule against approximated values.
      </p>

      <div className="an-controls">
        <button type="button" className="an-button" onClick={replay}>
          Replay entrance
        </button>
        <span className="an-toggle" role="group" aria-label="Entrance curve">
          <span className="an-toggle-label">Curve</span>
          {(Object.keys(CURVES) as CurveId[]).map((id) => (
            <button
              key={id}
              type="button"
              className="an-toggle-button"
              aria-pressed={curve === id}
              onClick={() => setCurve(id)}
            >
              {CURVES[id].label}
            </button>
          ))}
        </span>
      </div>

      <div className="an-hero" data-curve={curve} key={run} aria-label="Hero entrance demo">
        <h3
          className="an-item"
          style={{ animationDuration: `${ELEMENTS[0].durationMs}ms`, animationDelay: `${ELEMENTS[0].staggerMs}ms` }}
        >
          Motion that earns its place
        </h3>
        <p
          className="an-item"
          style={{ animationDuration: `${ELEMENTS[1].durationMs}ms`, animationDelay: `${ELEMENTS[1].staggerMs}ms` }}
        >
          Every curve, duration and stagger below comes from the skill tables.
          Nothing is hand-rolled. The entrance starts at scale 0.95 with
          opacity 0 and lands in under 300ms.
        </p>
        <button
          type="button"
          className="an-item an-cta"
          style={{ animationDuration: `${ELEMENTS[2].durationMs}ms`, animationDelay: `${ELEMENTS[2].staggerMs}ms` }}
          onClick={() => setRun((r) => r + 1)}
        >
          See it again
        </button>
      </div>

      <table className="an-table">
        <caption>Exact ingredients, from the skill tables</caption>
        <thead>
          <tr>
            <th>Element</th>
            <th>Duration</th>
            <th>Stagger</th>
            <th>Curve</th>
            <th>Purpose</th>
          </tr>
        </thead>
        <tbody>
          {ELEMENTS.map((el) => (
            <tr key={el.key}>
              <td>{el.label}</td>
              <td>{el.durationMs}ms</td>
              <td>{el.staggerMs}ms</td>
              <td>
                <code>
                  {CURVES[curve].label} {CURVES[curve].value}
                </code>
              </td>
              <td>{el.purpose}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="an-note">
        Active curve: <strong>{CURVES[curve].label}</strong> (
        {CURVES[curve].value}) — the skill table row “{CURVES[curve].tableRow}”.
        Press feedback on both buttons is 160ms, scale 0.97, per the
        button-press recipe. Reduced motion shows the end state with no
        movement.
      </p>
    </div>
  )
}
