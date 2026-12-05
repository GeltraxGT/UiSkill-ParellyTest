import type { CSSProperties } from 'react'
import type { Product } from './types'

/** The bottle visual every screen shares: a CSS bottle, no external images.
 *  `size` is the bottle height in px. */
export function BottleArt({ product, size = 180 }: { product: Product; size?: number }) {
  const w = Math.round(size * 0.32)
  const capH = Math.round(size * 0.07)
  const bodyH = size - capH
  const style: CSSProperties = {
    width: w,
    height: bodyH,
    background: product.gradient,
    borderRadius: `${Math.round(w * 0.28)}px ${Math.round(w * 0.28)}px ${Math.round(w * 0.18)}px ${Math.round(w * 0.18)}px`,
  }
  return (
    <div
      className="bottle-art"
      role="img"
      aria-label={`${product.name} bottle`}
      style={{ width: w, height: size }}
    >
      <div className="bottle-cap" style={{ width: Math.round(w * 0.5), height: capH, background: product.accent }} />
      <div className="bottle-neck" style={{ width: Math.round(w * 0.42), height: Math.round(size * 0.04) }} />
      <div className="bottle-body" style={style}>
        <div className="bottle-shine" />
        {size >= 150 ? (
          <div className="bottle-label">
            <span style={{ fontSize: 9 }}>{product.name}</span>
          </div>
        ) : null}
      </div>
    </div>
  )
}
