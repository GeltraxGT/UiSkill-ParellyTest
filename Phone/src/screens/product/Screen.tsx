import { useEffect, useRef, useState } from 'react'
import { Check, ChevronLeft, Droplets, Leaf, Minus, Plus, ShieldCheck, Star } from 'lucide-react'
import { Theme } from '@astryxdesign/core/theme'
import { neutralTheme } from '@astryxdesign/theme-neutral/built'
import { Button } from '@astryxdesign/core/Button'
import '@astryxdesign/core/reset.css'
import '@astryxdesign/core/astryx.css'
import '@astryxdesign/theme-neutral/theme.css'
import { formatPrice, productById } from '../../shop/data'
import { useCart } from '../../shop/cart'
import { BottleArt } from '../../shop/BottleArt'
import type { ShopNav } from '../../shop/types'
import './styles.css'

const COLOR_NAMES: Record<string, string> = {
  '#0e7490': 'Teal',
  '#171717': 'Black',
  '#b45309': 'Amber',
  '#334155': 'Slate',
  '#7c3aed': 'Violet',
  '#f5f5f4': 'Stone',
  '#be185d': 'Rose',
  '#7dd3fc': 'Sky',
  '#f9a8d4': 'Blush',
  '#86efac': 'Mint',
  '#dc2626': 'Red',
  '#d6d3d1': 'Sand',
}

function colorName(hex: string): string {
  return COLOR_NAMES[hex] ?? hex
}

/** White check on dark swatches, ink check on light ones, so the selected
 *  mark is always visible. Luminance threshold 0.6 on the sRGB value. */
function isLight(hex: string): boolean {
  const r = parseInt(hex.slice(1, 3), 16) / 255
  const g = parseInt(hex.slice(3, 5), 16) / 255
  const b = parseInt(hex.slice(5, 7), 16) / 255
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.6
}

const DEFAULT_FACTS = [
  { icon: ShieldCheck, text: 'Double-wall vacuum steel' },
  { icon: Leaf, text: 'BPA-free' },
  { icon: Droplets, text: 'Dishwasher safe' },
]

const BLOOM_FACTS = [
  { icon: ShieldCheck, text: 'Borosilicate glass' },
  { icon: Leaf, text: 'Bamboo lid that seals' },
  { icon: Droplets, text: 'BPA-free' },
]

function findProduct(id: string) {
  try {
    return productById(id)
  } catch {
    return null
  }
}

export default function ProductScreen({ go, id }: { go: ShopNav['go']; id: string }) {
  const { add } = useCart()
  const product = findProduct(id)
  const [color, setColor] = useState(product?.colors[0] ?? '')
  const [size, setSize] = useState(product?.sizes[0] ?? '')
  const [qty, setQty] = useState(1)
  const [state, setState] = useState<'idle' | 'added' | 'view'>('idle')
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  if (!product) {
    return (
      <div className="pd-root pd-notfound">
        <h1>Bottle not found</h1>
        <p>That bottle is not in the shop anymore.</p>
        <button type="button" className="pd-back-home" onClick={() => go({ name: 'home' })}>
          Back to shop
        </button>
      </div>
    )
  }

  const total = product.price * qty
  const facts = product.id === 'bloom-500' ? BLOOM_FACTS : DEFAULT_FACTS
  const item = product

  function handleCta() {
    if (state === 'view') {
      go({ name: 'cart' })
      return
    }
    if (state === 'added') {
      go({ name: 'cart' })
      return
    }
    add({ productId: item.id, color, size }, qty)
    setState('added')
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setState('view'), 2000)
  }

  const ctaLabel =
    state === 'added' ? 'Added ✓' : state === 'view' ? 'View cart' : `Add to cart — ${formatPrice(total)}`

  return (
    <div className="pd-root">
      <div className="pd-topbar">
        <button
          type="button"
          className="pd-back"
          aria-label="Back to shop"
          onClick={() => go({ name: 'home' })}
        >
          <ChevronLeft size={22} />
        </button>
      </div>

      <div className="pd-hero" style={{ backgroundColor: `${product.accent}14` }}>
        <BottleArt product={product} size={240} />
      </div>

      <div className="pd-body">
        <h1 className="pd-name">{product.name}</h1>
        <p className="pd-tagline">{product.tagline}</p>

        <p className="pd-rating">
          <span className="pd-stars" aria-hidden="true">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={15} fill="currentColor" strokeWidth={0} />
            ))}
          </span>
          <span>
            {product.rating.toFixed(1)} · {product.reviews.toLocaleString()} reviews
          </span>
        </p>

        <p className="pd-price">
          <span className="pd-price-now">{formatPrice(product.price)}</span>
          {product.compareAt ? <s className="pd-price-was">{formatPrice(product.compareAt)}</s> : null}
        </p>

        <p className="pd-blurb">{product.blurb}</p>

        <div className="pd-picker">
          <p className="pd-picker-label" id="pd-color-label">
            Color — {colorName(color)}
          </p>
          <div className="pd-swatches" role="group" aria-labelledby="pd-color-label">
            {product.colors.map((c) => (
              <button
                key={c}
                type="button"
                className="pd-swatch"
                style={{ backgroundColor: c }}
                aria-label={`Color ${colorName(c)}`}
                aria-pressed={color === c}
                onClick={() => setColor(c)}
              >
                {color === c ? <Check size={18} color={isLight(c) ? '#171717' : '#fff'} strokeWidth={3} /> : null}
              </button>
            ))}
          </div>
        </div>

        {product.sizes.length > 1 ? (
          <div className="pd-picker">
            <p className="pd-picker-label" id="pd-size-label">
              Size
            </p>
            <div className="pd-sizes" role="group" aria-labelledby="pd-size-label">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  className="pd-size"
                  aria-pressed={size === s}
                  onClick={() => setSize(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        ) : null}

        <div className="pd-picker">
          <p className="pd-picker-label" id="pd-qty-label">
            Quantity
          </p>
          <div className="pd-stepper" role="group" aria-labelledby="pd-qty-label">
            <button
              type="button"
              className="pd-step"
              aria-label="Decrease quantity"
              disabled={qty <= 1}
              onClick={() => setQty((q) => Math.max(1, q - 1))}
            >
              <Minus size={18} />
            </button>
            <span className="pd-qty" aria-live="polite">
              {qty}
            </span>
            <button
              type="button"
              className="pd-step"
              aria-label="Increase quantity"
              onClick={() => setQty((q) => q + 1)}
            >
              <Plus size={18} />
            </button>
          </div>
        </div>

        <ul className="pd-facts">
          {facts.map((f) => (
            <li key={f.text}>
              <f.icon size={18} aria-hidden="true" />
              <span>{f.text}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="pd-cta">
        <Theme theme={neutralTheme}>
          <Button
            label={ctaLabel}
            variant="primary"
            size="lg"
            width="100%"
            onClick={handleCta}
          />
        </Theme>
        <p className="pd-cta-note" aria-live="polite">
          {state === 'added' ? 'Added to your cart.' : state === 'view' ? 'Ready when you are.' : ''}
        </p>
      </div>
    </div>
  )
}
