import { SKILLS } from './gallery/skills'
import { GalleryPhone } from './gallery/GalleryPhone'
import { demos } from './demos'

export default function App() {
  return (
    <div className="gallery">
      <header className="gallery-head">
        <p className="gallery-eyebrow">Parallel_SkillUI-Test · Phone Gallery</p>
        <h1>21 parent UI skills, one iPhone each</h1>
        <p className="gallery-lede">
          The same Aqua bottle, designed 21 different ways. Each phone shows one parent skill's take on a
          product screen, clarified with impeccable. Scroll, compare, and see which language speaks to you.
        </p>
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
                <span>{skill.note}</span>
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
