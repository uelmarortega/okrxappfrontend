import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import type { Channel } from 'laravel-echo'
import { okrxTrendStore } from './okrx_trend'
import type { OkrxWaypoint } from '@/types/Okrx/OkrxWaypoint'
import { okrxStore } from './okrx'

export const okrxWaypointStore = defineStore('okrx_waypoint', () => {
  const crud = useCrud({
    resource: {
      identifier: 'okrx_waypoint_id',
      path: 'okrx_waypoints'
    },
    seedRelatedModels: null,
    allowComplexProps: ['daily_targets']
  })

  const post = (form: Form, abort_controller: AbortController | undefined = undefined) => {
    return new Promise((resolve, reject) => {
      crud
        .post(form, abort_controller)
        .then((data) => {
          resolve(data)
          const waypoint = data as OkrxWaypoint

          if (!okrxStore().isKpi(waypoint.okrx_id)) {
            okrxTrendStore().fetch([waypoint.okrx_id as number], true)
          }
        })
        .catch((error: any) => {
          reject(error)

          if (error.response?.status == 403) {
            Swal.fire({
              icon: 'warning',
              title: 'You need permission to do this update.',
              reverseButtons: true,
              confirmButtonText: 'Okay',
              cancelButtonText: 'Close'
            })
          }
        })
    })
  }

  const patch = (
    id: number,
    form: Form,
    abort_controller: AbortController | null = null,
    immediate: boolean = false
  ) => {
    return new Promise((resolve, reject) => {
      crud
        .patch(id, form, abort_controller, immediate)
        .then((data) => {
          resolve(data)
          const waypoint = data as OkrxWaypoint

          if (!okrxStore().isKpi(waypoint.okrx_id)) {
            okrxTrendStore().fetch([waypoint.okrx_id as number], true)
          }
        })
        .catch((error) => {
          reject(error)

          if (error.response?.status == 403) {
            Swal.fire({
              icon: 'warning',
              title: 'You need permission to do this update.',
              reverseButtons: true,
              confirmButtonText: 'Okay',
              cancelButtonText: 'Close'
            })
          }
        })
    })
  }
  
  const destroy = (
    id: number,
    params?: any,
    abort_controller: AbortController | null = null,
    immediate: boolean = false
  ) => {
    return new Promise((resolve, reject) => {
      crud.delete(id, params, abort_controller, immediate)
        .then(resolve)
        .catch((error) => {
          reject(error)

          if (error.response?.status == 403) {
            Swal.fire({
              icon: 'warning',
              title: 'You need permission to do this action.',
              reverseButtons: true,
              confirmButtonText: 'Okay',
              cancelButtonText: 'Close'
            })
          }
        })
    })
  }

  /**
   * Listen to Broadcast Channel
   */
  const listen = (channel: Channel) => {
    channel
      .listen('.okrxWaypoint.created', (e: { model: any }) => {
        crud.insert(e.model)

        if (!okrxStore().isKpi(e.model.okrx_id)) {
          okrxTrendStore().fetch([e.model.okrx_id], true)
        }
      })
      .listen('.okrxWaypoint.updated', (e: { model: any }) => {
        crud.insert(e.model)

        if (!okrxStore().isKpi(e.model.okrx_id)) {
          okrxTrendStore().fetch([e.model.okrx_id], true)
        }
      })
      .listen('.okrxWaypoint.deleted', (e: { model: any }) => {
        crud.remove(e.model)

        if (!okrxStore().isKpi(e.model.okrx_id)) {
          okrxTrendStore().fetch([e.model.okrx_id], true)
        }
      })
  }

  return {
    ...crud,
    post,
    patch,
    delete: destroy,
    listen,
  }
})
