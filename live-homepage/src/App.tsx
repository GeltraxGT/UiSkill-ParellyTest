import PresenceLayer from './live/PresenceLayer'
import { BuildFeed, LiveStatus, useLiveState } from './live/LiveStatus'
import NavStories from './sections/nav-stories/Section'
import Hero from './sections/hero/Section'
import Gallery from './sections/gallery/Section'
import Components from './sections/components/Section'

const PLANNED = ['Hero', 'Gallery', 'Nav+Stories', 'Components']

export default function App() {
  const state = useLiveState()
  const waiting = state?.status === 'waiting'

  return (
    <div className="live-page" id="top">
      <PresenceLayer />
      <LiveStatus state={state} />
      {waiting ? (
        <section className="ls-intro" aria-label="What will happen">
          <h2>Four agents will build this homepage live</h2>
          <p>
            Say start and four builders work in parallel: Hero, Gallery, Nav+Stories
            and Components. Their pointers show where they are, the status bar above
            shows what each one is doing, and the feed below logs every step,
            including mistakes and fixes.
          </p>
          <div className="ls-skeletons">
            {PLANNED.map((label) => (
              <div key={label} className="ls-skeleton" aria-label={`${label}, planned`}>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </section>
      ) : null}
      <main id="live-root">
        <NavStories />
        <div id="hero">
          <Hero />
        </div>
        <div id="collection">
          <div id="gallery">
            <div id="places">
              <Gallery />
            </div>
          </div>
        </div>
        <div id="components">
          <Components />
        </div>
      </main>
      <BuildFeed state={state} />
    </div>
  )
}
