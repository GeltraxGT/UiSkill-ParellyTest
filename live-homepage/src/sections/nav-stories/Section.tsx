import { useRef, useState } from 'react'
import './styles.css'

type StoryKey = 'aqueduct' | 'athena' | 'colosseum'

interface Story {
  key: StoryKey
  label: string
  title: string
  lines: string[]
  image: string
  alt: string
}

const STORIES: Story[] = [
  {
    key: 'aqueduct',
    label: 'Aqueduct',
    title: 'The aqueduct at dusk',
    lines: [
      'A Roman viaduct crosses the valley in a long line of arches, caught in violet light.',
      'Built to carry water across distance, it still carries the eye across the whole landscape.',
    ],
    image: '/images/aqueduct-purple.jpg',
    alt: 'A Roman aqueduct at dusk, lit in purple',
  },
  {
    key: 'athena',
    label: 'Athena',
    title: 'Athena in black and white',
    lines: [
      'The goddess of wisdom in profile, helmeted and calm, rendered as a halftone print.',
      'Wisdom is the quietest of the stories here. It does not shout. It looks ahead.',
    ],
    image: '/images/athena-bw.jpg',
    alt: 'A black and white bust of Athena in profile',
  },
  {
    key: 'colosseum',
    label: 'Colosseum',
    title: 'The Colosseum in red',
    lines: [
      'The great amphitheatre curves out of frame, its arches repeated until they become rhythm.',
      'Two thousand years on, it is still the shape people mean when they say Rome.',
    ],
    image: '/images/colosseum-red.jpg',
    alt: 'The Colosseum in red light',
  },
]

const KEYS: StoryKey[] = STORIES.map((s) => s.key)

export default function NavStoriesSection() {
  const [story, setStory] = useState<StoryKey>('aqueduct')
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const current = STORIES.find((s) => s.key === story) ?? STORIES[0]

  function onSegmentKeyDown(e: React.KeyboardEvent<HTMLButtonElement>) {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
    e.preventDefault()
    const index = KEYS.indexOf(story)
    const next = e.key === 'ArrowRight'
      ? KEYS[(index + 1) % KEYS.length]
      : KEYS[(index - 1 + KEYS.length) % KEYS.length]
    setStory(next)
    tabRefs.current[KEYS.indexOf(next)]?.focus()
  }

  return (
    <>
      <header className="ns-nav">
        <a className="ns-wordmark" href="#top">
          ROMA <span className="ns-wordmark-live">— Live</span>
        </a>
        <nav className="ns-links" aria-label="Sections">
          <a href="#hero">Hero</a>
          <a href="#collection">Collection</a>
          <a href="#components">Components</a>
        </nav>
        <a className="ns-primary" href="#collection">Start the tour</a>
      </header>

      <section className="ns-stories" aria-labelledby="ns-stories-title">
        <h2 id="ns-stories-title">Stories</h2>
        <p className="ns-lede">Three images, three stories. One at a time.</p>

        <div className="ns-segments" role="tablist" aria-label="Story">
          {STORIES.map((s, i) => (
            <button
              key={s.key}
              ref={(el) => {
                tabRefs.current[i] = el
              }}
              type="button"
              role="tab"
              id={`ns-tab-${s.key}`}
              aria-selected={story === s.key}
              aria-controls={`ns-panel-${s.key}`}
              tabIndex={story === s.key ? 0 : -1}
              onClick={() => setStory(s.key)}
              onKeyDown={onSegmentKeyDown}
            >
              {s.label}
            </button>
          ))}
        </div>

        <article
          key={current.key}
          className="ns-story"
          role="tabpanel"
          id={`ns-panel-${current.key}`}
          aria-labelledby={`ns-tab-${current.key}`}
        >
          <img className="ns-story-image" src={current.image} alt={current.alt} />
          <div className="ns-story-text">
            <h3>{current.title}</h3>
            {current.lines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </article>
      </section>
    </>
  )
}
