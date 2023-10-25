import type { Session } from "../Session/Session"
import type { VideoRoom } from "../VideoRoom/VideoRoom"

type WinWinReport = {
  win_win_report_id: number,
  organization_id: number,
  created_by?: number,
  one_on_one_id?: number,
  tsd_feedback_id: number,
  user_id: number,
  facilitator_id: number,

  name: string,
  status: string,
  review_type: string,
  role: string,
  employment_date: string,
  period_start_date: string,
  period_end_date: string,
  is_during_1on1: string,
  feedback_reminders_sent_at: string,

  created_at: string,
  updated_at: string,

  video_room: VideoRoom,
  todays_session: Session,
  latest_session: Session
}

export type { WinWinReport }
