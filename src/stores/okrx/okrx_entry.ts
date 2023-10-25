import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import type { Channel } from 'laravel-echo'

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
        crud.insert(e.model)
      })
      .listen('.okrxEntry.deleted', (e: { model: any }) => {
        crud.remove(e.model)
      })
  }

  return {
    ...crud,
    listen
  }
})
