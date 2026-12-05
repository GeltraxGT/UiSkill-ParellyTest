import { useState } from 'react'
import { Star } from 'lucide-react'
import { productById, formatPrice } from '../../shop/data'
import { BottleArt } from '../../shop/BottleArt'
import './styles.css'

/** Figma component contracts, made visible. The contract in contract.json
 *  defines primitive and semantic tokens first; every property in this
 *  file binds to a semantic token through CSS variables. The screen reads
 *  like a Figma canvas: one frame, variant annotations, and a strip naming
 *  only the tokens this frame actually binds. Impeccable cut the color
 *  picker (not part of this component set), the tagline, and the full token
 *  collection; the strip shows three bound tokens, nothing more. */
export default function Demo() {
  const p = productById('trail-750')
  const [added, setAdded] = useState(false)

  return (
    <div className="fc-canvas">
      <div className="fc-frame">
        <div className="fc-frame-head">
          <span className="fc-mono">ProductCard / Default</span>
          <span className="fc-variant">state=default · size=750ml</span>
        </div>

        <div className="fc-hero">
          <BottleArt product={p} size={200} />
        </div>

        <div className="fc-body">
          <h1 className="fc-name">{p.name}</h1>
          <p className="fc-meta">750 ml · Trail · Insulated steel</p>
          <p className="fc-rating">
            <Star size={14} fill="currentColor" aria-hidden="true" />
            <span>
              {p.rating} · {p.reviews.toLocaleString()} reviews
            </span>
          </p>
          <p className="fc-price">
            <span className="fc-price-now">{formatPrice(p.price)}</span>
            {p.compareAt ? <span className="fc-price-was">{formatPrice(p.compareAt)}</span> : null}
            {p.compareAt ? <span className="fc-save">Save {formatPrice(p.compareAt - p.price)}</span> : null}
          </p>
          <p className="fc-blurb">{p.blurb}</p>

          <button
            type="button"
            className="fc-cta"
            onClick={() => setAdded(true)}
          >
            {added ? 'Added to cart' : `Add to cart — ${formatPrice(p.price)}`}
          </button>
        </div>
      </div>

      <div className="fc-tokens" aria-label="Tokens bound in this frame">
        <p className="fc-tokens-title">Tokens bound in this frame</p>
        <ul className="fc-token-list">
          <li>
            <span className="fc-token-swatch" style={{ background: '#0e7490' }} aria-hidden="true" />
            <span className="fc-mono">color.action.primary</span>
            <span className="fc-mono fc-token-value">#0e7490</span>
          </li>
          <li>
            <span className="fc-token-swatch fc-token-radius" aria-hidden="true" />
            <span className="fc-mono">radius.md</span>
            <span className="fc-mono fc-token-value">12px</span>
          </li>
          <li>
            <span className="fc-token-swatch fc-token-space" aria-hidden="true" />
            <span className="fc-mono">space.4</span>
            <span className="fc-mono fc-token-value">16px</span>
          </li>
        </ul>
      </div>
    </div>
  )
}
