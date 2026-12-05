import { useMemo, useState } from 'react'
import { ChevronDown, ChevronLeft, Search, SearchX, Star, X } from 'lucide-react'
import { Theme } from '@astryxdesign/core/theme'
import { neutralTheme } from '@astryxdesign/theme-neutral/built'
import { Button } from '@astryxdesign/core/Button'
import '@astryxdesign/core/reset.css'
import '@astryxdesign/core/astryx.css'
import '@astryxdesign/theme-neutral/theme.css'
import { CATEGORIES, PRODUCTS, formatPrice } from '../../shop/data'
import { BottleArt } from '../../shop/BottleArt'
import { cn } from '../../shop/cn'
import type { Product, ShopNav } from '../../shop/types'
import './styles.css'

type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'rating'
type CategoryFilter = (typeof CATEGORIES)[number]

const SORTS: { key: SortKey; label: string }[] = [
  { key: 'featured', label: 'Featured' },
  { key: 'price-asc', label: 'Price: Low to High' },
  { key: 'price-desc', label: 'Price: High to Low' },
  { key: 'rating', label: 'Top Rated' },
]

function isCategory(value: string | undefined): value is CategoryFilter {
  return value !== undefined && (CATEGORIES as readonly string[]).includes(value)
}

function sortProducts(list: Product[], sort: SortKey): Product[] {
  switch (sort) {
    case 'price-asc':
      return [...list].sort((a, b) => a.price - b.price)
    case 'price-desc':
      return [...list].sort((a, b) => b.price - a.price)
    case 'rating':
      return [...list].sort((a, b) => b.rating - a.rating || b.reviews - a.reviews)
    default:
      return list
  }
}

export default function CatalogScreen({ go, category }: { go: ShopNav['go']; category?: string }) {
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>(
    isCategory(category) ? category : 'All',
  )
  const [sort, setSort] = useState<SortKey>('featured')

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    const filtered = PRODUCTS.filter(
      (p) =>
        (activeCategory === 'All' || p.category === activeCategory) &&
        (q === '' || p.name.toLowerCase().includes(q)),
    )
    return sortProducts(filtered, sort)
  }, [query, activeCategory, sort])

  const countLabel =
    visible.length === PRODUCTS.length
      ? `${PRODUCTS.length} bottles`
      : `${visible.length} of ${PRODUCTS.length} bottles`

  const clearAll = () => {
    setQuery('')
    setActiveCategory('All')
  }

  return (
    <Theme theme={neutralTheme}>
      <div className="ct">
        <header className="ct-header">
          <button
            type="button"
            className="ct-back"
            onClick={() => go({ name: 'home' })}
            aria-label="Back to Home"
          >
            <ChevronLeft size={22} aria-hidden="true" />
            <span>Home</span>
          </button>
          <div className="ct-title-row">
            <h1 className="ct-title">Shop</h1>
            <p className="ct-count" aria-live="polite">
              {countLabel}
            </p>
          </div>
        </header>

        <div className="ct-search">
          <label className="ct-visually-hidden" htmlFor="ct-search">
            Search bottles
          </label>
          <Search size={18} aria-hidden="true" className="ct-search-icon" />
          <input
            id="ct-search"
            className="ct-search-input"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search bottles"
            autoComplete="off"
          />
          {query !== '' ? (
            <button
              type="button"
              className="ct-search-clear"
              onClick={() => setQuery('')}
              aria-label="Clear search"
            >
              <X size={16} aria-hidden="true" />
            </button>
          ) : null}
        </div>

        <div className="ct-chips" role="group" aria-label="Filter by category">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              className={cn('ct-chip', activeCategory === c && 'ct-chip--active')}
              aria-pressed={activeCategory === c}
              onClick={() => setActiveCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="ct-sort-row">
          <label htmlFor="ct-sort" className="ct-sort-label">
            Sort
          </label>
          <div className="ct-select-wrap">
            <select
              id="ct-sort"
              className="ct-select"
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
            >
              {SORTS.map((s) => (
                <option key={s.key} value={s.key}>
                  {s.label}
                </option>
              ))}
            </select>
            <ChevronDown size={16} aria-hidden="true" className="ct-select-icon" />
          </div>
        </div>

        {visible.length === 0 ? (
          <div className="ct-empty">
            <SearchX size={40} aria-hidden="true" className="ct-empty-icon" />
            <p className="ct-empty-text">No bottles match that search.</p>
            <Button label="Clear search" variant="primary" size="lg" onClick={clearAll} />
          </div>
        ) : (
          <ul className="ct-grid">
            {visible.map((p, i) => (
              <li key={p.id}>
                <article
                  className="ct-card"
                  role="button"
                  tabIndex={0}
                  aria-label={`${p.name}, ${formatPrice(p.price)}`}
                  onClick={() => go({ name: 'product', id: p.id })}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      go({ name: 'product', id: p.id })
                    }
                  }}
                  style={{ animationDelay: `${Math.min(i, 7) * 40}ms` }}
                >
                  <div className="ct-card-art">
                    <BottleArt product={p} size={120} />
                  </div>
                  <p className="ct-card-name">{p.name}</p>
                  <p className="ct-card-tag">{p.tagline}</p>
                  <p className="ct-card-price">
                    <span>{formatPrice(p.price)}</span>
                    {p.compareAt ? <s>{formatPrice(p.compareAt)}</s> : null}
                  </p>
                  <p className="ct-card-rating">
                    <Star size={13} aria-hidden="true" fill="currentColor" />
                    <span>{p.rating.toFixed(1)}</span>
                    <span className="ct-card-reviews">({p.reviews.toLocaleString('en-US')})</span>
                  </p>
                </article>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Theme>
  )
}
