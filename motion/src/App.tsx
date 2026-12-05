import Aqueduct from './sections/aqueduct/Section'
import Colonnade from './sections/colonnade/Section'
import Athena from './sections/athena/Section'
import Colosseum from './sections/colosseum/Section'
import { BuildFeed, LiveStatus, useLiveState } from './live/LiveStatus'
import PresenceLayer from './live/PresenceLayer'

export default function App() {
  const state = useLiveState()
  return (
    <div className="live-page" id="top">
      <PresenceLayer />
      <LiveStatus state={state} />
      <main id="live-root">
        <div id="aqueduct">
          <Aqueduct />
        </div>
        <div id="colonnade">
          <Colonnade />
        </div>
        <div id="athena">
          <Athena />
        </div>
        <div id="colosseum">
          <Colosseum />
        </div>
        <BuildFeed state={state} />
      </main>
    </div>
  )
}
