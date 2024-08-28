// composables
import useSessionAttendance from '@/composables/pinia/Session/useSessionAttendance'
import useCrud from '@/composables/pinia/useCrud'

import type { SessionAttendance } from '@/types/Session/SessionAttendance'
import { defineStore } from 'pinia'
import type { Channel } from 'laravel-echo'
import { timerStore } from '../timer'
import { userStore } from '../user'

export const sessionAttendanceStore = defineStore('session_attendance', () => {
  const crud = useCrud({
    resource: {
      identifier: 'session_attendance_id',
      path: 'session_attendances'
    },
    allowComplexProps: ['meta', 'user', 'transcription'],
    seedRelatedModels: (entry: any) => {
      if (entry.timers) {
        timerStore().merge(entry.timers)
      }
      if (entry.user) {
        userStore().insert(entry.user)
      }
    }
  })

  /**
   * Listen to Broadcast Channel
   */
  const listen = (channel: Channel) => {
    channel
      .listen('.sessionAttendance.created', (e: { model: any }) => {
        crud.insert(e.model)
      })
      .listen('.sessionAttendance.updated', (e: { model: any }) => {
        crud.insert(e.model)
      })
  }

  return {
    ...crud,
    entries: crud.entries.value as SessionAttendance[],
    listen,
    ...useSessionAttendance(crud)
  }
})
