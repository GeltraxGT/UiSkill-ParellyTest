import { useState } from 'react'
import './styles.css'

const WORDS = 'ROME · STONE · LIGHT · TIME · '

export default function Section() {
  const [paused, setPaused] = useState(false)

  return (
    <section className="cm" aria-label="Colonnade — marquee wrap">
      <div className="cm-scrim" aria-hidden="true" />
      <div className="cm-content">
        <p className="cm-eyebrow">Motion B · looping text</p>
        <h2 className="cm-headline">Columns that carry the sky.</h2>
        <p className="cm-lede">
          A red colonnade, and a sentence that never ends — it wraps the
          columns and comes back for more.
        </p>
      </div>
      <div className="cm-marquee" aria-label="Rome, stone, light, time, repeating">
        <div className={`cm-track${paused ? ' cm-track--paused' : ''}`}>
          <span className="cm-run">{WORDS.repeat(4)}</span>
          <span className="cm-run" aria-hidden="true">
            {WORDS.repeat(4)}
          </span>
        </div>
      </div>
      <div className="cm-controls">
        <button
          type="button"
          className="cm-pause"
          aria-pressed={paused}
          onClick={() => setPaused((p) => !p)}
        >
          {paused ? 'Play marquee' : 'Pause marquee'}
        </button>
        <span className="cm-credit">Motion B · looping text</span>
      </div>
    </section>
  )
}
