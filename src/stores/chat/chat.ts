// composables
import useSession from '@/composables/utils/Session/useSession'
import useCrud from '@/composables/pinia/useCrud'

import { defineStore } from 'pinia'
import { authStore } from '../auth'
import type { Chat } from '@/types/Chat/Chat'
import { userStore } from '../user'

export const chatStore = defineStore('chat', () => {
  const crud = useCrud({
    resource: {
      identifier: 'chat_id',
      path: 'chats'
    },
    seedRelatedModels: (chat) => {
      if (chat.user) {
        userStore().insert(chat.user)
      }
    }
  })

  /**
   * Listen to Broadcast Channel
   */
  const listen = (chatable_id: number, chatable_type: string) => {
    const channel_name = `organizations.${authStore().currentOrganization
      ?.organization_id}.chats.${chatable_id}.${chatable_type}`

    crud.listen(channel_name).then((channel) => {
      if (!channel.existing) {
        channel.private_channel
          .listen('.chat.created', (e: { model: any }) => {
            crud.insert(e.model)
          })
          .listen('.chat.updated', (e: { model: any }) => {
            crud.insert(e.model)
          })
          .listen('.chat.deleted', (e: { model: any }) => {
            crud.remove(e.model)
          })
      }
    })
  }

  return {
    ...crud,
    entries: crud.entries.value as Chat[],
    listen,
    ...useSession(crud)
  }
})
