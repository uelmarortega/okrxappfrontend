import useCrud from '@/composables/pinia/useCrud'
import type { CustomEmoji } from '@/types/Emoji/CustomEmoji'
import { defineStore } from 'pinia'

export const customEmojiStore = defineStore('custom_emoji', () => {
  const crud = useCrud({
    resource: {
      identifier: 'custom_emoji_id',
      path: 'custom_emojis'
    },
    seedRelatedModels: null
  })

  async function get() {
    if (crud.entries.value.length === 0) {
      await crud.get()
    }

    return crud.entries.value
  }

  return {
    ...crud,
    entries: crud.entries.value as CustomEmoji[],
    get
  }
})
