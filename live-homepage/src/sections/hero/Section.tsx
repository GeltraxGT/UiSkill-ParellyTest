import { useEffect, useState } from 'react'
import './styles.css'

export default function HeroSection() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    const frame = requestAnimationFrame(() => setMounted(true))
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <section className="hero" aria-label="Ancient Rome, photographed in purple dusk">
      <div className="hero-scrim" aria-hidden="true" />
      <div className={`hero-glass${mounted ? ' is-mounted' : ''}`}>
        <p className="hero-eyebrow">Rome · Built to last</p>
        <h1 id="hero-title" className="hero-title">
          Stone that outlasted empires, shaped for today.
        </h1>
        <p className="hero-lede">
          Two thousand years ago, builders raised arches that still carry
          weight. This page is built the same way: one arch at a time, with
          craft that outlives fashion.
        </p>
        <div className="hero-actions">
          <a className="hero-cta hero-cta--primary" href="#gallery">
            Explore the story
          </a>
          <a className="hero-cta hero-cta--secondary" href="#places">
            See the four places
          </a>
        </div>
      </div>
      <a className="hero-scroll" href="#gallery" aria-label="Scroll to the gallery">
        <span>Scroll</span>
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
          <path d="M3 6l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
    </section>
  )
}
