import type { ComponentType } from 'react'

export type ShowcaseCategory = 'UI'

export interface ShowcaseSection {
  id: string
  parentSkill: string
  title: string
  category: ShowcaseCategory
  blurb: string
  bestExample: string
  component: ComponentType
}

export interface PlannedSkill {
  id: string
  parentSkill: string
  title: string
  blurb: string
  bestExample: string
}

export const PLANNED_SKILLS: PlannedSkill[] = [
  { id: 'local-skills', parentSkill: 'local-skills', title: 'Interface Skills', blurb: 'better-* domains: typography, layout, color, accessibility, writing, polish.', bestExample: 'A type scale, spacing and color-token specimen, plus an accessible form.' },
  { id: 'local-emil-design-eng', parentSkill: 'local-emil-design-eng', title: 'Emil Design Engineering', blurb: 'Springy press states, choreographed cards, a toast that enters from its trigger.', bestExample: 'A pressable card + toast, with exact properties in every transition, no transition: all.' },
  { id: 'local-apple-design-skill', parentSkill: 'local-apple-design-skill', title: 'Apple HIG', blurb: 'iOS conventions: segmented control, list, Liquid Glass card, system typography.', bestExample: 'An iOS-style settings list with a Liquid Glass hero card.' },
  { id: 'local-astryx', parentSkill: 'local-astryx', title: 'Astryx', blurb: 'Meta design system: 174 accessible React components, 7 themes.', bestExample: 'Real Astryx Button, Card and Badge from @astryxdesign/core, theme-neutral.' },
  { id: 'local-opensourceui', parentSkill: 'local-opensourceui', title: 'OpenSourceUI', blurb: 'Copy-paste React components, neutral paper/ink language, Tailwind v4.', bestExample: 'Copied OpenSourceUI components from the catalog, adapted to this app, with their source slug named.' },
  { id: 'local-12-principles-of-animation', parentSkill: 'local-12-principles-of-animation', title: '12 Principles of Animation', blurb: 'Disney principles adapted for the web: timing, easing, physics, staging.', bestExample: 'Interactive demos: squash and stretch, anticipation, staging, follow-through.' },
  { id: 'local-animate', parentSkill: 'local-animate', title: 'Animate', blurb: 'Build an animation from scratch: gate, purpose, exact curve and duration.', bestExample: 'A hero entrance built from the tables: ease-out, transform + opacity only, under 300ms.' },
  { id: 'motion_design', parentSkill: 'motion_design', title: 'Motion Design', blurb: 'Decide, build, audit and gate motion, with reduced-motion tiers.', bestExample: 'A staggered list with 30-80ms stagger, press states, and a reduced-motion switch.' },
  { id: 'live-demo', parentSkill: 'live-demo', title: 'Live Demo', blurb: 'Simulated live collaboration: two agent cursors editing side by side, each with a bubble naming its next change.', bestExample: 'Two agent pointers moving across a stage, each with a bubble showing its next change, applying edits live without a refresh.' },
]
