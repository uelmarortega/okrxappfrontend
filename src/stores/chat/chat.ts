// composables
import useCrud from '@/composables/pinia/useCrud'
import useChatListener from '@/composables/utils/Chat/useChatListener'

// types
import type { Chat } from '@/types/Chat/Chat'

import { defineStore } from 'pinia'

import { userStore } from '../user'
import useChatReader from '@/composables/utils/Chat/useChatReader'
import useChatWidget from '@/composables/utils/Chat/useChatWidget'

export const chatStore = defineStore('chat', () => {
  const crud = useCrud({
    resource: {
      identifier: 'chat_id',
      path: 'chats'
    },
    allowComplexProps: true,
    seedRelatedModels: (chat) => {
      if (chat.user) {
        userStore().insert(chat.user)
      }
      if (chat.reply_chat) {
        crud.insert(chat.reply_chat)
      }
    }
  })

  return {
    ...crud,
    entries: crud.entries.value as Chat[],
    ...useChatListener(crud),
    ...useChatReader(),
    ...useChatWidget(),
  }
})
