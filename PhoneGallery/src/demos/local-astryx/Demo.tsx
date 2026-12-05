import { useState } from 'react'
import { Check, ChevronLeft, ShoppingBag, Star } from 'lucide-react'
import { Theme } from '@astryxdesign/core/theme'
import { neutralTheme } from '@astryxdesign/theme-neutral/built'
import { Button } from '@astryxdesign/core/Button'
import { Badge } from '@astryxdesign/core/Badge'
import { Card } from '@astryxdesign/core/Card'
import '@astryxdesign/core/reset.css'
import '@astryxdesign/core/astryx.css'
import '@astryxdesign/theme-neutral/theme.css'
import { productById, formatPrice } from '../../shop/data'
import { BottleArt } from '../../shop/BottleArt'
import './styles.css'

const COLOR_NAMES = ['Teal', 'Black', 'Amber']

/** Astryx, neutral theme. The system speaks: real Button, Badge, and Card
 *  from @astryxdesign/core, 8pt spacing, hairline borders, one primary
 *  action. Impeccable cut the promo banner, the secondary CTA, and the
 *  eyebrow above the name; the heading carries its own weight. */
export default function Demo() {
  const p = productById('trail-750')
  const [color, setColor] = useState(0)
  const [added, setAdded] = useState(false)

  return (
    <div className="ax-screen">
      <header className="ax-topbar">
        <button type="button" className="ax-icon-btn" aria-label="Back">
          <ChevronLeft size={22} />
        </button>
        <span className="ax-wordmark">Aqua</span>
        <button type="button" className="ax-icon-btn" aria-label="Cart">
          <ShoppingBag size={20} />
        </button>
      </header>

      <div className="ax-hero">
        <Theme theme={neutralTheme}>
          <Card variant="muted">
            <div className="ax-hero-inner">
              <Badge variant="success" label="Best seller" />
              <BottleArt product={p} size={220} />
            </div>
          </Card>
        </Theme>
      </div>

      <div className="ax-body">
        <h1 className="ax-name">{p.name}</h1>
        <p className="ax-tagline">{p.tagline}</p>
        <p className="ax-rating">
          <Star size={15} fill="currentColor" aria-hidden="true" />
          <span>
            {p.rating} · {p.reviews.toLocaleString()} reviews
          </span>
        </p>

        <p className="ax-price">
          <span className="ax-price-now">{formatPrice(p.price)}</span>
          {p.compareAt ? <span className="ax-price-was">{formatPrice(p.compareAt)}</span> : null}
          {p.compareAt ? <span className="ax-save">Save {formatPrice(p.compareAt - p.price)}</span> : null}
        </p>

        <div className="ax-colors" role="group" aria-label="Color">
          {p.colors.map((c, i) => (
            <button
              key={c}
              type="button"
              className="ax-swatch"
              style={{ background: c }}
              aria-pressed={i === color}
              aria-label={`Color ${COLOR_NAMES[i]}`}
              onClick={() => setColor(i)}
            >
              {i === color ? <Check size={18} strokeWidth={2.5} aria-hidden="true" className="ax-swatch-check" /> : null}
            </button>
          ))}
          <span className="ax-color-name">Color — {COLOR_NAMES[color]}</span>
        </div>

        <p className="ax-blurb">{p.blurb}</p>
      </div>

      <div className="ax-cta">
        <Theme theme={neutralTheme}>
          <Button
            label={added ? 'Added to cart' : `Add to cart — ${formatPrice(p.price)}`}
            variant="primary"
            size="lg"
            width="100%"
            onClick={() => setAdded(true)}
          />
        </Theme>
      </div>
    </div>
  )
}
