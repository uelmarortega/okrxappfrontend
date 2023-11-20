type ScheduleUser = {
  schedule_user_id: number
  organization_id: number
  created_by?: number

  schedule_id: number
  user_id: number

  created_at: string
  updated_at: string
}

export type { ScheduleUser }
