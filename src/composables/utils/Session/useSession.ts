// types
import type { Session } from '@/types/Session/Session'
import { sessionStore } from '@/stores/session/session'

export default function useSession() {
  function getSessions(sessionable_id: number, sessionable_type: string) {
    return sessionStore().entries.filter(
      (i: Session) =>
        i.sessionable_id === sessionable_id && i.sessionable_type === sessionable_type
    )
    .sort((a: Session, b: Session) => b.session_id - a.session_id)
  }

  function getLatestSession(sessionable_id: number, sessionable_type: string) {
    return getSessions(sessionable_id, sessionable_type)[0]
  }

  function getSessionByDate(
    sessionable_id: number,
    sessionable_type: string,
    date: string
  ) {
    return getSessions(sessionable_id, sessionable_type).find(i => i.session_date === date)
  }

  return {
    getSessions,
    getLatestSession,
    getSessionByDate
  }
}
