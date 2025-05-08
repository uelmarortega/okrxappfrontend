import type { Schedule } from '../Schedule/Schedule'
import type { Session } from '../Session/Session'
import type { User } from '../User/User'
import type { VideoRoom } from '../VideoRoom/VideoRoom'

type WinWinReport = {
  win_win_report_id: number
  organization_id: number
  parent_id?: number
  created_by?: number
  one_on_one_id?: number
  tsd_feedback_id: number
  user_id: number
  facilitator_id: number

  name: string
  status: string
  review_type: string
  role: string
  employment_date: string
  period_start_date: string
  period_end_date: string
  is_during_1on1: string
  feedback_reminders_sent_at: string

  huddle_setting: {
    scope: 'within-quarter' | 'specific-range' | 'quarter-range',
    start_date: string,
    end_date: string,
    huddle_id: number,
    is_all_huddles_selected: any
  }
  scoreboard_setting: object
  child_count: number

  created_at: string
  updated_at: string

  video_room: VideoRoom
  todays_session: Session
  latest_session: Session
  win_win_report_client: any
  schedule: Schedule

  facilitator: User,
}

export type { WinWinReport }
