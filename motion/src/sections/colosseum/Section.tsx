import { useEffect, useRef, useState } from 'react'
import './styles.css'

/** Words of the headline, each with its own entrance direction. */
const WORDS = [
  { text: 'THE', className: 'cl-word cl-word--from-tl' },
  { text: 'COLOSSEUM', className: 'cl-word cl-word--from-br' },
] as const

const ZOOM_MAX = 1.15

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}

export default function Section() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const rafRef = useRef(0)
  const [scale, setScale] = useState(1)
  const [ringsPaused, setRingsPaused] = useState(false)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setScale(1)
      return
    }
    const update = () => {
      const el = sectionRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const progress = clamp((window.innerHeight - rect.top) / window.innerHeight, 0, 1)
      setScale(1 + (ZOOM_MAX - 1) * progress)
    }
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      rafRef.current = window.requestAnimationFrame(() => {
        ticking = false
        update()
      })
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      window.cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <section
      className={`cl${ringsPaused ? ' cl--rings-paused' : ''}`}
      aria-labelledby="cl-heading"
      ref={sectionRef}
    >
      <div className="cl-media">
        <img
          className="cl-img"
          src="/images/colosseum-red.jpg"
          alt="The Colosseum in red duotone"
          style={{ transform: `scale(${scale})` }}
        />
        <div className="cl-scrim" aria-hidden="true" />
        <div className="cl-rings" aria-hidden="true">
          <span className="cl-ring cl-ring--outer" />
          <span className="cl-ring cl-ring--inner" />
        </div>
        <div className="cl-content">
          <h1 className="cl-title" id="cl-heading">
            {WORDS.map((word) => (
              <span key={word.text} className={word.className}>
                {word.text}
              </span>
            ))}
          </h1>
          <p className="cl-lede">Two thousand years of stone, still turning.</p>
          <p className="cl-credit">Motion D · arcs + timing</p>
          <button
            type="button"
            className="cl-rings-toggle"
            aria-pressed={ringsPaused}
            onClick={() => setRingsPaused((paused) => !paused)}
          >
            {ringsPaused ? 'Resume rings' : 'Pause rings'}
          </button>
        </div>
      </div>
    </section>
  )
}
