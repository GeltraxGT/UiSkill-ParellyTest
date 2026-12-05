import { AddToCartButton } from './components/AddToCartButton'
import { SpinLoader } from './components/SpinLoader'
import './styles.css'

function scrollToTop() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
}

export default function ComponentsSection() {
  return (
    <section className="cmp-section" aria-labelledby="cmp-heading">
      <div className="cmp-inner">
        <p className="cmp-eyebrow">OpenSourceUI — copied, not invented</p>
        <h2 id="cmp-heading" className="cmp-title">Built in the open</h2>
        <p className="cmp-lede">
          Two real components from the OpenSourceUI catalog, copied verbatim
          and running live below. Press the button. Watch the loader spin.
        </p>

        <div className="cmp-grid">
          <article className="cmp-card">
            <h3 className="cmp-card-title">Add to Cart</h3>
            <p className="cmp-card-copy">
              A raised key that sinks while adding, then pops up emerald when
              it lands.
            </p>
            <div className="cmp-demo">
              <AddToCartButton />
            </div>
            <p className="cmp-slug">add-to-cart-button</p>
            <p className="cmp-source">components/buttons/add-to-cart-button.tsx</p>
          </article>

          <article className="cmp-card">
            <h3 className="cmp-card-title">Spin Loader</h3>
            <p className="cmp-card-copy">
              A minimal loader on a lucide icon, in three sizes, as a live
              status region.
            </p>
            <div className="cmp-demo cmp-demo--row">
              <SpinLoader size="sm" label="Loading small" />
              <SpinLoader size="md" label="Loading medium" />
              <SpinLoader size="lg" label="Loading large" />
            </div>
            <p className="cmp-slug">spin-loader</p>
            <p className="cmp-source">components/loaders/spin-loader.tsx</p>
          </article>
        </div>
      </div>

      <div className="cmp-closing">
        <h2 className="cmp-closing-title">Built live, in front of you.</h2>
        <p className="cmp-closing-copy">
          Four pictures, two skills, five builders, one page. Every section
          above was written while you watched.
        </p>
        <button type="button" className="cmp-closing-button" onClick={scrollToTop}>
          See it live
        </button>
      </div>
    </section>
  )
}
