import type Model from '@/enum/modules/Model'
import type SessionRecordingStatus from '@/enum/modules/session/SessionRecordingStatus'
import type SessionStatus from '@/enum/modules/session/SessionStatus'

type Session = {
  session_id: number
  organization_id: number
  sessionable_id: number
  sessionable_type: Model
  created_by?: number
  stopped_by?: number

  status: SessionStatus
  recording_status: SessionRecordingStatus
  video_recording_url: string
  last_recorded_by?: number

  started_at: string
  ended_at: string
  is_latest_of_the_day: string
  meta: any
  session_date: string,
  coaching_log: any,
}

export type { Session }
