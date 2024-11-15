import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import type { Channel } from 'laravel-echo'
import type { Ref } from 'vue'
import type { OkrxEntry } from '@/types/Okrx/OkrxEntry'
import { okrxTrendStore } from './okrx_trend'
import { okrxStore } from './okrx'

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

  const post = (form: Form, abort_controller: AbortController | undefined = undefined) => {
    return new Promise((resolve, reject) => {
      crud
        .post(form, abort_controller)
        .then((data) => {
          resolve(data)

          const okrx_entry = data as OkrxEntry
          
          if (! okrxStore().isKpi(okrx_entry.okrx_id)) {
            okrxTrendStore().fetch([okrx_entry.okrx_id], true)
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

  return {
    ...crud,
    post,
    delete: destroy,
    entries: crud.entries as Ref<OkrxEntry[]>,
    listen
  }
})
