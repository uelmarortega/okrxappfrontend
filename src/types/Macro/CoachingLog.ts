import type { Session } from "../Session/Session"

type CoachingLog = {
  coaching_log_id: number
  organization_id: number
  session_id: number

  coaching_period_start_date: string
  coaching_period_end_date: string

  purpose: string
  action_item: string
  employee_movement_form_number: number
  topics_discussed: string
  desired_results: string
  team_member_response: string
  coach_feedback: string

  set_next_schedule: boolean
  next_schedule_date: string
  next_schedule_time: string
  next_agenda_json: any

  leader_acknowledged: boolean
  member_acknowledged: boolean

  leader_acknowledged_at: string
  member_acknowledged_at: string

  leader_id: number
  member_id: number

  session: Session
}

export type { CoachingLog }