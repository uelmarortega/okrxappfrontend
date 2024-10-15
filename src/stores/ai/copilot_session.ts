// npm dependencies
import { defineStore } from 'pinia'
import type { Ref } from 'vue'

// composables
import useCrud from '@/composables/pinia/useCrud'
import useCopilotWidget from '@/composables/pinia/AI/CopilotSession/useCopilotWidget'

// stores
import { authStore } from '../auth'

// types
import type { CopilotSession } from '@/types/AI/CopilotSession'

export const copilotSessionStore = defineStore('copilot_session', () => {
  const crud = useCrud({
    resource: {
      identifier: 'copilot_session_id',
      path: 'copilot_sessions'
    },
    allowComplexProps: true,
  })

  /**
   * Listen to Broadcast Channel
   */
  const listen = async (sessionable_id: number, sessionable_type: string) => {
    const channel_name = `organizations.${authStore().currentOrganization
      ?.organization_id}.copilot_sessions.${sessionable_id}.${sessionable_type}`

    await crud.listen(channel_name).then((channel) => {
      if (!channel.existing) {
        channel.private_channel
          .listen('.copilotSession.created', (e: { model: any }) => {
            crud.insert(e.model)
          })
          .listen('.copilotSession.updated', (e: { model: any }) => {
            crud.insert(e.model)
          })
          .listen('.copilotSession.deleted', (e: { model: any }) => {
            crud.remove(e.model)
          })
      }
    })
  }

  return {
    ...crud,
    entries: crud.entries as Ref<CopilotSession[]>,
    listen,
    ...useCopilotWidget(),
  }
})
