import { useState } from 'react'
import { Check, RotateCcw, Star } from 'lucide-react'
import { productById, formatPrice } from '../../shop/data'
import { BottleArt } from '../../shop/BottleArt'
import './styles.css'

const product = productById('trail-750')
const LETTERS = 'TRAIL 750'.split('')

/** local-12-principles-of-animation: the bottle is the one focal point.
 *  Squash and stretch on the drop, ease-out entrances, 40ms letter stagger,
 *  0.98 press state, one consistent 250ms timing for every user action. */
export default function Demo() {
  const [replay, setReplay] = useState(0)
  const [added, setAdded] = useState(false)
  return (
    <div className="tp-demo">
      <header className="tp-head">
        <span className="tp-word">AQUA</span>
        <button
          type="button"
          className="tp-replay"
          aria-label="Replay the bottle drop"
          onClick={() => setReplay((n) => n + 1)}
        >
          <RotateCcw size={18} strokeWidth={1.5} aria-hidden="true" />
          Replay
        </button>
      </header>

      <div className="tp-stage" key={replay}>
        <div className="tp-shadow" aria-hidden="true" />
        <div className="tp-bottle">
          <BottleArt product={product} size={220} />
        </div>
      </div>

      <h1 className="tp-name" aria-label={product.name}>
        {LETTERS.map((ch, i) => (
          <span key={i} aria-hidden="true" style={{ animationDelay: `${i * 40}ms` }}>
            {ch === ' ' ? '\u00a0' : ch}
          </span>
        ))}
      </h1>
      <p className="tp-tag">{product.tagline}</p>
      <p className="tp-price">
        {formatPrice(product.price)}
        <span className="tp-rating">
          <Star size={15} strokeWidth={1.5} fill="currentColor" aria-hidden="true" />
          {product.rating} · {product.reviews.toLocaleString()}
        </span>
      </p>
      <p className="tp-blurb">{product.blurb}</p>

      <button
        type="button"
        className="tp-cta"
        aria-live="polite"
        onClick={() => setAdded((v) => !v)}
      >
        {added ? (
          <>
            <Check size={20} strokeWidth={2} aria-hidden="true" /> Added to cart
          </>
        ) : (
          <>Add to cart — {formatPrice(product.price)}</>
        )}
      </button>
    </div>
  )
}
