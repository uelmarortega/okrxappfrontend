// composables
import useSession from '@/composables/utils/Session/useSession'
import useCrud from '@/composables/pinia/useCrud'

import { defineStore } from 'pinia'
import { authStore } from '../auth'
import { sessionAttendanceStore } from './session_attendance'
import { timerStore } from '../timer'
import type { Session } from '@/types/Session/Session'

export const sessionStore = defineStore('session', () => {
  const crud = useCrud({
    resource: {
      identifier: 'session_id',
      path: 'sessions'
    },
    allowComplexProps: ['meta'],
    seedRelatedModels: (session) => {
      if (session.stopwatch) {
        timerStore().insert(session.stopwatch)
      }
      if (session.attendances) {
        sessionAttendanceStore().merge(session.attendances)
      }
    }
  })

  /**
   * Listen to Broadcast Channel
   */
  const listen = (sessionable_id: number, sessionable_type: string) => {
    const channel_name = `organizations.${authStore().currentOrganization
      ?.organization_id}.sessions.${sessionable_id}.${sessionable_type}`

    crud.listen(channel_name).then((channel) => {
      if (!channel.existing) {
        channel.private_channel
          .listen('.session.created', (e: { model: any }) => {
            crud.insert(e.model)
          })
          .listen('.session.updated', (e: { model: any }) => {
            crud.insert(e.model)
          })
          .listen('.session.deleted', (e: { model: any }) => {
            crud.remove(e.model)
          })
        sessionAttendanceStore().listen(channel.private_channel)
        timerStore().listenToSessionAttendanceTimer(channel.private_channel)
      }
    })
  }

  return {
    ...crud,
    entries: crud.entries.value as Session[],
    listen,
    ...useSession(crud)
  }
})
