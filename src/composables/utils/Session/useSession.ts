import { computed, ref, watch } from 'vue'
import { isSameDay, parseISO } from 'date-fns'

// composables
import useSessionMeta from '@/composables/utils/Session/useSessionMeta'

// enums
import SessionStatus from '@/enum/modules/session/SessionStatus'

// store
import { timerStore } from '@/stores/timer'

// types
import type { Session } from '@/types/Session/Session'

export default function useSession(crud: any) {
  const sessionableId = ref<number>()
  const sessionableType = ref<string>()
  const isNotRecurring = ref<boolean>(false)

  const sessions = computed<Session[]>(() =>
    crud.entries.value
      .filter(
        (i: Session) =>
          i.sessionable_id === sessionableId.value && i.sessionable_type === sessionableType.value
      )
      .sort(
        (a: Session, b: Session) =>
          parseISO(b.session_date).getTime() - parseISO(a.session_date).getTime()
      )
  )

  const latestInProgressSession = computed(() =>
    sessions.value.find((i) => i.status === SessionStatus.InProgress || isNotRecurring.value)
  )

  const currentSession = computed(() => {
    if (latestInProgressSession.value) {
      return latestInProgressSession.value
    } else if (sessions.value.length > 0) {
      if (isSameDay(parseISO(sessions.value[0].session_date), timerStore().date)) {
        return sessions.value[0]
      }
    }

    return null
  })

  // functions
  function setSessionable(id: number, type: string, is_not_recurring: boolean = false) {
    sessionableId.value = id
    sessionableType.value = type
    isNotRecurring.value = is_not_recurring
  }

  function clearSessionable() {
    sessionableId.value = undefined
    sessionableType.value = undefined
    isNotRecurring.value = false
  }

  return {
    sessions,
    latestInProgressSession,
    currentSession,
    setSessionable,
    ...useSessionMeta(crud, currentSession),
    clearSessionable
  }
}
