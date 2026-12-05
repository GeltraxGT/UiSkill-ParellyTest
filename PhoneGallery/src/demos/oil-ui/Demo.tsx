import { useState } from 'react'
import { Check, Star } from 'lucide-react'
import { productById, formatPrice } from '../../shop/data'
import { BottleArt } from '../../shop/BottleArt'
import './styles.css'

/** Oil-ui light path, one direction: "cold steel, warm trail".
 *  One hero moment — the bottle is the protagonist, everything else
 *  recedes. Groups separated by space, never by lines or boxes. */
export default function Demo() {
  const p = productById('trail-750')
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    if (added) return
    setAdded(true)
    globalThis.setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div className="oil-demo">
      <header className="oil-top">
        <span className="oil-word">AQUA</span>
        <span className="oil-rating">
          <Star size={14} fill="currentColor" aria-hidden="true" /> 4.9
        </span>
      </header>

      <div className="oil-art">
        <BottleArt product={p} size={300} />
      </div>

      <h1 className="oil-name">{p.name}</h1>
      <p className="oil-tag">{p.tagline}</p>

      <p className="oil-price">
        <span className="oil-price-now">{formatPrice(p.price)}</span>
        {p.compareAt ? <s className="oil-price-was">{formatPrice(p.compareAt)}</s> : null}
      </p>

      <button type="button" className="oil-cta" onClick={handleAdd}>
        {added ? (
          <>
            <Check size={18} strokeWidth={2.5} aria-hidden="true" /> Added to cart
          </>
        ) : (
          <>Add to cart — {formatPrice(p.price)}</>
        )}
      </button>
      <p className="oil-ship">Free shipping over $50</p>
    </div>
  )
}
