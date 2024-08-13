import { computed, watch, type Ref } from 'vue'

import type { Session } from '@/types/Session/Session'
import SessionRecordingStatus from '@/enum/modules/session/SessionRecordingStatus'

export default function useSessionMacroTrack(crud: any, session: Ref<Session | null>) {
  // computed
  const latestMacro = computed(() => {
    return session.value?.macro_track?.length > 0
      ? session.value?.macro_track[session.value?.macro_track.length - 1].macro
      : null
  })

  // methods
  function setMacro(macro: string) {
    if (
      session.value?.recording_status === SessionRecordingStatus.Recording &&
      macro != latestMacro.value
    ) {
      const form = new Form({
        macro_track: [
          ...(session.value?.macro_track || []),
          {
            timestamp: new Date().getTime(),
            macro
          }
        ]
      })
      crud.patch(session.value?.session_id, form, null, true)
    }
  }

  watch(
    () => session.value?.recording_status,
    () => {
      if (
        session.value?.recording_status === SessionRecordingStatus.Recording &&
        session.value?.meta?.current_page
      ) {
        setMacro(session.value?.meta?.current_page)
      }
    }
  )

  return {
    latestMacro,
    setMacro
  }
}
