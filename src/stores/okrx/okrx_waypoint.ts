import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import { authStore } from '../auth'

export const okrxWaypointStore = defineStore('okrx_waypoint', () => {
  const crud = useCrud({
    resource: {
      identifier: 'okrx_waypoint_id',
      path: 'okrx_waypoints'
    },
    seedRelatedModels: null,
    allowComplexProps: ['daily_targets'],
  })

  /**
   * Listen to Broadcast Channel
   */
  const listen = (okrx_id: Number) => {
    const channel_name = `organizations.${authStore().currentOrganization?.organization_id}.okrxs.${okrx_id}.okrx_waypoints}`

    crud.listen(channel_name).then((channel) => {
      if (!channel.existing) {
        channel.private_channel
          .listen('.okrxWaypoint.created', (e: { model: any }) => {
            crud.insert(e.model)
          })
          .listen('.okrxWaypoint.updated', (e: { model: any }) => {
            crud.insert(e.model)
          })
          .listen('.okrxWaypoint.deleted', (e: { model: any }) => {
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
