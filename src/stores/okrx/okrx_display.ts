import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import { authStore } from '../auth'
import { okrxStore } from './okrx'
import type { Ref } from 'vue'
import type { OkrxDisplay } from '@/types/Okrx/OkrxDisplay'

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
    const channel_name = `organizations.${authStore().currentOrganization?.organization_id}.okrx_displays.${okrx_displayable_id}.${okrx_displayable_type}`

    crud.listen(channel_name).then((channel) => {
      if (!channel.existing) {
        channel.private_channel
          .listen('.okrxDisplay.created', (e: { model: any }) => {
            crud.find(e.model.okrx_display_id, {
              eager_loads: ['okrx.okrxEntries', 'okrx.okrxWaypoints']
            })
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
    entries: crud.entries as Ref<OkrxDisplay[]>,
    listen
  }
})
