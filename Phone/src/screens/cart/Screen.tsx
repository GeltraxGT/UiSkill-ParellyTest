import { useState, type FormEvent } from 'react'
import { Theme } from '@astryxdesign/core/theme'
import { neutralTheme } from '@astryxdesign/theme-neutral/built'
import { Button } from '@astryxdesign/core/Button'
import '@astryxdesign/core/reset.css'
import '@astryxdesign/core/astryx.css'
import '@astryxdesign/theme-neutral/theme.css'
import {
  ArrowLeft,
  CheckCircle2,
  Lock,
  ShoppingBag,
  Trash2,
} from 'lucide-react'
import { useCart } from '../../shop/cart'
import { formatPrice, productById } from '../../shop/data'
import { BottleArt } from '../../shop/BottleArt'
import type { ShopNav } from '../../shop/types'
import { QuantityStepperButton } from './components/QuantityStepperButton'
import './styles.css'

/** The screen is one small state machine. The `checkout` prop picks the
 *  flow, and the placed order is the only local state that matters. */
type FieldName =
  | 'name'
  | 'email'
  | 'address'
  | 'city'
  | 'zip'
  | 'card'
  | 'expiry'
  | 'cvc'

interface FieldDef {
  name: FieldName
  label: string
  placeholder: string
  autoComplete: string
  inputMode?: 'text' | 'numeric' | 'email'
  type?: string
  maxLength?: number
}

const CONTACT_FIELDS: FieldDef[] = [
  { name: 'name', label: 'Full name', placeholder: 'Alex Rivera', autoComplete: 'name' },
  { name: 'email', label: 'Email', placeholder: 'alex@example.com', autoComplete: 'email', inputMode: 'email', type: 'email' },
]

const SHIPPING_FIELDS: FieldDef[] = [
  { name: 'address', label: 'Street address', placeholder: '12 River Road', autoComplete: 'street-address' },
  { name: 'city', label: 'City', placeholder: 'Portland', autoComplete: 'address-level2' },
  { name: 'zip', label: 'ZIP code', placeholder: '97205', autoComplete: 'postal-code', inputMode: 'numeric', maxLength: 10 },
]

const PAYMENT_FIELDS: FieldDef[] = [
  { name: 'card', label: 'Card number', placeholder: '4242 4242 4242 4242', autoComplete: 'cc-number', inputMode: 'numeric', maxLength: 19 },
  { name: 'expiry', label: 'Expiry', placeholder: 'MM / YY', autoComplete: 'cc-exp', inputMode: 'numeric', maxLength: 7 },
  { name: 'cvc', label: 'CVC', placeholder: '123', autoComplete: 'cc-csc', inputMode: 'numeric', maxLength: 4 },
]

const EMPTY_VALUES: Record<FieldName, string> = {
  name: '',
  email: '',
  address: '',
  city: '',
  zip: '',
  card: '',
  expiry: '',
  cvc: '',
}

function shippingFor(subtotal: number): number {
  if (subtotal === 0) return 0
  return subtotal > 50 ? 0 : 5
}

