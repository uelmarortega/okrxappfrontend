// composables
import useCrud from '@/composables/pinia/useCrud'

import type { SessionIVSRecording } from '@/types/Session/SessionIVSRecording'
import { defineStore } from 'pinia'

export const sessionIVSRecordingStore = defineStore('session_ivs_recording', () => {
  const crud = useCrud({
    resource: {
      identifier: 'session_ivs_recording_id',
      path: 'session_ivs_recordings'
    },
  })

  return {
    ...crud,
    entries: crud.entries.value as SessionIVSRecording[],
  }
})
