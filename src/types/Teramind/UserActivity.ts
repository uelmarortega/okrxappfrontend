import type { Agent } from "./Bars/AgentActivity"
import type { Bars } from "./Bars/BarsActivity"

type UserActivity = {
  id: number,
  active: number,
  bars: Bars,
  agent: Agent,
  meta: Object,
  idle: number,
  worked: number,
  wage: number,
  score: string,
}

export type { UserActivity }
