import { useState } from 'react'
import { Check, ShoppingBag, Star } from 'lucide-react'
import { productById, formatPrice } from '../../shop/data'
import { BottleArt } from '../../shop/BottleArt'
import './styles.css'

const product = productById('trail-750')

/** designer-skills: the bundle as a system. Tokens in three tiers, a
 *  4-column grid, a 1.25 type ratio, proximity grouping, one filled CTA. */
export default function Demo() {
  const [added, setAdded] = useState(false)
  return (
    <div className="ds-demo">
      <header className="ds-head">
        <span className="ds-word">AQUA</span>
        <button type="button" className="ds-iconbtn" aria-label="View cart">
          <ShoppingBag size={22} strokeWidth={1.5} />
        </button>
      </header>

      <div className="ds-hero">
        <BottleArt product={product} size={200} />
      </div>

      <h1 className="ds-name">{product.name}</h1>
      <p className="ds-tag">{product.tagline}</p>
      <p className="ds-price">
        {formatPrice(product.price)}
        {product.compareAt ? <s>{formatPrice(product.compareAt)}</s> : null}
        <span className="ds-save">Save $8</span>
      </p>
      <p className="ds-blurb">{product.blurb}</p>

      <dl className="ds-specs">
        <div className="ds-spec">
          <dt>Capacity</dt>
          <dd>750 ml</dd>
        </div>
        <div className="ds-spec">
          <dt>Cold</dt>
          <dd>24 hours</dd>
        </div>
        <div className="ds-spec">
          <dt>Body</dt>
          <dd>Double-wall steel</dd>
        </div>
      </dl>

      <p className="ds-reviews" aria-label={`Rated ${product.rating} out of 5 from ${product.reviews} reviews`}>
        <Star size={15} fill="currentColor" aria-hidden="true" /> {product.rating} · {product.reviews.toLocaleString()} reviews
      </p>

      <button
        type="button"
        className="ds-cta"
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

      <p className="ds-ship">Free shipping over $50 · 30-day returns</p>
    </div>
  )
}
