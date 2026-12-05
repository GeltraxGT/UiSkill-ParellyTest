import { useState } from 'react'
import { Check, ChevronLeft, ShoppingBag, Star } from 'lucide-react'
import { productById, formatPrice } from '../../shop/data'
import { BottleArt } from '../../shop/BottleArt'
import { cn } from '../../shop/cn'
import './styles.css'

/**
 * local-skills demo. The bundle routes interface work through better-interface
 * to six domain lenses, in order: better-accessibility, better-layout,
 * better-writing, better-typography, better-colors, better-ui. This screen
 * is built as the review outcome. better-layout owns the grouping (space,
 * not lines; one 16px edge; one primary action). better-typography owns the
 * scale (serif display over sans body, unitless line-heights, tabular-nums
 * prices). better-colors owns the system (one neutral ramp, one accent ramp,
 * semantic tokens, measured pairs). better-accessibility owns the semantics
 * (native buttons, visible focus, labels, live region). better-writing owns
 * the copy (one sentence, verbs on buttons). better-ui owns the restraint.
 */

const product = productById('trail-750')
const COLOR_NAMES: Record<string, string> = {
  '#0e7490': 'Teal',
  '#171717': 'Black',
  '#b45309': 'Amber',
}

const SPECS: Array<[string, string]> = [
  ['Capacity', product.sizes[0]],
  ['Insulation', 'Double-wall vacuum steel'],
  ['Cold retention', '24 hours'],
  ['Colours', `${product.colors.length} finishes`],
]

const LENSES = ['Layout', 'Type', 'Colour', 'Access', 'Writing', 'Polish']

export default function Demo() {
  const [color, setColor] = useState(product.colors[0])
  const [added, setAdded] = useState(false)

  return (
    <div className="ls-screen">
      <header className="ls-head">
        <button type="button" className="ls-icon-btn" aria-label="Back to shop">
          <ChevronLeft size={22} aria-hidden="true" />
        </button>
        <span className="ls-wordmark">Aqua</span>
        <button type="button" className="ls-icon-btn" aria-label="Cart">
          <ShoppingBag size={20} aria-hidden="true" />
        </button>
      </header>

      <main className="ls-body">
        <div className="ls-hero">
          <BottleArt product={product} size={200} />
        </div>

        <div className="ls-title-group">
          <h1 className="ls-name">{product.name}</h1>
          <p className="ls-price">
            {formatPrice(product.price)}
            {product.compareAt ? <s>{formatPrice(product.compareAt)}</s> : null}
            <span className="ls-rating">
              <Star size={14} aria-hidden="true" fill="currentColor" />
              {product.rating} · {product.reviews.toLocaleString()} reviews
            </span>
          </p>
        </div>

        <p className="ls-blurb">{product.blurb}</p>

        <dl className="ls-specs">
          {SPECS.map(([term, value]) => (
            <div className="ls-spec-row" key={term}>
              <dt>{term}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>

        <fieldset className="ls-colors">
          <legend>Colour</legend>
          <div className="ls-color-options">
            {product.colors.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={color === c}
                className={cn('ls-color-option', color === c && 'ls-color-option-selected')}
                onClick={() => setColor(c)}
              >
                <span className="ls-color-dot" style={{ background: c }} aria-hidden="true" />
                {COLOR_NAMES[c]}
              </button>
            ))}
          </div>
        </fieldset>

        <footer className="ls-verdict">
          <p>Checked across six lenses</p>
          <ul>
            {LENSES.map((lens) => (
              <li key={lens}>
                <Check size={13} aria-hidden="true" />
                {lens}
              </li>
            ))}
          </ul>
        </footer>

        <button
          type="button"
          className="ls-cta"
          onClick={() => setAdded(true)}
        >
          {added ? (
            <>
              <Check size={16} aria-hidden="true" /> Added
            </>
          ) : (
            `Add to cart — ${formatPrice(product.price)}`
          )}
        </button>

        <p role="status" className="ls-status">
          {added ? `Added ${product.name} (${COLOR_NAMES[color]}) to your cart.` : ''}
        </p>
      </main>
    </div>
  )
}
