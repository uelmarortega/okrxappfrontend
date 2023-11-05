import { computed } from 'vue'

// store
import { sessionStore } from '@/stores/session/session'
import { authStore } from '@/stores/auth'

// types
import type { SessionAttendance } from '@/types/Session/SessionAttendance'

export default function useSessionAttendance(crud: any) {
  const sessionAttendances = computed<SessionAttendance[]>(() =>
    crud.entries.value.filter(
      (i: SessionAttendance) => i.session_id === sessionStore().currentSession?.session_id
    )
  )

  const authSessionAttendance = computed(() => getSessionAttendance(authStore().user?.user_id || 0))

  // functions
  function getSessionAttendance(user_id: number) {
    return sessionAttendances.value.find((i) => i.user_id === user_id)
  }

  return {
    authSessionAttendance,
    getSessionAttendance,
    sessionAttendances
  }
}
