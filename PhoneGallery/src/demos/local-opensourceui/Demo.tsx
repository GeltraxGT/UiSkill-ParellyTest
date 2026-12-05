import { Star } from 'lucide-react'
import { formatPrice, productById } from '../../shop/data'
import { BottleArt } from '../../shop/BottleArt'
import { AddToCartButton } from './components/AddToCartButton'
import './styles.css'

/** local-opensourceui: neutral stage, serif display type, real copy-paste
 *  components. The raised add-to-cart key is the CTA; the editorial stat
 *  card carries the cold-retention fact. Flat surfaces, hairline borders,
 *  one accent reserved for state. */
export default function Demo() {
  const p = productById('trail-750')

  return (
    <div className="osu">
      <header className="osu-head osu-enter">
        <span className="osu-wordmark">Aqua</span>
        <span className="osu-series">Trail Series</span>
      </header>

      <h1 className="osu-display osu-enter" style={{ animationDelay: '60ms' }}>
        Trail 750
      </h1>
      <p className="osu-tagline osu-enter" style={{ animationDelay: '120ms' }}>
        Insulated steel · 24h cold
      </p>

      <div className="osu-hero osu-enter" style={{ animationDelay: '180ms' }}>
        <BottleArt product={p} size={200} />
      </div>

      <p className="osu-fact osu-enter" style={{ animationDelay: '240ms' }}>
        24 hours cold · double-wall steel
      </p>

      <div className="osu-buy osu-enter" style={{ animationDelay: '300ms' }}>
        <p className="osu-price">
          <span className="osu-price-now">{formatPrice(p.price)}</span>
          {p.compareAt ? <s>{formatPrice(p.compareAt)}</s> : null}
          <span className="osu-rating">
            <Star size={14} strokeWidth={2} aria-hidden />
            4.9 · 2,314 reviews
          </span>
        </p>
        <AddToCartButton
          className="osu-cta"
          label={`Add to cart — ${formatPrice(p.price)}`}
          loadingLabel="Adding..."
          addedLabel="Added to cart"
        />
        <p className="osu-ship">Free shipping over $50</p>
      </div>
    </div>
  )
}
