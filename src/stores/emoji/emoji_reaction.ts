import useCrud from '@/composables/pinia/useCrud'
import type { EmojiReaction } from '@/types/Emoji/EmojiReaction'
import { defineStore } from 'pinia'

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
    entries: crud.entries.value as EmojiReaction[]
  }
})
