import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import axios from 'axios'
import { userStore } from '../user'
import type { WinWinClientPoc } from '@/types/WinWinReport/WinWinClientPoc'
import { winWinReportStore } from './win_win_report'
import { formResponseStore } from '../form/form_response'
import { coreValueRatingStore } from '../core_value/core_value_rating'

export const winWinClientPocStore = defineStore('win_win_client_poc', () => {
  const crud = useCrud({
    resource: {
      identifier: 'win_win_client_poc_id',
      path: 'win_win_client_pocs'
    },
    allowComplexProps: ['user'],
    seedRelatedModels: (win_win_client_poc) => {
      if (win_win_client_poc.user) {
        userStore().insert(win_win_client_poc.user)
      }

      if (win_win_client_poc.win_win_report) {
        winWinReportStore().insert(win_win_client_poc.win_win_report)
      }
    }
  })

  /**
  * Send Reminder
  */
  function sendReminder(win_win_client_poc_id: number) {
    return new Promise((resolve, reject) => {
      axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/win_win_client_pocs/${win_win_client_poc_id}/send_feedback_reminder`)
        .then(({ data: { data } }: any) => {
          resolve(data)
        })
        .catch((err) => {
          reject(err)
        })
    })
  }

  function fetchByUuid(uuid: string) {
    return new Promise((resolve, reject) => {
      axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/guest/win_win_client_pocs/${uuid}`)
      .then(({ data: { data } }) => {
        crud.insert(data)
        resolve(data)
      })
      .catch((err) => {
        reject(err)
      })
    })
  }

  function submitFormResponse(
    uuid: any,
    form: Form,
    abort_controller: AbortController | null = null
  ) {
    return new Promise((resolve, reject) => {
      form
        .post(`${import.meta.env.VITE_BACKEND_URL}/api/guest/win_win_client_pocs/${uuid}/submit_form_response`, {
          signal: abort_controller ? abort_controller.signal : null
        })
        .then(({ data: { data } }: any) => {
          formResponseStore().merge(data)

          resolve(data)
        })
        .catch((error: any) => {
          reject(error)
        })
    })
  }

  function submitCoreValueRating(
    uuid: any,
    form: Form,
    abort_controller: AbortController | null = null
  ) {
    return new Promise((resolve, reject) => {
      form
        .post(`${import.meta.env.VITE_BACKEND_URL}/api/guest/win_win_client_pocs/${uuid}/submit_core_value_rating`, {
          signal: abort_controller ? abort_controller.signal : null
        })
        .then(({ data: { data } }: any) => {
          coreValueRatingStore().merge(data)

          resolve(data)
        })
        .catch((error: any) => {
          reject(error)
        })
    })
  }

  return {
    ...crud,
    entries: crud.entries.value as WinWinClientPoc[],
    sendReminder,
    fetchByUuid,
    submitFormResponse,
    submitCoreValueRating,
  }
})
