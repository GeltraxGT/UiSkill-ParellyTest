import { useState } from 'react'
import { Check, ChevronLeft, Heart, Star, Truck } from 'lucide-react'
import { productById, formatPrice } from '../../shop/data'
import { BottleArt } from '../../shop/BottleArt'
import './styles.css'

const product = productById('trail-750')

/** interface_polish: polish you can feel. Layered shadows for elevation,
 *  outer radius = inner radius + padding, tabular numerals, 0.96 press,
 *  50ms stagger, one SVG per icon at a matched stroke weight. */
export default function Demo() {
  const [color, setColor] = useState(0)
  const [added, setAdded] = useState(false)
  return (
    <div className="ip-demo">
      <header className="ip-head">
        <button type="button" className="ip-iconbtn" aria-label="Back">
          <ChevronLeft size={22} strokeWidth={1.5} />
        </button>
        <span className="ip-word">Aqua</span>
        <button type="button" className="ip-iconbtn" aria-label="Save to favorites">
          <Heart size={22} strokeWidth={1.5} />
        </button>
      </header>

      <div className="ip-card">
        <div className="ip-art">
          <BottleArt product={product} size={200} />
        </div>
        <h1 className="ip-name">{product.name}</h1>
        <p className="ip-rating">
          <Star size={16} strokeWidth={1.5} fill="currentColor" aria-hidden="true" />
          <span>{product.rating}</span>
          <span className="ip-reviews">({product.reviews.toLocaleString()} reviews)</span>
        </p>
        <p className="ip-price">
          {formatPrice(product.price)}
          {product.compareAt ? <s>{formatPrice(product.compareAt)}</s> : null}
        </p>
        <div className="ip-colors" role="group" aria-label="Choose a color">
          {product.colors.map((c, i) => (
            <button
              key={c}
              type="button"
              className="ip-swatch"
              style={{ background: c }}
              aria-pressed={i === color}
              aria-label={`Color ${i + 1}`}
              onClick={() => setColor(i)}
            >
              {i === color ? <Check size={16} strokeWidth={2} aria-hidden="true" /> : null}
            </button>
          ))}
        </div>
        <button
          type="button"
          className="ip-cta"
          aria-live="polite"
          onClick={() => setAdded((v) => !v)}
        >
          {added ? (
            <>
              <Check size={20} strokeWidth={2} aria-hidden="true" /> Added
            </>
          ) : (
            <>Add to cart</>
          )}
        </button>
      </div>

      <p className="ip-ship">
        <Truck size={16} strokeWidth={1.5} aria-hidden="true" />
        Free shipping over $50
      </p>
    </div>
  )
}
