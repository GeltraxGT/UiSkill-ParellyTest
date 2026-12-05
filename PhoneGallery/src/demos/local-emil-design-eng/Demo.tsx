import { useState } from 'react'
import { Check, ChevronLeft, Star } from 'lucide-react'
import { productById, formatPrice } from '../../shop/data'
import { BottleArt } from '../../shop/BottleArt'
import './styles.css'

const COLOR_NAMES = ['Teal', 'Black', 'Amber']

/** Emil Kowalski's design engineering. Unseen details compound: a dark
 *  screen, one display headline, press feedback on everything, entrances
 *  from scale 0.95 with opacity 0, staggered 50ms, custom ease-out curves,
 *  @starting-style on the CTA bar. Impeccable cut the tagline (the blurb
 *  already says it), the secondary button, the badge, and the eyebrow; the
 *  back button is icon-only with an aria-label. */
export default function Demo() {
  const p = productById('trail-750')
  const [color, setColor] = useState(0)
  const [added, setAdded] = useState(false)

  return (
    <div className="em-screen">
      <header className="em-topbar">
        <button type="button" className="em-icon-btn" aria-label="Back">
          <ChevronLeft size={22} />
        </button>
        <span className="em-wordmark">Aqua</span>
        <span className="em-topbar-spacer" aria-hidden="true" />
      </header>

      <div className="em-stage">
        <BottleArt product={p} size={230} />
      </div>

      <div className="em-body">
        <h1 className="em-name">{p.name}</h1>
        <p className="em-rating">
          <Star size={14} fill="currentColor" aria-hidden="true" />
          <span>
            {p.rating} · {p.reviews.toLocaleString()} reviews
          </span>
        </p>
        <p className="em-price">
          <span className="em-price-now">{formatPrice(p.price)}</span>
          {p.compareAt ? <span className="em-price-was">{formatPrice(p.compareAt)}</span> : null}
        </p>
        <p className="em-blurb">{p.blurb}</p>

        <div className="em-colors" role="group" aria-label="Color">
          {p.colors.map((c, i) => (
            <button
              key={c}
              type="button"
              className="em-dot-btn"
              aria-pressed={i === color}
              aria-label={`Color ${COLOR_NAMES[i]}`}
              onClick={() => setColor(i)}
            >
              <span className="em-dot" style={{ background: c }} aria-hidden="true" />
            </button>
          ))}
          <span className="em-color-name">{COLOR_NAMES[color]}</span>
        </div>
      </div>

      <div className="em-cta-bar">
        <button
          type="button"
          className="em-cta"
          onClick={() => setAdded(true)}
        >
          <span key={added ? 'added' : 'idle'} className="em-cta-content">
            {added ? (
              <>
                <Check size={18} aria-hidden="true" /> Added to cart
              </>
            ) : (
              `Add to cart — ${formatPrice(p.price)}`
            )}
          </span>
        </button>
      </div>
    </div>
  )
}
