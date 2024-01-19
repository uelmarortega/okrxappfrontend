import useCrud from '@/composables/pinia/useCrud'
import type { EmojiReaction } from '@/types/Emoji/EmojiReaction'
import { defineStore } from 'pinia'
import type { Ref } from 'vue'
import { userStore } from '../user'

export const emojiReactionStore = defineStore('emoji_reaction', () => {
  const crud = useCrud({
    resource: {
      identifier: 'emoji_reaction_id',
      path: 'emoji_reactions'
    },
    seedRelatedModels: (emoji_reaction) => {
      if (emoji_reaction.user) {
        userStore().insert(emoji_reaction.user)
      }
    }
  })

  return {
    ...crud,
    entries: crud.entries as Ref<EmojiReaction[]>
  }
})
