import type Model from '@/enum/modules/Model'
import type SessionPostMeetingTemplate from '@/enum/modules/session/SessionPostMeetingTemplate'
import type SessionRecordingStatus from '@/enum/modules/session/SessionRecordingStatus'
import type SessionStatus from '@/enum/modules/session/SessionStatus'
import type TranscriptionStatus from '@/enum/modules/session/TranscriptionStatus'

type Session = {
  session_id: number
  organization_id: number
  sessionable_id: number
  sessionable_type: Model
  created_by?: number
  stopped_by?: number

  status: SessionStatus
  recording_status: SessionRecordingStatus
  recording_stream_key: string
  recording_ingest_endpoint: string
  transcription_status: TranscriptionStatus
  pmi_status: SessionStatus
  video_recording_url: string
  last_recorded_by?: number

  started_at: string
  ended_at: string
  is_latest_of_the_day: string
  meta: any
  macro_track: any
  session_date: string
  post_meeting_template: SessionPostMeetingTemplate
  coaching_log: any
}

export type { Session }
