import type { Session } from "../Session/Session"
import type { VideoRoom } from "../VideoRoom/VideoRoom"

type ReportOut = {
  report_out_id: number,
  organization_id: number,
  created_by?: number,
  current_reporter_id?: number,

  name: string,
  coverage: string,
  current_section: string,

  created_at: string,
  updated_at: string,

  video_room: VideoRoom,
  todays_session: Session,
  latest_session: Session
}

export type { ReportOut }
