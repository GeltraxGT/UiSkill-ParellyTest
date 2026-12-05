import { PLANNED_SKILLS } from './showcase/types'
import { SECTIONS } from './showcase/registry'

export default function App() {
  const built = new Set(SECTIONS.map((s) => s.id))
  return (
    <div className="page">
      <header className="hero">
        <p className="eyebrow">Parallel_SkillUI-Test</p>
        <h1>SkillUI Showcase</h1>
        <p className="lede">
          Eight parent skills, each showing its best UI. Two builders work
          side by side, a checker verifies every section, and only green
          sections ship.
        </p>
        <p className="count">
          {SECTIONS.length} of {PLANNED_SKILLS.length} sections built
        </p>
      </header>
      <nav className="nav" aria-label="Showcase sections">
        {PLANNED_SKILLS.map((skill) => (
          <a key={skill.id} href={`#${skill.id}`}>
            {skill.title}
            {built.has(skill.id) ? ' ✓' : ''}
          </a>
        ))}
      </nav>
      <main>
        {PLANNED_SKILLS.map((skill) => {
          const section = SECTIONS.find((s) => s.id === skill.id)
          if (!section) {
            return (
              <section key={skill.id} id={skill.id} className="section pending">
                <h2>{skill.title}</h2>
                <p className="skill-name">{skill.parentSkill}</p>
                <p>{skill.blurb}</p>
                <p className="best">Best example: {skill.bestExample}</p>
                <p className="status">In progress — builder working on this section.</p>
              </section>
            )
          }
          const Section = section.component
          return (
            <section key={skill.id} id={skill.id} className="section">
              <h2>{section.title}</h2>
              <p className="skill-name">{section.parentSkill}</p>
              <p>{section.blurb}</p>
              <p className="best">Best example: {section.bestExample}</p>
              <Section />
            </section>
          )
        })}
      </main>
      <footer className="footer">
        <p>Built with local-pstack. Checker green is required before any section ships.</p>
      </footer>
    </div>
  )
}
