type SessionIVSRecording = {
  session_ivs_recording_id: number
  session_id: number

  recording_s3_key_prefix: string
  recording_duration_ms: string
  stream_id: string

  created_at: string
  updated_at: string
}

export type { SessionIVSRecording }
