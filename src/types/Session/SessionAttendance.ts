type SessionAttendance = {
  session_attendance_id: number
  session_id: number
  user_id: number

  role: string
  is_present: boolean
  reason_for_absence: string
  meta: any,
  transcription?: Array<any>,
  transcription_status?: string,
  user: any,
}

export type { SessionAttendance }
