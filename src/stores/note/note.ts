// composables
import useCrud from '@/composables/pinia/useCrud'

import { defineStore } from 'pinia'
import { authStore } from '../auth'
import useKeepNoteWidget from '@/composables/pinia/Note/useKeepNoteWidget'
import type { Note } from '@/types/Note/Note'

export const noteStore = defineStore('note', () => {
  const crud = useCrud({
    resource: {
      identifier: 'note_id',
      path: 'notes'
    },
    allowComplexProps: ['huddle','session','win_win_report']
  })

  /**
   * Listen to Broadcast Channel
   */
  const listen = (noteable_id: number, noteable_type: string) => {
    return new Promise((resolve) => {
      const channel_name = `organizations.${authStore().currentOrganization
        ?.organization_id}.notes.${noteable_id}.${noteable_type}`

      crud.listen(channel_name).then((channel) => {
        if (!channel.existing) {
          channel.private_channel
            .listen('.note.created', (e: { model: any }) => {
              crud.insert(e.model)
            })
            .listen('.note.updated', (e: { model: any }) => {
              crud.insert(e.model)
            })
            .listen('.note.deleted', (e: { model: any }) => {
              crud.remove(e.model)
            })
        }

        resolve(channel)
      })
    })
  }

  return {
    ...crud,
    entries: crud.entries.value as Note[],
    listen,
    ...useKeepNoteWidget()
  }
})
