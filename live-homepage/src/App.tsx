import PresenceLayer from './live/PresenceLayer'
import NavStories from './sections/nav-stories/Section'
import Hero from './sections/hero/Section'
import Gallery from './sections/gallery/Section'
import Components from './sections/components/Section'

export default function App() {
  return (
    <div className="live-page" id="top">
      <PresenceLayer />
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
    </div>
  )
}
