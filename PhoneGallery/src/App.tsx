import { SKILLS } from './gallery/skills'
import { GalleryPhone } from './gallery/GalleryPhone'
import { demos } from './demos'
import { meta as metaDesignerSkills } from './demos/designer-skills/meta'
import { meta as metaInterfacePolish } from './demos/interface_polish/meta'
import { meta as metaLocal12Principles } from './demos/local-12-principles-of-animation/meta'
import { meta as metaLocalAccessibleAnimation } from './demos/local-accessible-animation/meta'
import { meta as metaLocalAnimate } from './demos/local-animate/meta'
import { meta as metaLocalAppleDesignSkill } from './demos/local-apple-design-skill/meta'
import { meta as metaLocalAstryx } from './demos/local-astryx/meta'
import { meta as metaLocalComponentContractsFigma } from './demos/local-component-contracts-figma/meta'
import { meta as metaLocalEmilDesignEng } from './demos/local-emil-design-eng/meta'
import { meta as metaLocalMakeInterfacesFeelBetter } from './demos/local-make-interfaces-feel-better/meta'
import { meta as metaLocalOpensourceui } from './demos/local-opensourceui/meta'
import { meta as metaLocalPanelui } from './demos/local-panelui/meta'
import { meta as metaLocalPrototyperUi } from './demos/local-prototyper-ui/meta'
import { meta as metaLocalSkills } from './demos/local-skills/meta'
import { meta as metaMotionDesign } from './demos/motion_design/meta'
import { meta as metaUiSdk } from './demos/ui-sdk/meta'
import { meta as metaDesignTasteFrontend } from './demos/design-taste-frontend/meta'
import { meta as metaAwwwardsInspiration } from './demos/awwwards-inspiration/meta'
import { meta as metaBaliseVisualReferences } from './demos/balise-visual-references/meta'
import { meta as metaOilUi } from './demos/oil-ui/meta'
import { meta as metaShadcn } from './demos/shadcn/meta'

/** Captions show each builder's real note from their demo's meta.ts, not
 *  the placeholder note in gallery/skills.ts. */
const NOTES: Record<string, string> = Object.fromEntries(
  [
    metaDesignerSkills,
    metaInterfacePolish,
    metaLocal12Principles,
    metaLocalAccessibleAnimation,
    metaLocalAnimate,
    metaLocalAppleDesignSkill,
    metaLocalAstryx,
    metaLocalComponentContractsFigma,
    metaLocalEmilDesignEng,
    metaLocalMakeInterfacesFeelBetter,
    metaLocalOpensourceui,
    metaLocalPanelui,
    metaLocalPrototyperUi,
    metaLocalSkills,
    metaMotionDesign,
    metaUiSdk,
    metaDesignTasteFrontend,
    metaAwwwardsInspiration,
    metaBaliseVisualReferences,
    metaOilUi,
    metaShadcn,
  ].map((m) => [m.id, m.note]),
)

export default function App() {
  return (
    <div className="gallery">
      <header className="gallery-head">
        <h1>21 parent UI skills, one iPhone each</h1>
        <p className="gallery-lede">
          The same Aqua bottle, designed 21 different ways. Each phone shows one parent skill's take on a
          product screen, clarified with impeccable. Scroll, compare, and see which language speaks to you.
        </p>
        <a className="gallery-link" href="http://localhost:5173">Back to the Aqua shop →</a>
      </header>
      <main className="gallery-grid">
        {SKILLS.map((skill) => {
          const Demo = demos[skill.id]
          return (
            <figure className="gallery-cell" key={skill.id}>
              <GalleryPhone label={`${skill.name} demo`}>
                <Demo />
              </GalleryPhone>
              <figcaption>
                <strong>{skill.name}</strong>
                <span>{NOTES[skill.id] ?? skill.note}</span>
              </figcaption>
            </figure>
          )
        })}
      </main>
      <footer className="gallery-foot">
        <p>Built with local-pstack. Every demo is the same Aqua Trail 750 product, so the design — not the content — is what differs.</p>
      </footer>
    </div>
  )
}
