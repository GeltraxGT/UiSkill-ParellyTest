import { AddToCartButton } from './components/AddToCartButton'
import './styles.css'

interface GalleryCard {
  id: string
  image: string
  alt: string
  index: string
  title: string
  text: string
}

const CARDS: GalleryCard[] = [
  {
    id: 'colonnade',
    image: '/images/colonnade-red.jpg',
    alt: 'A curved classical colonnade in deep red, looking out over a valley',
    index: '01',
    title: 'The Colonnade',
    text: 'A curved row of classical columns in deep red, looking out over a valley at dusk. Stone, rhythm, and open sky.',
  },
  {
    id: 'athena',
    image: '/images/athena-bw.jpg',
    alt: 'Black and white bust of Athena wearing her helmet',
    index: '02',
    title: 'Athena',
    text: 'A black and white bust of Athena in her helmet, halftone dots and all. Wisdom, carved in marble.',
  },
  {
    id: 'colosseum',
    image: '/images/colosseum-red.jpg',
    alt: 'The Colosseum in deep red, its arches catching the last light',
    index: '03',
    title: 'The Colosseum',
    text: "Rome's great amphitheatre in red, its arches catching the last light. Two thousand years, still standing.",
  },
]

export default function GallerySection() {
  return (
    <div className="gl-gallery">
      <p className="gl-eyebrow">The Collection</p>
      <h2 className="gl-title">Three views of Rome</h2>
      <p className="gl-lede">
        The photographs that built this page. Each one is a background,
        a subject, and a colour at once.
      </p>
      <div className="gl-grid">
        {CARDS.map((card, i) => (
          <article key={card.id} className="gl-card" style={{ animationDelay: `${i * 80}ms` }}>
            <img className="gl-image" src={card.image} alt={card.alt} loading="lazy" />
            <div className="gl-body">
              <p className="gl-index">{card.index}</p>
              <h3 className="gl-card-title">{card.title}</h3>
              <p className="gl-text">{card.text}</p>
              <AddToCartButton
                label="Save to collection"
                loadingLabel="Saving…"
                addedLabel="Saved"
                loadingMs={900}
                resetMs={1600}
              />
            </div>
          </article>
        ))}
      </div>
      <p className="gl-credit">
        Button: Add to Cart (add-to-cart-button) — components/buttons/add-to-cart-button.tsx
      </p>
    </div>
  )
}
