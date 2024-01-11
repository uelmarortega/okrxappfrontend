import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import { authStore } from '../auth'
import { okrxWaypointStore } from './okrx_waypoint'
import { okrxEntryStore } from './okrx_entry'
import type { Okrx } from '@/types/Okrx/Okrx'
import type { Ref } from 'vue'

export const okrxStore = defineStore('okrx', () => {
  const crud = useCrud({
    resource: {
      identifier: 'okrx_id',
      path: 'okrxs'
    },
    allowComplexProps: ['frequency_days'],
    seedRelatedModels: (okrx: Okrx) => {
      if (okrx.okrx_waypoints) {
        okrxWaypointStore().merge(okrx.okrx_waypoints)
      }

      if (okrx.okrx_entries) {
        okrxEntryStore().merge(okrx.okrx_entries)
      }

      if (okrx.objective) {
        okrxStore().insert(okrx.objective)
      }

      if (okrx.xfactors) {
        console.log(okrx.xfactors)
        okrxStore().merge(okrx.xfactors)
      }
    }
  })

  /**
   * Listen to Broadcast Channel
   */
  const listen = (okrxable_id: Number, okrxable_type: string) => {
    let channel_name = `organizations.${authStore().currentOrganization?.organization_id}.`

    switch (okrxable_type) {
      case 'huddle':
        channel_name += `huddles.${okrxable_id}.okrxs`
        break
      case 'user':
        channel_name += `users.${okrxable_id}.okrxs`
        break
    }

    crud.listen(channel_name).then((channel) => {
      if (!channel.existing) {
        channel.private_channel
          .listen('.okrx.created', (e: { model: any }) => {
            crud.insert(e.model)
          })
          .listen('.okrx.updated', (e: { model: any }) => {
            crud.insert(e.model)
          })
          .listen('.okrx.deleted', (e: { model: any }) => {
            crud.remove(e.model)
          })
        okrxWaypointStore().listen(channel.private_channel)
        okrxEntryStore().listen(channel.private_channel)
      }
    })
  }

  return {
    ...crud,
    entries: crud.entries as Ref<Okrx[]>,
    listen
  }
})
