type SessionAttendance = {
  session_attendance_id: number
  session_id: number
  user_id: number

  role: string
  is_present: boolean
  reason_for_absence: string
  meta: any,
  user: any,
}

export type { SessionAttendance }