export default function CartScreen({ go, checkout }: { go: ShopNav['go']; checkout?: boolean }) {
  const { items, count, subtotal, setQty, remove, clear } = useCart()
  const [values, setValues] = useState<Record<FieldName, string>>(EMPTY_VALUES)
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({})
  const [placed, setPlaced] = useState<{ no: string; total: number } | null>(null)

  const shipping = shippingFor(subtotal)
  const total = subtotal + shipping

  function setField(name: FieldName, value: string) {
    setValues((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => (prev[name] ? { ...prev, [name]: undefined } : prev))
  }

  function placeOrder(e: FormEvent) {
    e.preventDefault()
    const nextErrors: Partial<Record<FieldName, string>> = {}
    if (values.name.trim() === '') nextErrors.name = 'Enter your full name.'
    if (values.email.trim() === '') nextErrors.email = 'Enter your email address.'
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      const first = (Object.keys(nextErrors) as FieldName[])[0]
      document.getElementById(`ck-field-${first}`)?.focus()
      return
    }
    const no = `AQ-${1000 + Math.floor(Math.random() * 9000)}`
    setPlaced({ no, total })
    clear()
  }

  function renderField(field: FieldDef) {
    const error = errors[field.name]
    const describedBy = error ? `ck-error-${field.name}` : undefined
    return (
      <div className="ck-field" key={field.name}>
        <label htmlFor={`ck-field-${field.name}`}>{field.label}</label>
        <input
          id={`ck-field-${field.name}`}
          name={field.name}
          type={field.type ?? 'text'}
          inputMode={field.inputMode}
          autoComplete={field.autoComplete}
          placeholder={field.placeholder}
          maxLength={field.maxLength}
          value={values[field.name]}
          onChange={(e) => setField(field.name, e.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
        />
        {error ? (
          <p className="ck-error" id={`ck-error-${field.name}`} role="alert">
            {error}
          </p>
        ) : null}
      </div>
    )
  }

  return (
    <Theme theme={neutralTheme}>
      <div className="ck-screen">
        {checkout ? (
          placed ? (
            <section className="ck-placed" aria-label="Order placed">
              <CheckCircle2 size={64} color="#0e7490" aria-hidden />
              <h1>Order placed!</h1>
              <p className="ck-placed-no">
                Order <span>{placed.no}</span> · {formatPrice(placed.total)}
              </p>
              <p className="ck-placed-thanks">Thanks — your bottles are on their way.</p>
              <div className="ck-cta">
                <Button
                  label="Back to home"
                  variant="primary"
                  size="lg"
                  width="100%"
                  className="ck-ax-primary"
                  clickAction={() => go({ name: 'home' })}
                />
              </div>
            </section>
          ) : items.length === 0 ? (
            <section className="ck-empty" aria-label="Cart is empty">
              <ShoppingBag size={48} color="#737373" aria-hidden />
              <h1>Your cart is empty.</h1>
              <p>There is nothing to check out yet.</p>
              <div className="ck-cta">
                <Button
                  label="Shop bottles"
                  variant="primary"
                  size="lg"
                  width="100%"
                  className="ck-ax-primary"
                  clickAction={() => go({ name: 'catalog' })}
                />
              </div>
            </section>
          ) : (
            <>
              <header className="ck-head">
                <button type="button" className="ck-back" onClick={() => go({ name: 'cart' })} aria-label="Back to cart">
                  <ArrowLeft size={22} aria-hidden />
                </button>
                <h1>Checkout</h1>
              </header>

              <section className="ck-card ck-summary" aria-label="Order summary">
                <div className="ck-sum-row">
                  <span>{count} {count === 1 ? 'item' : 'items'}</span>
                  <span className="ck-num">{formatPrice(subtotal)}</span>
                </div>
                {items.map((item) => {
                  const product = productById(item.productId)
                  return (
                    <div className="ck-sum-line" key={`${item.productId}-${item.color}-${item.size}`}>
                      <span>
                        {product.name} × {item.qty}
                      </span>
                      <span className="ck-num">{formatPrice(product.price * item.qty)}</span>
                    </div>
                  )
                })}
                <div className="ck-sum-row">
                  <span>Shipping</span>
                  <span className="ck-num">{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
                </div>
                <div className="ck-sum-row ck-sum-total">
                  <span>Total</span>
                  <span className="ck-num">{formatPrice(total)}</span>
                </div>
              </section>

              <p className="ck-mock">
                <Lock size={15} aria-hidden />
                Demo checkout — no real payment is taken. Nothing is charged and no
                card details leave this screen.
              </p>

              <form onSubmit={placeOrder} noValidate>
                <section aria-label="Contact">
                  <h2>Contact</h2>
                  {CONTACT_FIELDS.map(renderField)}
                </section>
                <section aria-label="Shipping address">
                  <h2>Shipping address</h2>
                  {SHIPPING_FIELDS.map(renderField)}
                </section>
                <section aria-label="Payment">
                  <h2>Payment</h2>
                  {renderField(PAYMENT_FIELDS[0])}
                  <div className="ck-field-row">
                    {renderField(PAYMENT_FIELDS[1])}
                    {renderField(PAYMENT_FIELDS[2])}
                  </div>
                </section>
                <div className="ck-cta">
                  <Button
                    label={`Place order — ${formatPrice(total)}`}
                    variant="primary"
                    size="lg"
                    width="100%"
                    type="submit"
                    className="ck-ax-primary"
                  />
                </div>
              </form>
            </>
          )
        ) : items.length === 0 ? (
          <section className="ck-empty" aria-label="Cart is empty">
            <ShoppingBag size={48} color="#737373" aria-hidden />
            <h1>Your cart is empty.</h1>
            <p>Browse bottles to add your first one.</p>
            <div className="ck-cta">
              <Button
                label="Shop bottles"
                variant="primary"
                size="lg"
                width="100%"
                className="ck-ax-primary"
                clickAction={() => go({ name: 'catalog' })}
              />
            </div>
          </section>
        ) : (
          <>
            <header className="ck-head">
              <h1>
                Your cart <span className="ck-count">({count})</span>
              </h1>
            </header>

            <ul className="ck-items" aria-label="Cart items">
              {items.map((item) => {
                const product = productById(item.productId)
                const lineTotal = product.price * item.qty
                return (
                  <li className="ck-item" key={`${item.productId}-${item.color}-${item.size}`}>
                    <div className="ck-thumb">
                      <BottleArt product={product} size={64} />
                    </div>
                    <div className="ck-item-main">
                      <div className="ck-item-top">
                        <div>
                          <p className="ck-item-name">{product.name}</p>
                          <p className="ck-item-variant">
                            <span
                              className="ck-swatch"
                              style={{ background: item.color }}
                              aria-hidden
                            />
                            {item.size}
                          </p>
                          <p className="ck-item-unit">{formatPrice(product.price)} each</p>
                        </div>
                        <p className="ck-num ck-item-total">{formatPrice(lineTotal)}</p>
                      </div>
                      <div className="ck-item-actions">
                        <div className="ck-stepper-wrap">
                          <QuantityStepperButton
                            value={item.qty}
                            min={0}
                            max={99}
                            onChange={(v) => setQty(item.productId, item.color, item.size, v)}
                            aria-label={`Quantity for ${product.name}`}
                          />
                        </div>
                        <button
                          type="button"
                          className="ck-remove"
                          onClick={() => remove(item.productId, item.color, item.size)}
                          aria-label={`Remove ${product.name} from cart`}
                        >
                          <Trash2 size={20} aria-hidden />
                        </button>
                      </div>
                    </div>
                  </li>
                )
              })}
            </ul>

            <section className="ck-card ck-summary" aria-label="Order summary">
              <div className="ck-sum-row">
                <span>Subtotal</span>
                <span className="ck-num">{formatPrice(subtotal)}</span>
              </div>
              <div className="ck-sum-row">
                <span>Shipping</span>
                <span className="ck-num">
                  {shipping === 0 ? 'Free' : formatPrice(shipping)}
                </span>
              </div>
              {subtotal > 0 && subtotal <= 50 ? (
                <p className="ck-ship-note">
                  Add {formatPrice(51 - subtotal)} more for free shipping.
                </p>
              ) : null}
              <div className="ck-sum-row ck-sum-total">
                <span>Total</span>
                <span className="ck-num">{formatPrice(total)}</span>
              </div>
            </section>

            <div className="ck-cta">
              <Button
                label="Checkout"
                variant="primary"
                size="lg"
                width="100%"
                className="ck-ax-primary"
                clickAction={() => go({ name: 'checkout' })}
              />
              <button type="button" className="ck-link" onClick={() => go({ name: 'catalog' })}>
                Continue shopping
              </button>
            </div>
          </>
        )}
      </div>
    </Theme>
  )
}
