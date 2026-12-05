import { useState } from 'react'
import './styles.css'

const WORDS = ['Stone', 'that', 'outlasted', 'empires,', 'still', 'moving.']

export default function Section() {
  const [paused, setPaused] = useState(false)
  return (
    <section
      className="aq"
      aria-label="Aqueduct — slow drift"
      data-paused={paused ? 'true' : 'false'}
    >
      <div className="aq-drift" aria-hidden="true" />
      <div className="aq-scrim" aria-hidden="true" />
      <div className="aq-content">
        <p className="aq-eyebrow">Motion A · slow in and slow out</p>
        <h2 className="aq-headline">
          {WORDS.map((word, i) => (
            <span
              className="aq-word"
              key={word}
              style={{ animationDelay: `${i * 60}ms` }}
            >
              {word}
            </span>
          ))}
        </h2>
        <p className="aq-lede">
          Two thousand years of stone, still drifting across the dusk.
        </p>
        <button
          type="button"
          className="aq-pause"
          aria-pressed={paused}
          onClick={() => setPaused((p) => !p)}
        >
          {paused ? 'Resume drift' : 'Pause drift'}
        </button>
      </div>
    </section>
  )
}
