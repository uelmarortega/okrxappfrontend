import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import type { Acknowledgement } from '@/types/Acknowledgement/Acknowledgement'
import { authStore } from '../auth'
import type { Ref } from 'vue'


export const acknowledgementStore = defineStore('acknowledgement', () => {
  const crud = useCrud({
    resource: {
      identifier: 'acknowledgement_id',
      path: 'acknowledgements'
    },
    allowComplexProps: true,
  })


  /**
   * Listen to Broadcast Channel
   */
  const listen = (acknowledgeable_id: number, acknowledgeable_type: string) => {
    const channel_name = `organizations.${authStore().currentOrganization
      ?.organization_id}.acknowledgements.${acknowledgeable_id}.${acknowledgeable_type}`

    crud.listen(channel_name).then((channel: any) => {
      if (!channel.existing) {
        channel.private_channel
          .listen('.acknowledgement.created', (e: { model: any }) => {
            crud.insert(e.model)
          })
          .listen('.acknowledgement.updated', (e: { model: any }) => {
            crud.insert(e.model)
          })
      }
    })
  }

  return {
    ...crud,
    entries: crud.entries as Ref<Acknowledgement[]>,
    listen,
  }
})
