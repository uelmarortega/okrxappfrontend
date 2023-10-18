import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import { authStore } from '../auth'
import { okrxStore } from './okrx'

export const okrxDisplayStore = defineStore('okrx_display', () => {
  const crud = useCrud({
    resource: {
      identifier: 'okrx_display_id',
      path: 'okrx_displays'
    },
    seedRelatedModels: (okrx_display) => {
      if (okrx_display.okrx) {
        okrxStore().insert(okrx_display.okrx)
      }
    }
  })

  /**
   * Listen to Broadcast Channel
   */
  const listen = (okrx_displayable_id: Number, okrx_displayable_type: string) => {
    let channel_name = `organizations.${authStore().currentOrganization?.organization_id}.`

    switch (okrx_displayable_type) {
      case 'huddle':
        channel_name += `huddles.${okrx_displayable_id}.okrx_displays`
        break
      case 'user':
        channel_name += `users.${okrx_displayable_id}.okrx_displays`
        break
    }

    crud.listen(channel_name).then((channel) => {
      if (!channel.existing) {
        channel.private_channel
          .listen('.okrxDisplay.created', (e: { model: any }) => {
            crud.insert(e.model)
          })
          .listen('.okrxDisplay.updated', (e: { model: any }) => {
            crud.insert(e.model)
          })
          .listen('.okrxDisplay.deleted', (e: { model: any }) => {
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
