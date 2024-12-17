import { ref } from "vue"
import { type Session } from '@/types/Session/Session'

// composables
export default function useOkrxSession() {
  const currentSession = ref<Session | null>()

  // functions
  function setCurrentSession(session: Session | undefined) {
    currentSession.value = session
  }

  return {
    currentSession,
    setCurrentSession
  }
}
