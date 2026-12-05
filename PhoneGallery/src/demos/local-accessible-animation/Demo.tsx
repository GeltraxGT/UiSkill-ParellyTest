import { useEffect, useState } from 'react'
import { Ban, Check, CheckCircle2, Feather, LoaderCircle, Star } from 'lucide-react'
import { BottleArt } from '../../shop/BottleArt'
import { formatPrice, productById } from '../../shop/data'
import './styles.css'

/** The domain, as a table: every animation on this screen belongs to one
 *  tier, and the tier decides what the reduced path does with it. */
type Tier = 'removed' | 'softened' | 'kept'

const TIERS: { tier: Tier; label: string; text: string; icon: typeof Ban }[] = [
  { tier: 'removed', label: 'Removed', text: 'No parallax, no slides, no spin.', icon: Ban },
  { tier: 'softened', label: 'Softened', text: 'Entrances become short fades.', icon: Feather },
  { tier: 'kept', label: 'Kept', text: 'Focus rings, spinners, fades stay.', icon: CheckCircle2 },
]

const REDUCE_QUERY = '(prefers-reduced-motion: reduce)'

/** Reads the OS setting and follows live toggles of it. SSR-safe: the OS
 *  value is only known client-side, so the first render assumes motion. */
function useSystemReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia(REDUCE_QUERY)
    const onChange = () => setReduced(mq.matches)
    onChange()
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return reduced
}

type CtaState = 'idle' | 'adding' | 'added'

export default function Demo() {
  const product = productById('trail-750')
  const systemReduced = useSystemReducedMotion()
  const [forceReduced, setForceReduced] = useState(false)
  const [cta, setCta] = useState<CtaState>('idle')
  const reduced = systemReduced || forceReduced

  useEffect(() => {
    if (cta !== 'adding') return
    const t = window.setTimeout(() => setCta('added'), 900)
    return () => window.clearTimeout(t)
  }, [cta])

  return (
    <div className={reduced ? 'aa aa--reduced' : 'aa'}>
      <header className="aa-head">
        <span className="aa-wordmark">Aqua</span>
        <button
          type="button"
          role="switch"
          aria-checked={reduced}
          className="aa-switch"
          onClick={() => setForceReduced((v) => !v)}
        >
          <span className="aa-switch-track" aria-hidden="true">
            <span className="aa-switch-thumb" />
          </span>
          Reduce motion
        </button>
      </header>

      <div className="aa-hero">
        <BottleArt product={product} size={200} />
      </div>

      <h1 className="aa-name">{product.name}</h1>
      <p className="aa-tagline">{product.tagline}</p>
      <p className="aa-rating">
        <Star size={15} fill="#b45309" color="#b45309" aria-hidden="true" />
        {product.rating} · {product.reviews.toLocaleString()} reviews
      </p>
      <p className="aa-price">
        {formatPrice(product.price)}
        {product.compareAt ? <s>{formatPrice(product.compareAt)}</s> : null}
      </p>

      <button
        type="button"
        className="aa-cta"
        disabled={cta === 'adding'}
        onClick={() => setCta('adding')}
      >
        {cta === 'adding' ? (
          <>
            <LoaderCircle size={18} className="aa-spinner" aria-hidden="true" />
            Adding…
          </>
        ) : cta === 'added' ? (
          <>
            <Check size={18} aria-hidden="true" />
            Added to cart
          </>
        ) : (
          <>Add to cart — {formatPrice(product.price)}</>
        )}
      </button>

      <section className="aa-tiers" aria-label="How motion is tiered on this screen">
        <h2>Motion, tiered</h2>
        <ul>
          {TIERS.map(({ tier, label, text, icon: Icon }) => (
            <li key={tier}>
              <Icon size={20} aria-hidden="true" />
              <div>
                <strong>{label}</strong>
                <span>{text}</span>
              </div>
            </li>
          ))}
        </ul>
        <p className="aa-note">
          Motion follows your system setting. The switch previews the reduced path.
        </p>
      </section>
    </div>
  )
}
