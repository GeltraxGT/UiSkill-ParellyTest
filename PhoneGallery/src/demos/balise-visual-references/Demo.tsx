import { useState } from 'react'
import { Check, Star } from 'lucide-react'
import { productById, formatPrice } from '../../shop/data'
import { BottleArt } from '../../shop/BottleArt'
import './styles.css'

/** Reference-led: three principles taken from the product's own world —
 *  cold light, trail wear, one ember. No external imagery, no invented
 *  sources: the references are the trail, the steel, and the cold. */
const REFERENCES = [
  {
    name: 'Cold light',
    swatch: 'linear-gradient(135deg,#e0f2fe,#7dd3fc)',
    principle: 'Pale cyan field, high-contrast type. The cold reads before the copy does.',
  },
  {
    name: 'Trail wear',
    swatch: 'linear-gradient(135deg,#475569,#0f172a)',
    principle: 'Matte slate, scuffed steel. Nothing glossy, nothing that fears a scratch.',
  },
  {
    name: 'One ember',
    swatch: 'linear-gradient(135deg,#fdba74,#ea580c)',
    principle: 'A single warm accent, used once. Warmth is a decision, not a palette.',
  },
]

export default function Demo() {
  const p = productById('trail-750')
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    if (added) return
    setAdded(true)
    globalThis.setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div className="bv-demo">
      <section className="bv-hero">
        <div className="bv-hero-art">
          <BottleArt product={p} size={240} />
        </div>
        <h1 className="bv-name">{p.name}</h1>
        <p className="bv-tag">{p.tagline}</p>
        <p className="bv-price">
          <span className="bv-price-now">{formatPrice(p.price)}</span>
          {p.compareAt ? <s className="bv-price-was">{formatPrice(p.compareAt)}</s> : null}
          <span className="bv-rating">
            <Star size={14} fill="currentColor" aria-hidden="true" /> 4.9 · 2,314 reviews
          </span>
        </p>
        <button type="button" className="bv-cta" onClick={handleAdd}>
          {added ? (
            <>
              <Check size={18} strokeWidth={2.5} aria-hidden="true" /> Added to cart
            </>
          ) : (
            <>Add to cart — {formatPrice(p.price)}</>
          )}
        </button>
        <p className="bv-blurb">{p.blurb}</p>
      </section>

      <section className="bv-refs">
        <h2>What the references taught</h2>
        <ul>
          {REFERENCES.map((r) => (
            <li key={r.name}>
              <span className="bv-swatch" style={{ background: r.swatch }} aria-hidden="true" />
              <div>
                <strong>{r.name}</strong>
                <p>{r.principle}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="bv-source">
          References: the product&rsquo;s own world — trail, steel, cold light. No external imagery.
        </p>
      </section>

    </div>
  )
}
