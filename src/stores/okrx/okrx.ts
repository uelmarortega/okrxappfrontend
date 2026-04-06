import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import { authStore } from '../auth'
import { okrxWaypointStore } from './okrx_waypoint'
import { okrxEntryStore } from './okrx_entry'
import type { Okrx } from '@/types/Okrx/Okrx'
import { type Ref } from 'vue'
import Model from '@/enum/modules/Model'
import { huddleStore } from '../huddle/huddle'
import { userStore } from '../user'
import axios from 'axios'
import useOkrxGenerator from '@/composables/pinia/Okrx/useOkrxGenerator'
import { chatStore } from '../chat/chat'
import useOkrx from '@/composables/utils/Okrx/useOkrx'
import { okrxTrendStore } from './okrx_trend'
import Status from '@/enum/modules/okrx/Status'
import { kpiDetailStore } from '../kpi/kpi_detail'
import { huddleUserStore } from '../huddle/huddle_user'
import useOkrxSession from '@/composables/pinia/Okrx/useOkrxSession'
import { okrxIntegrationStore } from './okrx_integration'

export const okrxStore = defineStore('okrx', () => {
  const crud = useCrud({
    resource: {
      identifier: 'okrx_id',
      path: 'okrxs'
    },
    allowComplexProps: ['frequency_days'],
    seedRelatedModels: (okrx) => {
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
        okrxStore().merge(okrx.xfactors)
      }

      if (okrx.kpi_detail) {
        kpiDetailStore().insert(okrx.kpi_detail)
      }

      if (okrx.okrx_integrations) {
        okrxIntegrationStore().merge(okrx.okrx_integrations)
      }

      if (okrx.okrxable) {
        switch (okrx.okrxable_type) {
          case Model.Huddle:
            huddleStore().insert(okrx.okrxable)
            if (okrx.okrxable.limited_huddle_users) {
              huddleUserStore().merge(okrx.okrxable.limited_huddle_users)
            }
            break
          case Model.User:
            userStore().insert(okrx.okrxable)
            break
        }
      }

      if (okrx.okrx_trend) {
        okrxTrendStore().merge([okrx.okrx_trend])
      }
    }
  })

  const duplicate = (
    id: number,
    include_progress = false,
    abort_controller: AbortController | null = null
  ) => {
    return new Promise((resolve, reject) => {
      axios
        .post(`${import.meta.env.VITE_BACKEND_URL}/api/okrxs/` + id + `/duplicate`, {
          include_progress: include_progress,
          signal: abort_controller ? abort_controller.signal : null
        })
        .then(({ data: { data } }) => {
          crud.insert(data)
          resolve(data)
        })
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

  const transfer = (
    id: number,
    form: Form,
    abort_controller: AbortController | undefined = undefined
  ) => {
    return new Promise((resolve, reject) => {
      form
        .post(`${import.meta.env.VITE_BACKEND_URL}/api/okrxs/` + id + `/transfer`, {
          signal: abort_controller ? abort_controller.signal : null
        })
        .then(({ data: { data } }: any) => {
          crud.insert(data)

          resolve(data)
        })
        .catch((error: any) => {
          reject(error)
        })
    })
  }

  const updateRecipient = (id: number, form: Form) => {
    return new Promise((resolve, reject) => {
      form
        .patch(`${import.meta.env.VITE_BACKEND_URL}/api/okrxs/` + id + `/update_recipient`)
        .then(({ data: { data } }: any) => {
          crud.insert(data)

          resolve(data)
        })
        .catch((error: any) => {
          reject(error)
        })
    })
  }

  const storeKpi = (form: Form) => {
    return new Promise((resolve, reject) => {
      form
        .post(`${import.meta.env.VITE_BACKEND_URL}/api/okrxs/store_kpi`)
        .then(({ data: { data } }: any) => {
          crud.insert(data)

          resolve(data)
        })
        .catch((error: any) => {
          reject(error)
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
          const okrx = data as Okrx

          if (okrx.status == Status.Active && !isKpi(okrx.okrx_id)) {
            okrxTrendStore().fetch([okrx.okrx_id], true)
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
      crud
        .delete(id, params, abort_controller, immediate)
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
   * Validate Access Permission
   */
  const validateAccess = (okrx_id: number, params: object | null = null) => {
    return new Promise((resolve, reject) => {
      axios
        .get(
          `${
            import.meta.env.VITE_ENV === 'local' ? import.meta.env.VITE_BACKEND_URL : ''
          }/api/okrxs/${okrx_id}/validate_access`,
          { params }
        )
        .then(({ data }) => {
          resolve(data)
        })
        .catch(reject)
    })
  }

  /**
   * Listen to Broadcast Channel
   */
  const listen = (okrxable_id: Number, okrxable_type: string) => {
    let channel_name = `organizations.${authStore().currentOrganization?.organization_id}.`

    switch (okrxable_type) {
      case 'huddle':
      case 'huddle-kpi':
        channel_name += `huddles.${okrxable_id}.okrxs`
        break
      case 'user':
      case 'user-kpi':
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
            const okrx = crud.entries.value.find((i) => i.okrx_id === e.model.okrx_id)
            // check if there is a change in the following values:
            if (!okrx || useOkrx().checkAnyScoreboardRelevantChanges(e.model, okrx)) {
              okrxTrendStore().fetch([e.model.okrx_id], true)
            }

            crud.insert(e.model)
          })
          .listen('.okrx.deleted', (e: { model: any }) => {
            crud.remove(e.model)
          })
          .listen('.okrx.new_chat', (e: { model: any }) => {
            chatStore().insert(e.model)
            const okrx = crud.entries.value.find((i) => i.okrx_id === e.model.chatable_id)

            if (okrx) {
              okrxStore().insert({
                okrx_id: okrx.okrx_id,
                unread_chats_count: (okrx.unread_chats_count || 0) + 1
              })
            }
          })
        okrxWaypointStore().listen(channel.private_channel)
        okrxEntryStore().listen(channel.private_channel)
        kpiDetailStore().listen(channel.private_channel)
      }
    })
  }

  const isKpi = (param: number | Okrx | undefined) => {
    if (param == null) {
      return false
    }

    let okrx = null

    if (typeof param === 'number') {
      okrx = crud.entries.value.find((okrx: Okrx) => okrx.okrx_id === param)
    } else if (typeof param === 'object') {
      okrx = param
    }

    return okrx && ['user-kpi', 'huddle-kpi'].includes(okrx.okrxable_type)
  }

  return {
    ...crud,
    patch,
    delete: destroy,
    listen,
    entries: crud.entries as Ref<Okrx[]>,
    ...useOkrxGenerator(),
    ...useOkrxSession(),
    duplicate,
    transfer,
    validateAccess,
    updateRecipient,
    storeKpi,
    isKpi
  }
})
