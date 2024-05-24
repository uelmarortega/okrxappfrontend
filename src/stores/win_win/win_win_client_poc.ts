import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import axios from 'axios'
import { userStore } from '../user'
import type { WinWinClientPoc } from '@/types/WinWinReport/WinWinClientPoc'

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

  return {
    ...crud,
    entries: crud.entries.value as WinWinClientPoc[],
    sendReminder,
  }
})
