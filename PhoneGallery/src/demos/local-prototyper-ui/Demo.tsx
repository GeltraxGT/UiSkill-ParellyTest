import { useState, type ButtonHTMLAttributes, type ReactNode } from 'react'
import { Check, ChevronDown, ChevronLeft, Minus, Plus, ShoppingBag, Star } from 'lucide-react'
import { productById, formatPrice } from '../../shop/data'
import { BottleArt } from '../../shop/BottleArt'
import { cn } from '../../shop/cn'
import './styles.css'

/**
 * local-prototyper-ui demo. The skill ships copy-paste components built on
 * Base UI primitives: data-slot on every element, CVA-style variants, the
 * cn() utility, compound components with flat named exports, CSS-first
 * animation with the signature --ease-out-fluid easing. @base-ui/react is
 * not installed in this project and no new packages are allowed, so these
 * copy-paste components are written to the same conventions on native
 * elements (button, input, radiogroup) with the same ARIA behavior the
 * primitives provide. The conventions are the design; the dependency is not.
 */

const product = productById('trail-750')
const COLOR_NAMES: Record<string, string> = {
  '#0e7490': 'Teal',
  '#171717': 'Black',
  '#b45309': 'Amber',
}

/* ---- Button: copy-paste primitive, registry conventions ---- */

type ButtonVariant = 'default' | 'outline' | 'ghost'
type ButtonSize = 'default' | 'lg'

const buttonVariants: Record<ButtonVariant, string> = {
  default: 'pu-btn-default',
  outline: 'pu-btn-outline',
  ghost: 'pu-btn-ghost',
}

const buttonSizes: Record<ButtonSize, string> = {
  default: 'pu-btn-md',
  lg: 'pu-btn-lg',
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
}

function Button({ variant = 'default', size = 'default', className, ...props }: ButtonProps) {
  return (
    <button
      type="button"
      data-slot="button"
      className={cn('pu-btn', buttonVariants[variant], buttonSizes[size], className)}
      {...props}
    />
  )
}

/* ---- NumberField: compound primitive, registry conventions ---- */

function NumberField({
  label,
  value,
  onChange,
  min = 1,
  max = 9,
}: {
  label: string
  value: number
  onChange: (n: number) => void
  min?: number
  max?: number
}) {
  return (
    <div data-slot="number-field" className="pu-field">
      <label id="pu-qty-label" className="pu-field-label">
        {label}
      </label>
      <div data-slot="number-field-group" className="pu-number-group">
        <button
          type="button"
          data-slot="number-field-decrement"
          className="pu-number-step"
          aria-label="Decrease quantity"
          disabled={value <= min}
          onClick={() => onChange(Math.max(min, value - 1))}
        >
          <Minus size={18} aria-hidden="true" />
        </button>
        <input
          data-slot="number-field-input"
          className="pu-number-input"
          aria-labelledby="pu-qty-label"
          inputMode="numeric"
          value={value}
          onChange={(e) => {
            const n = parseInt(e.target.value, 10)
            if (!Number.isNaN(n)) onChange(Math.min(max, Math.max(min, n)))
          }}
        />
        <button
          type="button"
          data-slot="number-field-increment"
          className="pu-number-step"
          aria-label="Increase quantity"
          disabled={value >= max}
          onClick={() => onChange(Math.min(max, value + 1))}
        >
          <Plus size={18} aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}

/* ---- Disclosure: collapsible details ---- */

function Disclosure({ title, children }: { title: string; children: ReactNode }) {
  const [open, setOpen] = useState(false)
  return (
    <div data-slot="collapsible" className="pu-disclosure">
      <button
        type="button"
        data-slot="collapsible-trigger"
        className="pu-disclosure-trigger"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        {title}
        <ChevronDown size={18} aria-hidden="true" className={cn('pu-chevron', open && 'pu-chevron-open')} />
      </button>
      {open ? (
        <div data-slot="collapsible-content" className="pu-disclosure-content">
          {children}
        </div>
      ) : null}
    </div>
  )
}

export default function Demo() {
  const [color, setColor] = useState(product.colors[0])
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)

  const addToCart = () => {
    setAdded(true)
    window.setTimeout(() => setAdded(false), 2500)
  }

  return (
    <div className="pu-screen">
      <header className="pu-toolbar">
        <Button variant="ghost" size="default" aria-label="Back to shop" className="pu-icon-btn">
          <ChevronLeft size={22} aria-hidden="true" />
        </Button>
        <span className="pu-wordmark">Aqua</span>
        <Button variant="ghost" size="default" aria-label="Cart" className="pu-icon-btn">
          <ShoppingBag size={20} aria-hidden="true" />
        </Button>
      </header>

      <div className="pu-hero">
        <BottleArt product={product} size={200} />
      </div>

      <main className="pu-body">
        <h1 className="pu-name">{product.name}</h1>
        <p className="pu-rating">
          <Star size={15} aria-hidden="true" fill="currentColor" />
          {product.rating} · {product.reviews.toLocaleString()} reviews
        </p>

        <p className="pu-price">
          {formatPrice(product.price)}
          {product.compareAt ? <s>{formatPrice(product.compareAt)}</s> : null}
          <span className="pu-save">Save {formatPrice(product.compareAt! - product.price)}</span>
        </p>

        <fieldset className="pu-colors">
          <legend>Colour — {COLOR_NAMES[color]}</legend>
          <div className="pu-swatches" role="radiogroup" aria-label="Colour">
            {product.colors.map((c) => (
              <button
                key={c}
                type="button"
                role="radio"
                aria-checked={color === c}
                aria-label={COLOR_NAMES[c]}
                className={cn('pu-swatch', color === c && 'pu-swatch-selected')}
                style={{ background: c }}
                onClick={() => setColor(c)}
              >
                {color === c ? <Check size={16} aria-hidden="true" className="pu-swatch-check" /> : null}
              </button>
            ))}
          </div>
        </fieldset>

        <div className="pu-buy-row">
          <NumberField label="Quantity" value={qty} onChange={setQty} />
          <Button variant="default" size="lg" className="pu-cta" onClick={addToCart}>
            {added ? (
              <>
                <Check size={16} aria-hidden="true" /> Added
              </>
            ) : (
              `Add to cart — ${formatPrice(product.price * qty)}`
            )}
          </Button>
        </div>

        <p role="status" className="pu-status">
          {added ? `Added ${qty} × ${product.name} (${COLOR_NAMES[color]}) to your cart.` : ''}
        </p>

        <Disclosure title="Details">
          <p>{product.blurb}</p>
          <p>
            Capacity {product.sizes[0]}. {product.tagline}.
          </p>
        </Disclosure>
      </main>
    </div>
  )
}
