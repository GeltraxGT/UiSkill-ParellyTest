import { useEffect, useRef, useState } from 'react'
import { ShoppingBag } from 'lucide-react'
import { formatPrice, productById } from '../../shop/data'
import { BottleArt } from '../../shop/BottleArt'
import { PanelBadge, PanelButton, PanelCard } from './components'
import './styles.css'

/** local-panelui (web): lead with a frame — a muted band with a title
 *  round an inner bordered card. Colour is a role, never a value. One
 *  default button per view. Data comes from the product, never from sample
 *  text. The price is a KPI: the number first, then what it is doing. */
export default function Demo() {
  const p = productById('trail-750')
  const [phase, setPhase] = useState<'idle' | 'loading' | 'added'>('idle')
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])
  useEffect(() => {
    const ids = timers
    return () => {
      ids.current.forEach((id) => globalThis.clearTimeout(id))
    }
  }, [])

  const handleAdd = () => {
    if (phase !== 'idle') return
    setPhase('loading')
    timers.current.push(
      globalThis.setTimeout(() => setPhase('added'), 1200),
      globalThis.setTimeout(() => setPhase('idle'), 2800),
    )
  }

  return (
    <div className="pnl">
      <div className="pnl-frame pnl-enter">
        <p className="pnl-frame-title">Aqua · Product</p>
        <PanelCard>
          <PanelCard.Header>
            <div>
              <PanelCard.Title>Trail 750</PanelCard.Title>
              <PanelCard.Description>Insulated steel · 24h cold</PanelCard.Description>
            </div>
            <PanelCard.Action>
              <PanelBadge color="success">In stock</PanelBadge>
            </PanelCard.Action>
          </PanelCard.Header>
          <PanelCard.Content>
            <div className="pnl-art">
              <BottleArt product={p} size={180} />
            </div>
            <div className="pnl-info">
              <p className="pnl-info-row">
                <span>Price</span>
                <strong>
                  {formatPrice(p.price)}
                  {p.compareAt ? <s>{formatPrice(p.compareAt)}</s> : null}
                </strong>
              </p>
              <p className="pnl-info-row">
                <span>Rating</span>
                <strong>
                  {p.rating} <span className="pnl-info-unit">/ 5</span>
                </strong>
                <span className="pnl-info-sub">{p.reviews.toLocaleString()} reviews</span>
              </p>
            </div>
            <p className="pnl-blurb">
              Double-wall vacuum steel. Ice still ice after a full day on the trail.
            </p>
          </PanelCard.Content>
          <PanelCard.Footer>
            <PanelButton
              color={phase === 'added' ? 'success' : 'primary'}
              loading={phase === 'loading'}
              added={phase === 'added'}
              onClick={handleAdd}
            >
              <ShoppingBag size={16} strokeWidth={2} aria-hidden /> Add to cart — {formatPrice(p.price)}
            </PanelButton>
            <p className="pnl-foot-note">Free shipping over $50</p>
          </PanelCard.Footer>
        </PanelCard>
      </div>
    </div>
  )
}
