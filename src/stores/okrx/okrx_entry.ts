import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import type { Channel } from 'laravel-echo'
import type { Ref } from 'vue'
import type { OkrxEntry } from '@/types/Okrx/OkrxEntry'

export const okrxEntryStore = defineStore('okrx_entry', () => {
  const crud = useCrud({
    resource: {
      identifier: 'okrx_entry_id',
      path: 'okrx_entries'
    },
    seedRelatedModels: null
  })

  /**
   * Listen to Broadcast Channel
   */
  const listen = (channel: Channel) => {
    channel
      .listen('.okrxEntry.created', (e: { model: any }) => {
        crud.insert(e.model)
      })
      .listen('.okrxEntry.updated', (e: { model: any }) => {
        console.log('okrxEntry.updated', e.model)
        crud.insert(e.model)
      })
      .listen('.okrxEntry.deleted', (e: { model: any }) => {
        crud.remove(e.model)
      })
  }

  return {
    ...crud,
    entries: crud.entries as Ref<OkrxEntry[]>,
    listen
  }
})
