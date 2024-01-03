import useCrud from '@/composables/pinia/useCrud'
import type { EmojiReaction } from '@/types/Emoji/EmojiReaction'
import { defineStore } from 'pinia'
import type { Ref } from 'vue'

export const emojiReactionStore = defineStore('emoji_reaction', () => {
  const crud = useCrud({
    resource: {
      identifier: 'emoji_reaction_id',
      path: 'emoji_reactions'
    },
    seedRelatedModels: null
  })

  return {
    ...crud,
    entries: crud.entries as Ref<EmojiReaction[]>
  }
})
