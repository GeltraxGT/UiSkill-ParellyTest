import type { ComponentType } from 'react'

import Demo_designer_skills from './designer-skills/Demo'
import Demo_interface_polish from './interface_polish/Demo'
import Demo_local_12_principles_of_animation from './local-12-principles-of-animation/Demo'
import Demo_local_accessible_animation from './local-accessible-animation/Demo'
import Demo_local_animate from './local-animate/Demo'
import Demo_local_apple_design_skill from './local-apple-design-skill/Demo'
import Demo_local_astryx from './local-astryx/Demo'
import Demo_local_component_contracts_figma from './local-component-contracts-figma/Demo'
import Demo_local_emil_design_eng from './local-emil-design-eng/Demo'
import Demo_local_make_interfaces_feel_better from './local-make-interfaces-feel-better/Demo'
import Demo_local_opensourceui from './local-opensourceui/Demo'
import Demo_local_panelui from './local-panelui/Demo'
import Demo_local_prototyper_ui from './local-prototyper-ui/Demo'
import Demo_local_skills from './local-skills/Demo'
import Demo_motion_design from './motion_design/Demo'
import Demo_ui_sdk from './ui-sdk/Demo'
import Demo_design_taste_frontend from './design-taste-frontend/Demo'
import Demo_awwwards_inspiration from './awwwards-inspiration/Demo'
import Demo_balise_visual_references from './balise-visual-references/Demo'
import Demo_oil_ui from './oil-ui/Demo'
import Demo_shadcn from './shadcn/Demo'

export const demos: Record<string, ComponentType> = {
  'designer-skills': Demo_designer_skills,
  'interface_polish': Demo_interface_polish,
  'local-12-principles-of-animation': Demo_local_12_principles_of_animation,
  'local-accessible-animation': Demo_local_accessible_animation,
  'local-animate': Demo_local_animate,
  'local-apple-design-skill': Demo_local_apple_design_skill,
  'local-astryx': Demo_local_astryx,
  'local-component-contracts-figma': Demo_local_component_contracts_figma,
  'local-emil-design-eng': Demo_local_emil_design_eng,
  'local-make-interfaces-feel-better': Demo_local_make_interfaces_feel_better,
  'local-opensourceui': Demo_local_opensourceui,
  'local-panelui': Demo_local_panelui,
  'local-prototyper-ui': Demo_local_prototyper_ui,
  'local-skills': Demo_local_skills,
  'motion_design': Demo_motion_design,
  'ui-sdk': Demo_ui_sdk,
  'design-taste-frontend': Demo_design_taste_frontend,
  'awwwards-inspiration': Demo_awwwards_inspiration,
  'balise-visual-references': Demo_balise_visual_references,
  'oil-ui': Demo_oil_ui,
  'shadcn': Demo_shadcn,
}
