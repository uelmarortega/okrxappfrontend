import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import { authStore } from '../auth'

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
  const listen = (okrx_id: Number) => {
    const channel_name = `organizations.${authStore().currentOrganization?.organization_id}.okrxs.${okrx_id}.okrx_entries}`

    crud.listen(channel_name).then((channel) => {
      if (!channel.existing) {
        channel.private_channel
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
    })
  }

  return {
    ...crud,
    listen
  }
})
