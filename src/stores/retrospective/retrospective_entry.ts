import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import { userStore } from '../user'
import type { Channel } from 'laravel-echo'
import type { RetrospectiveEntry } from '@/types/Retrospective/RetrospectiveFormat/RetrospectiveEntry'
import { emojiReactionStore } from '../emoji/emoji_reaction'

export const retrospectiveEntryStore = defineStore('retrospective_entry', () => {
  const crud = useCrud({
    resource: {
      identifier: 'retrospective_entry_id',
      path: 'retrospective_entries'
    },
    allowComplexProps: false,
    seedRelatedModels: (retrospective_entry) => {
      if (retrospective_entry.user) {
        userStore().insert(retrospective_entry.user)
      }

      if (retrospective_entry.emoji_reactions) {
        emojiReactionStore().merge(retrospective_entry.emoji_reactions)
      }
    }
  })

  /**
   * Listen to Broadcast Channel
   */
  const listen = (channel: Channel) => {
    channel
      .listen('.retrospectiveEntry.created', (e: { model: any }) => {
        crud.insert(e.model)
      })
      .listen('.retrospectiveEntry.updated', (e: { model: any }) => {
        crud.insert(e.model)
      })
      .listen('.retrospectiveEntry.deleted', (e: { model: any }) => {
        crud.remove(e.model)
      })
  }

  return {
    ...crud,
    entries: crud.entries.value as RetrospectiveEntry[],
    listen
  }
})
