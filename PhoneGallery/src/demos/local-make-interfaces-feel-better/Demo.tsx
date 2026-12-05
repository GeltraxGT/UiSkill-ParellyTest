import { useState } from 'react'
import { Check, Minus, Plus, ShoppingBag, Snowflake, Star } from 'lucide-react'
import { formatPrice, productById } from '../../shop/data'
import { BottleArt } from '../../shop/BottleArt'
import { cn } from '../../shop/cn'
import './styles.css'

const COLOR_NAMES: Record<string, string> = {
  '#0e7490': 'Teal',
  '#171717': 'Stone',
  '#b45309': 'Amber',
}

/** make-interfaces-feel-better: the polish IS the design. Concentric radii,
 *  optical alignment, shadows for elevation, tabular prices, scale 0.96 on
 *  press, staggered entrance in ~100ms steps, icon stroke matched to text. */
export default function Demo() {
  const p = productById('trail-750')
  const [color, setColor] = useState(p.colors[0])
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    if (added) return
    setAdded(true)
    globalThis.setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div className="mif">
      <h1 className="mif-title mif-enter" style={{ animationDelay: '100ms' }}>
        Trail 750
      </h1>
      <p className="mif-rating mif-enter" style={{ animationDelay: '200ms' }}>
        <Star size={15} strokeWidth={1.5} aria-hidden />
        <span>
          {p.rating} · <span className="mif-tabular">{p.reviews.toLocaleString()}</span> reviews
        </span>
      </p>

      <div className="mif-hero mif-enter" style={{ animationDelay: '300ms' }}>
        <BottleArt product={p} size={240} />
      </div>

      <p className="mif-blurb mif-enter" style={{ animationDelay: '400ms' }}>
        {p.blurb}
      </p>

      <div className="mif-row mif-enter" style={{ animationDelay: '500ms' }}>
        <span className="mif-label" id="mif-color-label">
          Colour — {COLOR_NAMES[color]}
        </span>
        <div className="mif-swatches" role="group" aria-labelledby="mif-color-label">
          {p.colors.map((c) => (
            <button
              key={c}
              type="button"
              className={cn('mif-swatch', color === c && 'mif-swatch--on')}
              style={{ backgroundColor: c }}
              aria-pressed={color === c}
              aria-label={`${COLOR_NAMES[c]} bottle`}
              onClick={() => setColor(c)}
            >
              {color === c ? <Check size={18} strokeWidth={2} aria-hidden /> : null}
            </button>
          ))}
        </div>
      </div>

      <div className="mif-row mif-enter" style={{ animationDelay: '600ms' }}>
        <span className="mif-label" id="mif-qty-label">
          Quantity
        </span>
        <div className="mif-stepper" role="group" aria-labelledby="mif-qty-label">
          <button
            type="button"
            className="mif-step"
            aria-label="Decrease quantity"
            disabled={qty <= 1}
            onClick={() => setQty((q) => Math.max(1, q - 1))}
          >
            <Minus size={16} strokeWidth={2} aria-hidden />
          </button>
          <span className="mif-tabular mif-qty" aria-live="polite">
            {qty}
          </span>
          <button
            type="button"
            className="mif-step"
            aria-label="Increase quantity"
            onClick={() => setQty((q) => q + 1)}
          >
            <Plus size={16} strokeWidth={2} aria-hidden />
          </button>
        </div>
      </div>

      <div className="mif-buy mif-enter" style={{ animationDelay: '700ms' }}>
        <p className="mif-price">
          <span className="mif-tabular">{formatPrice(p.price * qty)}</span>
          {p.compareAt ? <s className="mif-tabular">{formatPrice(p.compareAt * qty)}</s> : null}
        </p>
        <button type="button" className={cn('mif-cta', added && 'mif-cta--added')} onClick={handleAdd}>
          {added ? (
            <>
              <Check size={18} strokeWidth={2.5} aria-hidden /> Added to cart
            </>
          ) : (
            <>
              <ShoppingBag size={18} strokeWidth={2} aria-hidden /> Add to cart
            </>
          )}
        </button>
      </div>

      <p className="mif-spec mif-enter" style={{ animationDelay: '800ms' }}>
        <Snowflake size={15} strokeWidth={1.5} aria-hidden />
        <span>24h cold · sweat-free grip · BPA-free</span>
      </p>
    </div>
  )
}
