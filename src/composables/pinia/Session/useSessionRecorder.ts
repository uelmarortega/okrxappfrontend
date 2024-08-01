import { computed } from 'vue'

// stores
import { sessionStore } from '@/stores/session/session'
import { authStore } from '@/stores/auth'
import type { Session } from '@/types/Session/Session'
import SessionRecordingStatus from '@/enum/modules/session/SessionRecordingStatus'

export default function useSessionRecorder() {
  // computed
  const recordingStatus = computed(() => sessionStore().currentSession?.recording_status || SessionRecordingStatus.Pending)

  // methods
  function setRecordingStatus(status: string) {
    return new Promise((resolve, reject) => {
      checkRecorderAccess()
      .then(() => {
        const form = new Form({
          last_recorded_by: authStore().user?.user_id,
          recording_status: status
        })

        sessionStore().patch(sessionStore().currentSession?.session_id || 0, form)
        resolve(true)
      })
      .catch(reject)
    })
  }
  function checkRecorderAccess() {
    return new Promise((resolve, reject) => {
      sessionStore().find(sessionStore().currentSession?.session_id || 0)
      .then((session: Session) => {
        // check if user has access to record at the moment
        if (session.recording_status == SessionRecordingStatus.Pending || session.last_recorded_by == authStore().user?.user_id) {
          resolve(true)
        } else {
          reject()
        }
      })
    })
  }

  return {
    recordingStatus,
    setRecordingStatus
  }
}
