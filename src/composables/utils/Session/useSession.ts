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

  return {
    getSessions,
    getLatestSession,
  }
}
