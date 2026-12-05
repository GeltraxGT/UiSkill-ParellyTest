import { useEffect, useState } from 'react'
import { Check, Star } from 'lucide-react'
import { BottleArt } from '../../shop/BottleArt'
import { formatPrice, productById } from '../../shop/data'
import './styles.css'

/** Gate (local-animate build sequence, step 1): a product screen is seen
 *  occasionally, so standard animation is allowed. Purposes, named before
 *  any curve was picked: feedback (the CTA press), spatial consistency
 *  (the bottle rises out of its stage), state indication (idle to added).
 *  Tool: CSS animation for the predetermined mount, CSS transitions for
 *  everything triggered. Properties: transform and opacity only.
 *  Curve: the existing --ease-out token. Durations: entrance 250ms,
 *  stagger 60ms, press 140ms. */

/** Color names live in one table, so swatches are never color alone. */
const COLOR_NAMES: Record<string, string> = {
  '#0e7490': 'Teal',
  '#171717': 'Stone',
  '#b45309': 'Amber',
}

type CtaState = 'idle' | 'added'

export default function Demo() {
  const product = productById('trail-750')
  const [color, setColor] = useState(product.colors[0])
  const [cta, setCta] = useState<CtaState>('idle')

  useEffect(() => {
    if (cta !== 'added') return
    const t = window.setTimeout(() => setCta('idle'), 2000)
    return () => window.clearTimeout(t)
  }, [cta])

  return (
    <div className="an">
      <section className="an-stage" aria-label="Trail 750 bottle">
        <div className="an-bottle">
          <BottleArt product={product} size={240} />
        </div>
        <h1 className="an-name">{product.name}</h1>
        <p className="an-tagline">{product.tagline}</p>
      </section>

      <div className="an-body">
        <p className="an-rating">
          <Star size={15} fill="#b45309" color="#b45309" aria-hidden="true" />
          {product.rating} · {product.reviews.toLocaleString()} reviews
        </p>
        <p className="an-blurb">{product.blurb}</p>
        <p className="an-price">
          {formatPrice(product.price)}
          {product.compareAt ? <s>{formatPrice(product.compareAt)}</s> : null}
        </p>

        <div className="an-colors" role="group" aria-label="Choose a color">
          <span className="an-colors-label">Color — {COLOR_NAMES[color] ?? color}</span>
          <div className="an-swatches">
            {product.colors.map((c) => (
              <button
                key={c}
                type="button"
                className="an-swatch"
                style={{ background: c }}
                aria-label={COLOR_NAMES[c] ?? c}
                aria-pressed={color === c}
                onClick={() => setColor(c)}
              >
                {color === c ? <Check size={16} color={c === '#f5f5f4' ? '#171717' : '#fff'} aria-hidden="true" /> : null}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          className="an-cta"
          onClick={() => setCta('added')}
        >
          {cta === 'added' ? (
            <>
              <Check size={18} aria-hidden="true" />
              Added to cart
            </>
          ) : (
            <>Add to cart — {formatPrice(product.price)}</>
          )}
        </button>
      </div>
    </div>
  )
}
