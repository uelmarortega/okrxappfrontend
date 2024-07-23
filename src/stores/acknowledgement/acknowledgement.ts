import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import type { Acknowledgement } from '@/types/Acknowledgement/Acknowledgement'
import { authStore } from '../auth'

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
  const listen = (member_id: number) => {
    console.log("here in listen")
    const channel_name = `organizations.${authStore().currentOrganization
      ?.organization_id}.acknowledgement.${member_id}`

    crud.listen(channel_name).then((channel: any) => {
      if (!channel.existing) {
        channel.private_channel
          .listen('.acknowledgement.creating', (e: { model: any }) => {
            crud.insert(e.model)
          })
          .listen('.acknowledgement.updating', (e: { model: any }) => {
            crud.insert(e.model)
          })
      }
    })
  }

  return {
    ...crud,
    entries: crud.entries.value as Acknowledgement[],
    listen,
  }
})
