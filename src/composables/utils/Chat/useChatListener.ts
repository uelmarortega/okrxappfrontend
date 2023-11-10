// npm dependencies
import { ref } from 'vue'

// types
import type { Chat } from '@/types/Chat/Chat'
import { authStore } from '@/stores/auth'

export default function useChatListener(crud: any) {
  const newChat = ref<Chat>()

  /**
   * Listen to Broadcast Channel
   */
  const listen = (chatable_id: number, chatable_type: string) => {
    const channel_name = `organizations.${authStore().currentOrganization
      ?.organization_id}.chats.${chatable_id}.${chatable_type}`

    crud.listen(channel_name).then((channel: any) => {
      if (!channel.existing) {
        channel.private_channel
          .listen('.chat.created', (e: { model: any }) => {
            crud.insert(e.model)
            newChat.value = e.model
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
    newChat,
    listen,
  }
}
