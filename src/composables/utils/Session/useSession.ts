import { computed, ref } from 'vue'
import { isSameDay, parseISO } from 'date-fns';
import axios from 'axios'

// enums
import SessionStatus from "@/enum/modules/session/SessionStatus"

// store
import { sessionStore } from '@/stores/session/session';

// types
import type { Session } from "@/types/Session/Session"
import { timerStore } from '@/stores/timer';

export default function useSession(sessionableId: number, sessionableType: string) {
  const sessions = computed<Session[]>(() =>
    sessionStore()
      .entries.filter(
        (i: Session) =>
          i.sessionable_id === sessionableId && i.sessionable_type === sessionableType
      )
      .sort(
        (a: Session, b: Session) =>
          parseISO(b.session_date).getTime() - parseISO(a.session_date).getTime()
      )
  )
  const latestInProgressSession = computed(() =>
    sessions.value.find((i) => i.status === SessionStatus.InProgress)
  )
  const currentSession = computed(() => {
    if (latestInProgressSession.value) {
      return latestInProgressSession.value
    } else if (sessions.value.length > 0) {
      if (isSameDay(parseISO(sessions.value[0].session_date), timerStore().date)) {
        return sessions.value[0]
      }
    }
  })

  return {
    sessions,
    latestInProgressSession,
    currentSession
  }
}
