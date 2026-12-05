import { useState } from 'react'
import { Check, Pause, Play, RotateCcw, Star } from 'lucide-react'
import { productById, formatPrice } from '../../shop/data'
import { BottleArt } from '../../shop/BottleArt'
import { cn } from '../../shop/cn'
import './styles.css'

/**
 * motion_design demo. Gate result: frequency occasional, purpose
 * explanation + delight on first view, feedback on the CTA, state
 * indication on add. Ingredients, one line each:
 * - tool: CSS animations (predetermined motion, smooth under load)
 * - properties: transform and opacity only
 * - curve: ease-out cubic-bezier(0.23, 1, 0.32, 1) for entrances,
 *   ease-in-out for the ambient float, 140ms press feedback
 * - stagger: 60ms per entering element, one focal point at a time
 * - reduced motion: Tier 1 removed, Tier 2 fades to 200ms, Tier 3 kept;
 *   the ambient float has a visible pause control (WCAG 2.2.2)
 */

const product = productById('trail-750')

const COLOR_VARIANTS: Record<string, { name: string; gradient: string; accent: string }> = {
  '#0e7490': {
    name: 'Teal',
    gradient: 'linear-gradient(180deg,#67e8f9 0%,#0e7490 55%,#155e75 100%)',
    accent: '#0e7490',
  },
  '#171717': {
    name: 'Black',
    gradient: 'linear-gradient(180deg,#94a3b8 0%,#334155 55%,#0f172a 100%)',
    accent: '#334155',
  },
  '#b45309': {
    name: 'Amber',
    gradient: 'linear-gradient(180deg,#fdba74 0%,#ea580c 55%,#7c2d12 100%)',
    accent: '#ea580c',
  },
}

export default function Demo() {
  const [color, setColor] = useState(product.colors[0])
  const [paused, setPaused] = useState(false)
  const [replayKey, setReplayKey] = useState(0)
  const [added, setAdded] = useState(false)
  const variant = COLOR_VARIANTS[color]

  return (
    <div className={cn('md-screen', paused && 'md-paused')} key={replayKey}>
      <div className="md-panel">
        <div className="md-motion-bar">
          <button
            type="button"
            className="md-motion-btn"
            aria-pressed={paused}
            onClick={() => setPaused((p) => !p)}
          >
            {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
            {paused ? 'Resume motion' : 'Pause motion'}
          </button>
          <button type="button" className="md-motion-btn" onClick={() => setReplayKey((k) => k + 1)}>
            <RotateCcw size={14} aria-hidden="true" />
            Replay entrance
          </button>
        </div>

        <div className="md-bottle-enter">
          <div className="md-bottle-float">
            <div key={color} className="md-bottle-swap">
              <BottleArt
                product={{ ...product, gradient: variant.gradient, accent: variant.accent }}
                size={220}
              />
            </div>
          </div>
        </div>

        <h1 className="md-name md-stagger-1">{product.name}</h1>
        <p className="md-price md-stagger-2">
          {formatPrice(product.price)}
          {product.compareAt ? <s>{formatPrice(product.compareAt)}</s> : null}
          <span className="md-rating">
            <Star size={14} aria-hidden="true" fill="currentColor" />
            {product.rating} · {product.reviews.toLocaleString()} reviews
          </span>
        </p>
      </div>

      <main className="md-sheet md-stagger-3">
        <p className="md-blurb">{product.blurb}</p>

        <fieldset className="md-colors">
          <legend>Colour — {variant.name}</legend>
          <div className="md-swatches" role="radiogroup" aria-label="Colour">
            {product.colors.map((c) => (
              <button
                key={c}
                type="button"
                role="radio"
                aria-checked={color === c}
                aria-label={COLOR_VARIANTS[c].name}
                className={cn('md-swatch', color === c && 'md-swatch-selected')}
                style={{ background: c }}
                onClick={() => setColor(c)}
              >
                {color === c ? <Check size={16} aria-hidden="true" /> : null}
              </button>
            ))}
          </div>
        </fieldset>

        <button
          type="button"
          className="md-cta"
          onClick={() => setAdded(true)}
        >
          {added ? (
            <>
              <Check size={16} aria-hidden="true" /> Added
            </>
          ) : (
            `Add to cart — ${formatPrice(product.price)}`
          )}
        </button>

        <p role="status" className="md-status">
          {added ? `Added ${product.name} (${variant.name}) to your cart.` : ''}
        </p>
      </main>
    </div>
  )
}
