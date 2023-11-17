import { oneOnOneStore } from '@/stores/one_on_one/one_on_one'
import { sessionStore } from '@/stores/session/session'
import { format } from 'date-fns'
import { ref, watch } from 'vue'

export default function useSessionFetcher(sessionable_id: number, sessionable_type: string) {
  const isFetchingSession = ref(false)

  let abortController: AbortController
  function fetchSession() {
    isFetchingSession.value = true
    if (abortController) {
      abortController.abort()
    }

    abortController = new AbortController()
    sessionStore()
      .get({
        params: {
          sessionable_id: sessionable_id,
          sessionable_type: sessionable_type,
          session_date: format(oneOnOneStore().currentDate, 'yyyy-MM-dd')
        },
        abort_controller: abortController,
        use_fetch_history: true
      })
      .finally(() => {
        isFetchingSession.value = false
      })
  }

  watch(
    () => oneOnOneStore().currentDate,
    () => {
      fetchSession()
    }
  )

  return {
    fetchSession,
    isFetchingSession
  }
}
