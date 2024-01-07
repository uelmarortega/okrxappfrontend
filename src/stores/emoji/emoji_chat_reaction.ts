import useCrud from '@/composables/pinia/useCrud'
import type { EmojiChatReaction } from '@/types/Emoji/EmojiChatReaction'
import useChatListener from '@/composables/utils/Chat/useChatListener'
import { defineStore } from 'pinia'
import type { Ref } from 'vue'


export const emojiChatReactionStore = defineStore('emoji_chat_reaction', () => {
  const crud = useCrud({
    resource: {
      identifier: 'emoji_chat_reaction_id',
      path: 'emoji_chat_reactions'
    },
    allowComplexProps: ['chat'],
  })
  return {
    ...crud,
    entries: crud.entries as Ref<EmojiChatReaction[]>,
    ...useChatListener(crud),
  }
})
