import PresenceLayer from './live/PresenceLayer'

export default function App() {
  return (
    <div className="blank-page">
      <PresenceLayer />
      <main id="live-root" className="blank">
        <span className="dot" aria-hidden="true" />
        <h1>Live Homepage</h1>
        <p>
          Blank page. Waiting for you to say start — then the agents build
          this homepage live, section by section, and you watch their
          pointers do it.
        </p>
      </main>
    </div>
  )
}
