import type { Department } from "../Department/Department"
import type { Huddle } from "../Huddle/Huddle"
import type { User } from "../User/User"

type ReportOutReporter = {
  report_out_reporter_id: number
  report_out_id: number
  reference_report_out_id?: number
  parent_id?: number
  huddle_id?: number
  reporter_id?: number
  reporter_type: string

  name: string
  is_displaying_team_scoreboards: boolean
  is_expanded: boolean
  is_referencing_previous_report_out_wins: boolean
  is_referencing_previous_scoreboards: boolean
  okrx_filter: 'all' | 'active' | 'retired'
  order: number

  created_at: string
  updated_at: string

  user: User
  huddle: Huddle
  department: Department
}

export type { ReportOutReporter }
