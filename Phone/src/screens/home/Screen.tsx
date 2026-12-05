import { useState } from 'react'
import { Check, Droplets, Plus, Search, ShoppingBag, Star, Truck } from 'lucide-react'
import { Theme } from '@astryxdesign/core/theme'
import { neutralTheme } from '@astryxdesign/theme-neutral/built'
import { Button } from '@astryxdesign/core/Button'
import '@astryxdesign/core/reset.css'
import '@astryxdesign/core/astryx.css'
import '@astryxdesign/theme-neutral/theme.css'
import { CATEGORIES, formatPrice, productById } from '../../shop/data'
import { useCart } from '../../shop/cart'
import { BottleArt } from '../../shop/BottleArt'
import type { Product, ShopNav } from '../../shop/types'
import './styles.css'

const FEATURED_IDS = ['trail-750', 'ember-650', 'mist-350']
const BESTSELLER_IDS = ['urban-500', 'glacier-1l', 'summit-1l']

function Rating({ product }: { product: Product }) {
  return (
    <span className="home-rating">
      <Star size={12} fill="#b45309" color="#b45309" aria-hidden="true" />
      <span>
        {product.rating.toFixed(1)} ({product.reviews.toLocaleString()})
      </span>
    </span>
  )
}

export default function HomeScreen({ go }: { go: ShopNav['go'] }) {
  const { add, count } = useCart()
  const [addedId, setAddedId] = useState<string | null>(null)
  const hero = productById('trail-750')
  const featured = FEATURED_IDS.map((id) => productById(id))
  const bestsellers = BESTSELLER_IDS.map((id) => productById(id))

  function quickAdd(product: Product) {
    add({ productId: product.id, color: product.colors[0], size: product.sizes[0] })
    setAddedId(product.id)
    window.setTimeout(() => {
      setAddedId((current) => (current === product.id ? null : current))
    }, 900)
  }

  return (
    <div className="home">
      <header className="home-header">
        <div className="home-brand">
          <Droplets size={22} color="#0e7490" aria-hidden="true" />
          <span className="home-wordmark">Aqua</span>
        </div>
        <div className="home-header-actions">
          <button
            type="button"
            className="home-icon-btn"
            aria-label="Search bottles"
            onClick={() => go({ name: 'catalog' })}
          >
            <Search size={22} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="home-icon-btn"
            aria-label={count > 0 ? `Cart, ${count} items` : 'Cart, empty'}
            onClick={() => go({ name: 'cart' })}
          >
            <ShoppingBag size={22} aria-hidden="true" />
            {count > 0 ? <span className="home-cart-badge">{count}</span> : null}
          </button>
        </div>
      </header>

      <section className="home-hero" aria-labelledby="home-hero-title">
        <p className="home-eyebrow">Featured bottle</p>
        <div className="home-hero-art">
          <BottleArt product={hero} size={190} />
        </div>
        <h1 id="home-hero-title">Hydration, engineered.</h1>
        <p className="home-lede">{hero.blurb}</p>
        <div className="home-hero-ctas">
          <Theme theme={neutralTheme}>
            <Button
              label="Shop all bottles"
              variant="primary"
              size="lg"
              width="100%"
              onClick={() => go({ name: 'catalog' })}
            />
          </Theme>
          <button
            type="button"
            className="home-secondary"
            onClick={() => go({ name: 'product', id: 'trail-750' })}
          >
            View Trail 750
          </button>
        </div>
      </section>

      <nav className="home-cats" aria-label="Bottle categories">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            className={category === 'All' ? 'home-chip home-chip--active' : 'home-chip'}
            onClick={() =>
              go(category === 'All' ? { name: 'catalog' } : { name: 'catalog', category })
            }
          >
            {category}
          </button>
        ))}
      </nav>

      <section className="home-featured" aria-labelledby="home-featured-title">
        <h2 id="home-featured-title">Featured</h2>
        <div className="home-featured-row">
          {featured.map((product) => (
            <button
              key={product.id}
              type="button"
              className="home-card"
              onClick={() => go({ name: 'product', id: product.id })}
              aria-label={`${product.name}, ${formatPrice(product.price)}, rated ${product.rating} out of 5`}
            >
              <BottleArt product={product} size={120} />
              <span className="home-card-name">{product.name}</span>
              <span className="home-card-meta">
                {formatPrice(product.price)} · <Rating product={product} />
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className="home-best" aria-labelledby="home-best-title">
        <h2 id="home-best-title">Bestsellers</h2>
        <ul>
          {bestsellers.map((product) => (
            <li key={product.id} className="home-row">
              <button
                type="button"
                className="home-row-info"
                onClick={() => go({ name: 'product', id: product.id })}
                aria-label={`${product.name}, ${formatPrice(product.price)}`}
              >
                <BottleArt product={product} size={64} />
                <span className="home-row-text">
                  <span className="home-row-name">{product.name}</span>
                  <span className="home-row-sub">{product.tagline}</span>
                  <span className="home-row-meta">
                    {formatPrice(product.price)} · <Rating product={product} />
                  </span>
                </span>
              </button>
              <button
                type="button"
                className={addedId === product.id ? 'home-add home-add--added' : 'home-add'}
                aria-label={
                  addedId === product.id ? `${product.name} added to cart` : `Add ${product.name} to cart`
                }
                onClick={() => quickAdd(product)}
              >
                {addedId === product.id ? (
                  <Check size={22} aria-hidden="true" />
                ) : (
                  <Plus size={22} aria-hidden="true" />
                )}
              </button>
            </li>
          ))}
        </ul>
      </section>

      <p className="home-promo">
        <Truck size={18} aria-hidden="true" />
        Free shipping over $50
      </p>
    </div>
  )
}
