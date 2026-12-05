# UiSkill-ParellyTest

Parent skills only — connected, classified UI / Code.

**Parent skill** = one top-level bundle / directory, not every skill inside it.
Children are collapsed into the count in brackets.

- **Status: Connected** for every parent below — either a symlink in
  `Parallel_SkillUI-Test/.agents/skills/` or a real copy installed in
  `App_UIs/.agents/skills/`. No reference-only bundle is listed as connected.
- **ECC is NOT here on purpose.** Its 314 skills are reference only, never
  installed, install script never run. Classifying ECC as "connected" would
  be wrong.
- **App_UIs does not use the global harness.** Its parents below are
  connected to App_UIs as workspace-local copies, not to the harness.
  `emil-design-eng` appears in both — counted once, in the harness set.

## Totals

- **27 distinct parent skills**
- **UI: 21** · **Code: 5** · **Both (UI + Code router): 1**
- Harness / this workspace: 20 parents
- App_UIs-only (not in the harness set): 7 parents

## UI parents — 21

| Parent | Children | Connected via |
|---|---|---|
| `designer-skills` | 111 sub-skills in 9 groups | Parallel — symlink |
| `interface_polish` | 1 | Parallel — symlink |
| `local-12-principles-of-animation` | 1 | Parallel — symlink |
| `local-accessible-animation` | 1 | Parallel — symlink |
| `local-animate` | 1 | Parallel — symlink |
| `local-apple-design-skill` | 1 (Apple HIG review) | Parallel — symlink |
| `local-astryx` | 1 adapter — 174 components, 7 themes | Parallel — symlink |
| `local-component-contracts-figma` | Figma component + tokens bundle | Parallel — symlink |
| `local-emil-design-eng` | emil bundle (20 skills in the App_UIs copy) | Parallel — symlink; also App_UIs copy |
| `local-make-interfaces-feel-better` | bundle | Parallel — symlink |
| `local-opensourceui` | 1 adapter — 200+ copy-paste components | Parallel — symlink |
| `local-panelui` | 1 adapter — PanelUI native + web | Parallel — symlink |
| `local-prototyper-ui` | bundle | Parallel — symlink |
| `local-skills` | 13 jakubkrehel skills (`better-interface` routes them) | Parallel — symlink |
| `motion_design` | 1 | Parallel — symlink |
| `ui-sdk` | 5 (`ui-sdk`, `ui-sdk-write-code`, `ui-sdk-write-docs`, `ui-sdk-unslop`, `ui-sdk-expert-review`) | App_UIs — real copy |
| `design-taste-frontend` | 1 (Leonxlnx taste-skill) | App_UIs — real copy |
| `awwwards-inspiration` | 1 (needs `awwwards` MCP — not set up) | App_UIs — real copy |
| `balise-visual-references` | 1 | App_UIs — real copy |
| `oil-ui` | 1 (0.34.5) | App_UIs — real copy |
| `shadcn` | 2 (`shadcn`, `migrate-radix-to-base`) | App_UIs — real copy |

## Code parents — 5

| Parent | Children | Connected via |
|---|---|---|
| `local-pstack` | 52 skills, 23 playbooks (Lauren Tan pstack v0.15.21) | Parallel — symlink |
| `free_game_asset_sourcing` | 1 | Parallel — symlink |
| `generated_sprite_verification` | 1 | Parallel — symlink |
| `resilient_long_runs` | 1 | Parallel — symlink |
| `android/skills` | 37 Android skills | App_UIs — real copy |

## Both — 1

| Parent | Children | Connected via |
|---|---|---|
| `global-harness` | 1 router (+ `ROUTING.md`) — ECC first, then pstack, then the domain skill | Parallel — symlink |

## Copyable list

UI: `designer-skills`, `interface_polish`, `local-12-principles-of-animation`, `local-accessible-animation`, `local-animate`, `local-apple-design-skill`, `local-astryx`, `local-component-contracts-figma`, `local-emil-design-eng`, `local-make-interfaces-feel-better`, `local-opensourceui`, `local-panelui`, `local-prototyper-ui`, `local-skills`, `motion_design`, `ui-sdk`, `design-taste-frontend`, `awwwards-inspiration`, `balise-visual-references`, `oil-ui`, `shadcn`

Code: `local-pstack`, `free_game_asset_sourcing`, `generated_sprite_verification`, `resilient_long_runs`, `android/skills`

Both: `global-harness`

## Not counted as connected

- `ECC` — 314 skills, reference only (see above).
- `claude-video-studio`, `impeccable`, `taste-skill`, `ui-ux-pro-max`, `security-audit`, `anatomy` — named in the global harness routing as standalone singles, read by path when a task names them; not symlinked into this workspace and not installed in App_UIs.
