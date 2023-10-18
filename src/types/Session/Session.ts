import type SessionStatus from "@/enum/modules/session/SessionStatus"

type Session = {
  session_id: number,
  organization_id: number,
  sessionable_id: number,
  sessionable_type: string,
  created_by?: number,
  stopped_by?: number,

  status: SessionStatus,

  started_at: string,
  ended_at: string,
  is_latest_of_the_day: string,
  meta: string,
  session_date: string,
}

export type { Session }
