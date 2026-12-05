import { useEffect, useState } from 'react'
import { Check } from 'lucide-react'
import { productById, formatPrice } from '../../shop/data'
import { BottleArt } from '../../shop/BottleArt'
import './styles.css'

export default function Demo() {
  const product = productById('trail-750')
  const [added, setAdded] = useState(false)

  useEffect(() => {
    if (!added) return
    const t = setTimeout(() => setAdded(false), 2000)
    return () => clearTimeout(t)
  }, [added])

  return (
    <div className="dt-demo">
      <h1 className="dt-headline dt-enter">Trail 750, the bottle for long days out.</h1>
      <p className="dt-fact dt-enter">Ice still ice after 24 hours.</p>

      <div className="dt-bottle dt-enter">
        <BottleArt product={product} size={300} />
      </div>

      <p className="dt-price dt-enter">
        {formatPrice(product.price)}
        {product.compareAt ? <span>was {formatPrice(product.compareAt)}</span> : null}
      </p>

      <button type="button" className="dt-cta dt-enter" onClick={() => setAdded(true)}>
        {added ? (
          <>
            <Check size={16} aria-hidden="true" /> Added to cart
          </>
        ) : (
          'Add Trail 750 to cart'
        )}
      </button>
      <p className="dt-shipping dt-enter">Free shipping over $50.</p>
    </div>
  )
}
