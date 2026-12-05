import { useEffect, useState } from 'react'
import './styles.css'

interface Demo {
  id: string
  principle: string
  rule: string
  what: string
  stage: string
}

const DEMOS: Demo[] = [
  {
    id: 'squash',
    principle: 'Squash and stretch',
    rule: 'physics-subtle-deformation',
    what: 'The ball squashes on impact and stretches in the air. Deformation stays inside 0.95 to 1.05, so it reads as weight, not jelly.',
    stage: 'squash',
  },
  {
    id: 'anticipation',
    principle: 'Anticipation',
    rule: 'easing-entrance-ease-out',
    what: 'The ball crouches down first, so the jump that follows reads as a jump instead of a teleport.',
    stage: 'anticipation',
  },
  {
    id: 'staging',
    principle: 'Staging',
    rule: 'staging-dim-background',
    what: 'One card is lit and the rest of the stage dims, so the eye has exactly one focal point.',
    stage: 'staging',
  },
  {
    id: 'follow-through',
    principle: 'Follow-through and overlapping action',
    rule: 'physics-spring-for-overshoot',
    what: 'The ball stops first and its tail settles after it, with an overshoot ease. Nothing stops all at once.',
    stage: 'follow-through',
  },
  {
    id: 'slow',
    principle: 'Slow in and slow out',
    rule: 'easing-entrance-ease-out',
    what: 'The dot eases in and out of its travel instead of moving at one flat speed, so the motion has a beginning and an end.',
    stage: 'slow',
  },
  {
    id: 'arcs',
    principle: 'Arcs',
    rule: 'easing-no-linear-motion',
    what: 'The ball travels on a curved path, never in a straight line. Living things move in arcs.',
    stage: 'arcs',
  },
  {
    id: 'secondary',
    principle: 'Secondary action',
    rule: 'staging-one-focal-point',
    what: 'The small dot bounces as a secondary action while the big ball stays the focal point. It supports, never competes.',
    stage: 'secondary',
  },
  {
    id: 'timing',
    principle: 'Timing',
    rule: 'timing-consistent',
    what: 'Three dots cross the same distance in the same 240ms. Identical timing for similar elements, every time.',
    stage: 'timing',
  },
]

export default function Showcase() {
  const [mounted, setMounted] = useState(false)
  const [plays, setPlays] = useState<Record<string, number>>({})

  useEffect(() => {
    setMounted(true)
  }, [])

  function play(id: string) {
    setPlays((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }))
  }

  return (
    <div className="p12-wrap">
      <p className="p12-note">
        Eight of Disney's 12 principles, adapted for the web. Every demo is
        user-initiated, runs in 240ms, and uses transform and opacity only.
      </p>
      <div className="p12-grid">
        {DEMOS.map((demo, index) => {
          const count = plays[demo.id] ?? 0
          return (
            <article
              key={demo.id}
              className="p12-card"
              data-mounted={mounted}
              style={{ transitionDelay: `${index * 30}ms` }}
            >
              <header className="p12-head">
                <h3>{demo.principle}</h3>
                <code className="p12-rule">{demo.rule}</code>
              </header>
              <div className="p12-stage" data-playing={count > 0}>
                {demo.stage === 'squash' && (
                  <span key={count} className="p12-ball p12-ball-squash" />
                )}
                {demo.stage === 'anticipation' && (
                  <span key={count} className="p12-ball p12-ball-anticipation" />
                )}
                {demo.stage === 'staging' && (
                  <>
                    <span className="p12-dim" />
                    <span key={count} className="p12-spot" />
                  </>
                )}
                {demo.stage === 'follow-through' && (
                  <>
                    <span className="p12-follow" key={count}>
                      <span className="p12-ball p12-ball-follow" />
                    </span>
                    <span className="p12-tail" key={`tail-${count}`} />
                  </>
                )}
                {demo.stage === 'slow' && (
                  <span key={count} className="p12-dot p12-dot-slow" />
                )}
                {demo.stage === 'arcs' && (
                  <span key={count} className="p12-ball p12-ball-arc" />
                )}
                {demo.stage === 'secondary' && (
                  <span className="p12-secondary" key={count}>
                    <span className="p12-ball p12-ball-main" />
                    <span className="p12-dot p12-dot-secondary" />
                  </span>
                )}
                {demo.stage === 'timing' && (
                  <span className="p12-timing" key={count}>
                    <span className="p12-dot p12-dot-timing" />
                    <span className="p12-dot p12-dot-timing" />
                    <span className="p12-dot p12-dot-timing" />
                  </span>
                )}
              </div>
              <p className="p12-what">{demo.what}</p>
              <button
                type="button"
                className="p12-button"
                onClick={() => play(demo.id)}
              >
                {count > 0 ? 'Replay' : 'Play'}
              </button>
            </article>
          )
        })}
      </div>
      <p className="p12-note">
        Rules applied from the skill: timing-under-300ms, timing-consistent,
        easing-entrance-ease-out, easing-no-linear-motion,
        physics-subtle-deformation, physics-spring-for-overshoot,
        physics-no-excessive-stagger, staging-one-focal-point,
        staging-dim-background, staging-z-index-hierarchy, physics-active-state.
      </p>
    </div>
  )
}
