import { useEffect, useState } from 'react'
import { Check, Pause, Play } from 'lucide-react'
import { productById, formatPrice } from '../../shop/data'
import { BottleArt } from '../../shop/BottleArt'
import './styles.css'

const MARQUEE = '24H COLD · DOUBLE-WALL STEEL · 750 ML · INSULATED · '

export default function Demo() {
  const product = productById('trail-750')
  const [added, setAdded] = useState(false)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (!added) return
    const t = setTimeout(() => setAdded(false), 2000)
    return () => clearTimeout(t)
  }, [added])

  return (
    <div className="aw-demo">
      <div className="aw-top">
        <span className="aw-brand">AQUA</span>
        <span className="aw-index">TRAIL</span>
      </div>

      <h1 className="aw-display aw-in" aria-label="Trail 750">
        <span aria-hidden="true">TRAIL</span>
        <span aria-hidden="true" className="aw-num">750</span>
      </h1>

      <div className="aw-bottle aw-in">
        <BottleArt product={product} size={230} />
      </div>

      <p className="aw-meta aw-in">4.9 / 5 · 2,314 REVIEWS · 750 ML</p>

      <div className="aw-buy aw-in">
        <p className="aw-price">
          {formatPrice(product.price)}
          {product.compareAt ? <s>{formatPrice(product.compareAt)}</s> : null}
        </p>
        <button type="button" className="aw-cta" onClick={() => setAdded(true)}>
          {added ? (
            <>
              <Check size={16} aria-hidden="true" /> Added
            </>
          ) : (
            'Add to cart'
          )}
        </button>
      </div>

      <div className="aw-marquee-wrap aw-in">
        <div className="aw-marquee" data-paused={paused} aria-hidden="true">
          <span>{MARQUEE}</span>
          <span>{MARQUEE}</span>
        </div>
        <button
          type="button"
          className="aw-pause"
          aria-pressed={paused}
          aria-label={paused ? 'Play marquee' : 'Pause marquee'}
          onClick={() => setPaused((p) => !p)}
        >
          {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
        </button>
      </div>
    </div>
  )
}
