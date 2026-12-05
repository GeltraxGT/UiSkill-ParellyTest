import { useEffect, useRef, useState } from 'react'
import { Check, Minus, Plus, Star } from 'lucide-react'
import { productById, formatPrice } from '../../shop/data'
import { BottleArt } from '../../shop/BottleArt'
import './styles.css'

const COLORS = [
  { value: '#0e7490', name: 'Teal' },
  { value: '#171717', name: 'Stone' },
  { value: '#b45309', name: 'Amber' },
] as const

export default function Demo() {
  const product = productById('trail-750')
  const [color, setColor] = useState(0)
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
  const swatchRefs = useRef<(HTMLButtonElement | null)[]>([])

  useEffect(() => {
    if (!added) return
    const t = setTimeout(() => setAdded(false), 2000)
    return () => clearTimeout(t)
  }, [added])

  const onSwatchKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft' && e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return
    e.preventDefault()
    const dir = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1
    const next = (index + dir + COLORS.length) % COLORS.length
    setColor(next)
    swatchRefs.current[next]?.focus()
  }

  return (
    <div className="us-demo">
      <header className="us-head us-in">
        <span className="us-wordmark">AQUA</span>
        <span className="us-spec">SPEC</span>
      </header>

      <div className="us-panel us-in">
        <BottleArt product={product} size={220} />
        <p className="us-data">750 ML · STEEL · 24H COLD</p>
      </div>

      <h1 className="us-name us-in">{product.name}</h1>
      <p className="us-price us-in">
        {formatPrice(product.price)}
        {product.compareAt ? <s>{formatPrice(product.compareAt)}</s> : null}
      </p>
      <p className="us-rating us-in">
        <Star size={14} aria-hidden="true" /> {product.rating} · {product.reviews.toLocaleString()} reviews
      </p>

      <div className="us-field us-in">
        <span className="us-label" id="us-color-label">Color — {COLORS[color].name}</span>
        <div className="us-swatches" role="radiogroup" aria-labelledby="us-color-label">
          {COLORS.map((c, i) => (
            <button
              key={c.value}
              ref={(el) => {
                swatchRefs.current[i] = el
              }}
              type="button"
              role="radio"
              aria-checked={i === color}
              aria-label={c.name}
              tabIndex={i === color ? 0 : -1}
              data-slot="us-swatch"
              data-pressed={i === color}
              className="us-swatch"
              style={{ background: c.value }}
              onClick={() => setColor(i)}
              onKeyDown={(e) => onSwatchKeyDown(e, i)}
            >
              {i === color ? <Check size={16} aria-hidden="true" className="us-check" /> : null}
            </button>
          ))}
        </div>
        <p className="us-hint">Arrow keys change color</p>
      </div>

      <div className="us-field us-in">
        <span className="us-label" id="us-qty-label">Quantity</span>
        <div className="us-stepper" role="group" aria-labelledby="us-qty-label">
          <button
            type="button"
            aria-label="Decrease quantity"
            data-slot="us-step"
            disabled={qty <= 1}
            onClick={() => setQty((q) => Math.max(1, q - 1))}
          >
            <Minus size={18} aria-hidden="true" />
          </button>
          <output aria-live="polite" aria-label="Quantity">
            {qty}
          </output>
          <button
            type="button"
            aria-label="Increase quantity"
            data-slot="us-step"
            disabled={qty >= 9}
            onClick={() => setQty((q) => Math.min(9, q + 1))}
          >
            <Plus size={18} aria-hidden="true" />
          </button>
        </div>
      </div>

      <button
        type="button"
        className="us-cta us-in"
        data-slot="us-cta"
        data-pressed={added}
        onClick={() => setAdded(true)}
      >
        {added ? (
          <>
            <Check size={16} aria-hidden="true" /> Added
          </>
        ) : (
          `Add to cart — ${formatPrice(product.price * qty)}`
        )}
      </button>
      <p className="us-hint us-foot">Tab moves between controls</p>
    </div>
  )
}
