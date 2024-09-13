import type { User } from "../User/User"

type Activity = {
  activity_log_id: number,
  causer: User,
  causer_id: number
  causer_type: string
  created_at: string
  description: string
  event: string
  properties: Array<any>
  subject_id: number
  updated_at: string
}

export type { Activity }
