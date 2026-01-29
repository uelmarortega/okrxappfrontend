import { computed, ref } from 'vue'

// stores
import { sessionStore } from '@/stores/session/session'
import { authStore } from '@/stores/auth'
import type { Session } from '@/types/Session/Session'
import SessionRecordingStatus from '@/enum/modules/session/SessionRecordingStatus'

export default function useSessionRecorder() {
  // refs
  const sessionId = ref<number | null>(null)

  // computed
  const recordingStatus = computed(() => {
    let session: Session | undefined | null = sessionStore().currentSession

    if (sessionId.value) {
      session = sessionStore().entries.find((i) => i.session_id === sessionId.value)
    }

    return session?.recording_status || SessionRecordingStatus.Pending
  })

  // methods
  function setSessionId(session_id: number) {
    sessionId.value = session_id
  }
  function setRecordingStatus(status: string) {
    return new Promise((resolve, reject) => {
      checkRecorderAccess()
      .then(async () => {
        const form = new Form({
          last_recorded_by: authStore().user?.user_id,
          recording_status: status
        })

        await sessionStore().patch(sessionId.value || sessionStore().currentSession?.session_id || 0, form)
        resolve(true)
      })
      .catch(reject)
    })
  }
  function checkRecorderAccess() {
    return new Promise((resolve, reject) => {
      sessionStore().find(sessionId.value || sessionStore().currentSession?.session_id || 0)
      .then((session: Session) => {
        // check if user has access to record at the moment
        if (session.recording_status == SessionRecordingStatus.Stopped || session.recording_status == SessionRecordingStatus.Pending || session.last_recorded_by == authStore().user?.user_id) {
          resolve(true)
        } else {
          reject()
        }
      })
    })
  }

  return {
    sessionId,
    recordingStatus,
    setSessionId,
    setRecordingStatus,
  }
}
