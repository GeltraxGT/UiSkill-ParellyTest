import { useEffect, useState } from 'react'
import { Check, ChevronLeft, Star } from 'lucide-react'
import { BottleArt } from '../../shop/BottleArt'
import { formatPrice, productById } from '../../shop/data'
import './styles.css'

/** HIG by the book. Type scale from typography.md › Specifications, Large
 *  (default): Large Title 34, Title 2 22, Body 17, Footnote 13. One
 *  prominent button per view, title-style label starting with a verb
 *  (buttons.md › Content: "Add to Cart"). Grouped background with white
 *  cards (color.md › Platform considerations, Mobile: grouped backgrounds
 *  for grouped content). Motion is brief and purposeful (motion.md › Best
 *  practices): one 250ms entrance, 140ms press feedback, nothing more. */

const SPECS: { label: string; value: string }[] = [
  { label: 'Capacity', value: '750 ml' },
  { label: 'Insulation', value: '24h cold' },
  { label: 'Material', value: 'Double-wall steel' },
  { label: 'Care', value: 'Dishwasher safe' },
]

type CtaState = 'idle' | 'added'

export default function Demo() {
  const product = productById('trail-750')
  const [cta, setCta] = useState<CtaState>('idle')

  useEffect(() => {
    if (cta !== 'added') return
    const t = window.setTimeout(() => setCta('idle'), 2000)
    return () => window.clearTimeout(t)
  }, [cta])

  return (
    <div className="ap">
      <nav className="ap-nav" aria-label="Back">
        <button type="button" className="ap-back">
          <ChevronLeft size={22} aria-hidden="true" />
          Shop
        </button>
      </nav>
      <h1 className="ap-title">{product.name}</h1>

      <section className="ap-card ap-hero" aria-label="Trail 750 bottle">
        <BottleArt product={product} size={200} />
      </section>

      <section className="ap-card ap-info" aria-label="Product details">
        <p className="ap-tagline">{product.tagline}</p>
        <p className="ap-rating">
          <Star size={15} fill="#b45309" color="#b45309" aria-hidden="true" />
          {product.rating} · {product.reviews.toLocaleString()} reviews
        </p>
        <p className="ap-price">
          {formatPrice(product.price)}
          {product.compareAt ? <s>{formatPrice(product.compareAt)}</s> : null}
          {product.compareAt ? (
            <span className="ap-save">Save {formatPrice(product.compareAt - product.price)}</span>
          ) : null}
        </p>
        <button type="button" className="ap-cta" onClick={() => setCta('added')}>
          {cta === 'added' ? (
            <>
              <Check size={18} aria-hidden="true" />
              Added to Cart
            </>
          ) : (
            'Add to Cart'
          )}
        </button>
      </section>

      <section className="ap-card ap-specs" aria-label="Specifications">
        <ul>
          {SPECS.map(({ label, value }) => (
            <li key={label}>
              <span>{label}</span>
              <span>{value}</span>
            </li>
          ))}
        </ul>
      </section>

      <p className="ap-footnote">Free shipping over $50.</p>
    </div>
  )
}
