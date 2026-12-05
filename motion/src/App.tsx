import { BuildFeed, LiveStatus, useLiveState } from './live/LiveStatus'
import PresenceLayer from './live/PresenceLayer'

const PIECES = [
  {
    id: 'aqueduct',
    agent: 'Motion A',
    title: 'Aqueduct — slow drift',
    image: '/images/aqueduct-purple.jpg',
    plan: 'Purple aqueduct, slow Ken Burns drift and a headline that wraps itself around the arches.',
  },
  {
    id: 'colonnade',
    agent: 'Motion B',
    title: 'Colonnade — marquee wrap',
    image: '/images/colonnade-red.jpg',
    plan: 'Red colonnade with a looping text marquee that wraps the columns and never stops.',
  },
  {
    id: 'athena',
    agent: 'Motion C',
    title: 'Athena — reveal',
    image: '/images/athena-bw.jpg',
    plan: 'Black-and-white Athena, clip-path reveal on scroll and letters that stagger in one by one.',
  },
  {
    id: 'colosseum',
    agent: 'Motion D',
    title: 'Colosseum — zoom and spin',
    image: '/images/colosseum-red.jpg',
    plan: 'Red Colosseum, scroll-driven zoom, spinning rings, and a headline that explodes into words.',
  },
]

export default function App() {
  const state = useLiveState()
  return (
    <div className="live-page" id="top">
      <PresenceLayer />
      <LiveStatus state={state} />
      <main id="live-root">
        <section className="blank" aria-label="Motion — waiting to start">
          <span className="dot" aria-hidden="true" />
          <h1>Motion</h1>
          <p>
            Blank page. Waiting for you to say start — then the agents build
            these four images into motion pieces live, and you watch their
            pointers do it.
          </p>
        </section>
        <section className="motion-plan" aria-label="Planned motion pieces">
          <h2>Four images, four motion pieces</h2>
          <div className="motion-plan-grid">
            {PIECES.map((piece) => (
              <article className="motion-plan-card" key={piece.id}>
                <div className="motion-plan-thumb">
                  <img src={piece.image} alt="" loading="lazy" />
                  <span className="motion-plan-agent">{piece.agent}</span>
                </div>
                <h3>{piece.title}</h3>
                <p>{piece.plan}</p>
                <span className="motion-plan-state">Waiting for start</span>
              </article>
            ))}
          </div>
        </section>
        <BuildFeed state={state} />
      </main>
    </div>
  )
}
