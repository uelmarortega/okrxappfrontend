import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import type { Channel } from 'laravel-echo'

export const okrxWaypointStore = defineStore('okrx_waypoint', () => {
  const crud = useCrud({
    resource: {
      identifier: 'okrx_waypoint_id',
      path: 'okrx_waypoints'
    },
    seedRelatedModels: null,
    allowComplexProps: ['daily_targets']
  })

  /**
   * Listen to Broadcast Channel
   */
  const listen = (channel: Channel) => {
    channel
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

  return {
    ...crud,
    listen
  }
})
