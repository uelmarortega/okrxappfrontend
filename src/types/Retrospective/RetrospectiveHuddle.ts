import type { Huddle } from "../Huddle/Huddle"

type RetrospectiveHuddle = {
  retrospective_huddle_id: number
  retrospective_id: number
  huddle_id: number

  created_at: string
  updated_at: string

  huddle: Huddle
}

export type { RetrospectiveHuddle }
