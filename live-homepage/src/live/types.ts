export type AgentPhase = 'moving' | 'editing' | 'done' | 'idle'

export interface LiveAgent {
  id: string
  name: string
  color: string
  /** Target position, 0..1 across the viewport. */
  x: number
  y: number
  /** What the agent is doing right now. Shown in the bubble. */
  task: string
  /** What the agent will do next. Shown as "Next: ...". */
  next: string
  phase: AgentPhase
}

export type LiveStatus = 'waiting' | 'building' | 'done'

export interface LiveState {
  version: number
  updatedAt: string
  status: LiveStatus
  note: string
  agents: LiveAgent[]
}
