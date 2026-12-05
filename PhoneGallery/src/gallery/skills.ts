export interface SkillEntry {
  id: string
  name: string
  note: string
}

/** All 21 connected parent UI skills, in the order they appear on the page.
 *  `note` is the one-line design idea for the demo; each builder replaces
 *  the note in their demo's meta.ts with the real one. */
export const SKILLS: SkillEntry[] = [
  { id: 'designer-skills', name: 'designer-skills', note: '111 skills, 9 groups — a full design system take.' },
  { id: 'interface_polish', name: 'interface_polish', note: 'Polish pass — spacing, rhythm, and micro-detail.' },
  { id: 'local-12-principles-of-animation', name: 'local-12-principles-of-animation', note: 'Classical animation principles in every move.' },
  { id: 'local-accessible-animation', name: 'local-accessible-animation', note: 'Motion that respects every user.' },
  { id: 'local-animate', name: 'local-animate', note: 'Animate with intent, not decoration.' },
  { id: 'local-apple-design-skill', name: 'local-apple-design-skill', note: 'Apple HIG, by the book.' },
  { id: 'local-astryx', name: 'local-astryx', note: 'Astryx components, neutral theme.' },
  { id: 'local-component-contracts-figma', name: 'local-component-contracts-figma', note: 'Figma contracts turned into code.' },
  { id: 'local-emil-design-eng', name: 'local-emil-design-eng', note: 'Emil Kowalski design engineering.' },
  { id: 'local-make-interfaces-feel-better', name: 'local-make-interfaces-feel-better', note: 'Small changes, big feel.' },
  { id: 'local-opensourceui', name: 'local-opensourceui', note: 'Copy-paste components, real ones.' },
  { id: 'local-panelui', name: 'local-panelui', note: 'PanelUI native + web language.' },
  { id: 'local-prototyper-ui', name: 'local-prototyper-ui', note: 'Prototyper primitives, accessible by default.' },
  { id: 'local-skills', name: 'local-skills', note: '13-skill bundle, review-led.' },
  { id: 'motion_design', name: 'motion_design', note: 'Motion as the design.' },
  { id: 'ui-sdk', name: 'ui-sdk', note: 'UI SDK — write code, write docs, unslop.' },
  { id: 'design-taste-frontend', name: 'design-taste-frontend', note: 'Taste, applied to the frontend.' },
  { id: 'awwwards-inspiration', name: 'awwwards-inspiration', note: 'Award-level, without the award ego.' },
  { id: 'balise-visual-references', name: 'balise-visual-references', note: 'Reference-led visual design.' },
  { id: 'oil-ui', name: 'oil-ui', note: 'Oil UI — smooth by default.' },
  { id: 'shadcn', name: 'shadcn', note: 'shadcn/ui — clean, composable, Radix underneath.' },
]
